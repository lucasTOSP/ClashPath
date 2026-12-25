import { BUILDER_CATALOG, getMaxCountForBh } from '../data/builderCatalog';
import { CATALOG, getMaxCountForTh, getMaxLevelForTh } from '../data/catalog';
import {
  getBuilderHallSpriteCandidates,
  getTownHallSpriteCandidates,
} from './assetResolver';
import {
  formatDuration,
  formatEstimatedDate,
  formatPercent,
} from './formatters';
import { getEntityName, TRANSLATIONS } from './i18n';
import {
  estimateEffectiveBuilderTimeSeconds,
  estimateEffectiveLabTimeSeconds,
  getNormalizedInstanceLevels,
} from './progressCalculator';
import {
  Category,
  Language,
  VillageMode,
  VillageProfile,
  VillageProgressSummary,
} from '../types/game';

export interface HeroShareEntry {
  name: string;
  level: number;
  maxLevel: number;
}

export function getHeroShareSummary(
  village: VillageProfile,
  mode: VillageMode,
  language: Language
): HeroShareEntry[] {
  const isBuilder = mode === 'builder';
  const catalog = isBuilder ? BUILDER_CATALOG : CATALOG;
  const heroCategory: Category = isBuilder ? 'bb_heroes' : 'heroes';
  const hallLevel = isBuilder ? village.builderHallLevel : village.townHallLevel;
  const itemsMap = isBuilder ? village.builderItems : village.items;

  const result: HeroShareEntry[] = [];
  for (const entity of catalog) {
    if (entity.category !== heroCategory) continue;
    const maxCount = isBuilder
      ? getMaxCountForBh(entity, hallLevel)
      : getMaxCountForTh(entity, hallLevel);
    const maxLevel = getMaxLevelForTh(entity, hallLevel);
    if (maxCount === 0 || maxLevel === 0) continue;

    const levels = getNormalizedInstanceLevels(
      entity,
      hallLevel,
      itemsMap[entity.id]
    );
    result.push({
      name: getEntityName(entity, language),
      level: levels[0] ?? 0,
      maxLevel,
    });
  }
  return result;
}

export function buildShareSummaryText(params: {
  village: VillageProfile;
  mode: VillageMode;
  summary: VillageProgressSummary;
  categoriesOrder: Category[];
  builderCount: number;
  language: Language;
}): string {
  const { village, mode, summary, categoriesOrder, builderCount, language } =
    params;
  const t = TRANSLATIONS[language];
  const isBuilder = mode === 'builder';
  const hallLabel = isBuilder ? t.bhShort : t.thShort;
  const hallLevel = isBuilder ? village.builderHallLevel : village.townHallLevel;

  const apprentice = isBuilder ? 0 : village.helpers?.builderApprentice ?? 0;
  const labAssistant = isBuilder ? 0 : village.helpers?.labAssistant ?? 0;

  const estBuilder = estimateEffectiveBuilderTimeSeconds(
    summary.builderTimeSeconds,
    builderCount,
    apprentice
  );
  const estLab = estimateEffectiveLabTimeSeconds(
    summary.labTimeSeconds,
    labAssistant
  );

  const lines: string[] = [];
  const tagPart = village.tag ? ` (${village.tag})` : '';
  lines.push(
    `🏰 ${village.name}${tagPart} — ${hallLabel} ${hallLevel} (${
      isBuilder ? t.builderBaseTab : t.homeVillageTab
    })`
  );
  lines.push(
    `📊 ${t.overallProgress(hallLabel, hallLevel)}: ${formatPercent(
      summary.overallPercent,
      language
    )}`
  );

  // Category breakdown
  const catParts: string[] = [];
  for (const cat of categoriesOrder) {
    const c = summary.categories[cat];
    if (!c || c.totalInstances === 0) continue;
    catParts.push(`${t.categories[cat]}: ${formatPercent(c.percent, language)}`);
  }
  if (catParts.length > 0) {
    lines.push(`• ${catParts.join(' | ')}`);
  }

  // Heroes line
  const heroes = getHeroShareSummary(village, mode, language);
  if (heroes.length > 0) {
    const heroStr = heroes
      .map((h) => `${h.name} ${h.level}/${h.maxLevel}`)
      .join(' · ');
    lines.push(`👑 ${t.shareHeroesLabel}: ${heroStr}`);
  }

  // Remaining times
  const timeParts: string[] = [
    `${t.shareBuildersLabel} (${builderCount}x): ${
      estBuilder > 0
        ? `${formatDuration(estBuilder, language)} (${formatEstimatedDate(
            estBuilder,
            language
          )})`
        : t.completedLabel
    }`,
  ];
  if (summary.labTimeSeconds > 0) {
    timeParts.push(
      `${isBuilder ? t.starLabQueueLabel : t.labQueueLabel}: ${formatDuration(
        estLab,
        language
      )}`
    );
  }
  if (!isBuilder && summary.petTimeSeconds > 0) {
    timeParts.push(
      `${t.petsQueueLabel}: ${formatDuration(summary.petTimeSeconds, language)}`
    );
  }
  lines.push(`⏱️ ${timeParts.join(' · ')}`);
  lines.push('🔗 https://clashpath.vercel.app');

  return lines.join('\n');
}

function loadImage(src: string): Promise<HTMLImageElement | null> {
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

export async function renderProgressCardPng(params: {
  village: VillageProfile;
  mode: VillageMode;
  summary: VillageProgressSummary;
  categoriesOrder: Category[];
  builderCount: number;
  language: Language;
}): Promise<Blob> {
  const { village, mode, summary, categoriesOrder, builderCount, language } =
    params;
  const t = TRANSLATIONS[language];
  const isBuilder = mode === 'builder';
  const hallLabel = isBuilder ? t.bhShort : t.thShort;
  const hallLevel = isBuilder ? village.builderHallLevel : village.townHallLevel;

  const width = 1200;
  const height = 630;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    throw new Error('Canvas 2D context unavailable');
  }

  // Background gradient
  const bg = ctx.createLinearGradient(0, 0, width, height);
  bg.addColorStop(0, '#020617');
  bg.addColorStop(0.55, '#0f172a');
  bg.addColorStop(1, isBuilder ? '#0c1e35' : '#1f1608');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, width, height);

  // Subtle decorative glow
  const accent = isBuilder ? '#38bdf8' : '#f59e0b';
  const glow = ctx.createRadialGradient(180, 120, 10, 180, 120, 380);
  glow.addColorStop(0, isBuilder ? 'rgba(56,189,248,0.16)' : 'rgba(245,158,11,0.16)');
  glow.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, width, height);

  // Outer card frame
  drawRoundedRect(ctx, 28, 28, width - 56, height - 56, 28);
  ctx.fillStyle = 'rgba(15, 23, 42, 0.78)';
  ctx.fill();
  ctx.lineWidth = 2;
  ctx.strokeStyle = isBuilder ? 'rgba(56,189,248,0.35)' : 'rgba(245,158,11,0.35)';
  ctx.stroke();

  // Load Town Hall / Builder Hall sprite + favicon
  const hallCandidates = isBuilder
    ? getBuilderHallSpriteCandidates(hallLevel)
    : getTownHallSpriteCandidates(hallLevel);
  const [hallImg, logoImg] = await Promise.all([
    loadImage(hallCandidates[0]),
    loadImage('/favicon.png'),
  ]);

  // Hall sprite box
  drawRoundedRect(ctx, 64, 64, 140, 140, 24);
  const boxGrad = ctx.createLinearGradient(64, 64, 204, 204);
  boxGrad.addColorStop(0, isBuilder ? 'rgba(56,189,248,0.22)' : 'rgba(245,158,11,0.22)');
  boxGrad.addColorStop(1, 'rgba(15,23,42,0.9)');
  ctx.fillStyle = boxGrad;
  ctx.fill();
  ctx.lineWidth = 2;
  ctx.strokeStyle = isBuilder ? 'rgba(56,189,248,0.5)' : 'rgba(245,158,11,0.5)';
  ctx.stroke();

  if (hallImg) {
    const scale = Math.min(118 / hallImg.width, 118 / hallImg.height);
    const dw = hallImg.width * scale;
    const dh = hallImg.height * scale;
    ctx.drawImage(hallImg, 64 + (140 - dw) / 2, 64 + (140 - dh) / 2, dw, dh);
  }

  // Title & Tag
  ctx.fillStyle = '#ffffff';
  ctx.font = '800 38px system-ui, -apple-system, Segoe UI, sans-serif';
  ctx.fillText(village.name.slice(0, 26), 232, 112);

  ctx.fillStyle = accent;
  ctx.font = '700 22px system-ui, -apple-system, Segoe UI, sans-serif';
  const subHeader = `${isBuilder ? t.builderBaseTab : t.homeVillageTab} • ${hallLabel} ${hallLevel}${
    village.tag ? ` • ${village.tag}` : ''
  }`;
  ctx.fillText(subHeader, 232, 148);

  // Overall % big number on top-right
  const pctStr = formatPercent(summary.overallPercent, language);
  ctx.fillStyle = accent;
  ctx.font = '900 54px system-ui, -apple-system, Segoe UI, sans-serif';
  const pctWidth = ctx.measureText(pctStr).width;
  ctx.fillText(pctStr, width - 68 - pctWidth, 126);

  // Overall progress bar
  const barX = 232;
  const barY = 172;
  const barW = width - 68 - barX;
  const barH = 22;
  drawRoundedRect(ctx, barX, barY, barW, barH, 11);
  ctx.fillStyle = '#1e293b';
  ctx.fill();

  const fillW = Math.max(barH, (barW * Math.min(100, summary.overallPercent)) / 100);
  drawRoundedRect(ctx, barX, barY, fillW, barH, 11);
  const barGrad = ctx.createLinearGradient(barX, 0, barX + barW, 0);
  barGrad.addColorStop(0, isBuilder ? '#0ea5e9' : '#f59e0b');
  barGrad.addColorStop(1, '#34d399');
  ctx.fillStyle = barGrad;
  ctx.fill();

  // Categories Grid
  const activeCats = categoriesOrder
    .map((cat) => ({ cat, stats: summary.categories[cat] }))
    .filter((entry) => entry.stats && entry.stats.totalInstances > 0);

  const cols = activeCats.length > 6 ? 3 : 2;
  const cardGap = 16;
  const gridX = 64;
  const gridY = 236;
  const gridW = width - 128;
  const cellW = (gridW - cardGap * (cols - 1)) / cols;
  const cellH = 62;

  activeCats.forEach(({ cat, stats }, idx) => {
    const col = idx % cols;
    const row = Math.floor(idx / cols);
    const x = gridX + col * (cellW + cardGap);
    const y = gridY + row * (cellH + 12);

    drawRoundedRect(ctx, x, y, cellW, cellH, 14);
    ctx.fillStyle = 'rgba(30, 41, 59, 0.72)';
    ctx.fill();
    ctx.lineWidth = 1;
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.16)';
    ctx.stroke();

    ctx.fillStyle = '#e2e8f0';
    ctx.font = '700 16px system-ui, -apple-system, Segoe UI, sans-serif';
    ctx.fillText(t.categories[cat], x + 16, y + 26);

    const cPct = formatPercent(stats.percent, language);
    ctx.fillStyle = stats.percent >= 100 ? '#34d399' : '#ffffff';
    ctx.font = '800 16px system-ui, -apple-system, Segoe UI, sans-serif';
    const cw = ctx.measureText(cPct).width;
    ctx.fillText(cPct, x + cellW - 16 - cw, y + 26);

    // Mini bar
    const mbW = cellW - 32;
    drawRoundedRect(ctx, x + 16, y + 38, mbW, 10, 5);
    ctx.fillStyle = '#0f172a';
    ctx.fill();

    const mfW = Math.max(8, (mbW * Math.min(100, stats.percent)) / 100);
    drawRoundedRect(ctx, x + 16, y + 38, mfW, 10, 5);
    ctx.fillStyle = stats.percent >= 100 ? '#34d399' : accent;
    ctx.fill();
  });

  // Footer strip: Remaining times + Heroes + Branding
  const footerY = height - 118;
  ctx.strokeStyle = 'rgba(148, 163, 184, 0.18)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(64, footerY - 14);
  ctx.lineTo(width - 64, footerY - 14);
  ctx.stroke();

  const apprentice = isBuilder ? 0 : village.helpers?.builderApprentice ?? 0;
  const labAssistant = isBuilder ? 0 : village.helpers?.labAssistant ?? 0;
  const estBuilder = estimateEffectiveBuilderTimeSeconds(
    summary.builderTimeSeconds,
    builderCount,
    apprentice
  );
  const estLab = estimateEffectiveLabTimeSeconds(
    summary.labTimeSeconds,
    labAssistant
  );

  const timeItems: string[] = [
    `${t.shareBuildersLabel} (${builderCount}x): ${
      estBuilder > 0 ? formatDuration(estBuilder, language) : t.completedLabel
    }`,
  ];
  if (summary.labTimeSeconds > 0) {
    timeItems.push(
      `${isBuilder ? t.starLabQueueLabel : t.labQueueLabel}: ${formatDuration(
        estLab,
        language
      )}`
    );
  }
  if (!isBuilder && summary.petTimeSeconds > 0) {
    timeItems.push(
      `${t.petsQueueLabel}: ${formatDuration(summary.petTimeSeconds, language)}`
    );
  }

  ctx.fillStyle = '#cbd5e1';
  ctx.font = '700 17px system-ui, -apple-system, Segoe UI, sans-serif';
  ctx.fillText(timeItems.join('   •   '), 64, footerY + 14);

  const heroes = getHeroShareSummary(village, mode, language);
  if (heroes.length > 0) {
    const heroLine =
      `${t.shareHeroesLabel}: ` +
      heroes.map((h) => `${h.name} ${h.level}/${h.maxLevel}`).join(' · ');
    ctx.fillStyle = '#94a3b8';
    ctx.font = '600 15px system-ui, -apple-system, Segoe UI, sans-serif';
    ctx.fillText(heroLine.slice(0, 95), 64, footerY + 42);
  }

  // Brand mark bottom-right
  const brandText = 'ClashPath';
  const brandUrl = 'clashpath.vercel.app';
  ctx.fillStyle = '#f8fafc';
  ctx.font = '800 20px system-ui, -apple-system, Segoe UI, sans-serif';
  const brandW = ctx.measureText(brandText).width;
  ctx.fillStyle = '#94a3b8';
  ctx.font = '600 13px system-ui, -apple-system, Segoe UI, sans-serif';
  const urlW = ctx.measureText(brandUrl).width;
  const blockW = Math.max(brandW, urlW);

  ctx.fillStyle = '#f8fafc';
  ctx.font = '800 20px system-ui, -apple-system, Segoe UI, sans-serif';
  ctx.fillText(brandText, width - 64 - brandW, footerY + 24);
  ctx.fillStyle = '#94a3b8';
  ctx.font = '600 13px system-ui, -apple-system, Segoe UI, sans-serif';
  ctx.fillText(brandUrl, width - 64 - urlW, footerY + 44);
  if (logoImg) {
    ctx.drawImage(logoImg, width - 64 - blockW - 42, footerY + 10, 34, 34);
  }

  return new Promise((resolve, reject) => {
    canvas.toBlob((blob) => {
      if (blob) resolve(blob);
      else reject(new Error('Failed to export PNG'));
    }, 'image/png');
  });
}
