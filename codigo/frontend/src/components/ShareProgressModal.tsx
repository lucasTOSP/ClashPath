import { useMemo, useState } from 'react';
import { Check, Copy, Download, Share2, X } from 'lucide-react';
import { formatDuration, formatPercent } from '../lib/formatters';
import { TRANSLATIONS } from '../lib/i18n';
import {
  estimateEffectiveBuilderTimeSeconds,
  estimateEffectiveLabTimeSeconds,
} from '../lib/progressCalculator';
import {
  buildShareSummaryText,
  getHeroShareSummary,
  renderProgressCardPng,
} from '../lib/shareProgress';
import {
  Category,
  Language,
  VillageMode,
  VillageProfile,
  VillageProgressSummary,
} from '../types/game';

interface ShareProgressModalProps {
  isOpen: boolean;
  village: VillageProfile;
  villageMode: VillageMode;
  summary: VillageProgressSummary;
  categoriesOrder: Category[];
  builderCount: number;
  language: Language;
  onClose: () => void;
}

export function ShareProgressModal({
  isOpen,
  village,
  villageMode,
  summary,
  categoriesOrder,
  builderCount,
  language,
  onClose,
}: ShareProgressModalProps) {
  const t = TRANSLATIONS[language];
  const [copied, setCopied] = useState(false);
  const [downloading, setDownloading] = useState(false);

  const isBuilder = villageMode === 'builder';
  const hallLabel = isBuilder ? t.bhShort : t.thShort;
  const hallLevel = isBuilder ? village.builderHallLevel : village.townHallLevel;

  const summaryText = useMemo(
    () =>
      buildShareSummaryText({
        village,
        mode: villageMode,
        summary,
        categoriesOrder,
        builderCount,
        language,
      }),
    [village, villageMode, summary, categoriesOrder, builderCount, language]
  );

  const heroes = useMemo(
    () => getHeroShareSummary(village, villageMode, language),
    [village, villageMode, language]
  );

  if (!isOpen) return null;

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

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(summaryText);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = summaryText;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };

  const handleDownloadPng = async () => {
    setDownloading(true);
    try {
      const blob = await renderProgressCardPng({
        village,
        mode: villageMode,
        summary,
        categoriesOrder,
        builderCount,
        language,
      });
      const url = URL.createObjectURL(blob);
      const safeName = village.name
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-|-$/g, '');
      const a = document.createElement('a');
      a.href = url;
      a.download = `clash-tracker-${safeName || 'village'}-${hallLabel.toLowerCase()}${hallLevel}.png`;
      a.click();
      URL.revokeObjectURL(url);
    } finally {
      setDownloading(false);
    }
  };

  const activeCategories = categoriesOrder
    .map((cat) => ({ cat, stats: summary.categories[cat] }))
    .filter((entry) => entry.stats && entry.stats.totalInstances > 0);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
    >
      <div className="w-full max-w-lg overflow-hidden rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-2xl">
        <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 px-5 py-4">
          <div className="flex items-center gap-2">
            <Share2 className="h-4 w-4 text-amber-500" />
            <div>
              <h2 className="text-base font-bold text-slate-900 dark:text-white">
                {t.shareModalTitle}
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {t.shareModalSubtitle}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="space-y-4 p-5">
          {/* Live Visual Preview */}
          <div className="rounded-2xl border border-slate-700/80 bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 p-4 text-white shadow-inner">
            <div className="flex items-center justify-between gap-2">
              <div className="min-w-0">
                <div className="truncate text-base font-extrabold">
                  {village.name}
                  {village.tag ? (
                    <span className="ml-1.5 text-xs font-semibold text-slate-400">
                      {village.tag}
                    </span>
                  ) : null}
                </div>
                <div
                  className={`text-xs font-semibold ${
                    isBuilder ? 'text-sky-400' : 'text-amber-400'
                  }`}
                >
                  {isBuilder ? t.builderBaseTab : t.homeVillageTab} • {hallLabel}{' '}
                  {hallLevel}
                </div>
              </div>
              <span
                className={`text-2xl font-black ${
                  isBuilder ? 'text-sky-400' : 'text-amber-400'
                }`}
              >
                {formatPercent(summary.overallPercent, language)}
              </span>
            </div>

            <div className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-slate-800">
              <div
                className={`h-full rounded-full ${
                  isBuilder
                    ? 'bg-gradient-to-r from-sky-500 to-emerald-400'
                    : 'bg-gradient-to-r from-amber-500 to-emerald-400'
                }`}
                style={{ width: `${Math.min(100, summary.overallPercent)}%` }}
              />
            </div>

            <div className="mt-3 grid grid-cols-3 gap-1.5 text-[11px]">
              {activeCategories.map(({ cat, stats }) => (
                <div
                  key={cat}
                  className="flex items-center justify-between rounded-lg bg-slate-800/70 px-2 py-1"
                >
                  <span className="truncate text-slate-300">
                    {t.categories[cat]}
                  </span>
                  <span
                    className={`ml-1 font-bold ${
                      stats.percent >= 100 ? 'text-emerald-400' : 'text-white'
                    }`}
                  >
                    {formatPercent(stats.percent, language)}
                  </span>
                </div>
              ))}
            </div>

            {heroes.length > 0 && (
              <div className="mt-2.5 text-[11px] text-slate-300">
                <span className="font-semibold text-slate-400">
                  {t.shareHeroesLabel}:{' '}
                </span>
                {heroes.map((h) => `${h.name} ${h.level}/${h.maxLevel}`).join(' · ')}
              </div>
            )}

            <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 border-t border-slate-800 pt-2 text-[11px] text-slate-300">
              <span>
                {t.shareBuildersLabel} ({builderCount}x):{' '}
                <strong>
                  {estBuilder > 0
                    ? formatDuration(estBuilder, language)
                    : t.completedLabel}
                </strong>
              </span>
              {summary.labTimeSeconds > 0 && (
                <span>
                  {isBuilder ? t.starLabQueueLabel : t.labQueueLabel}:{' '}
                  <strong>{formatDuration(estLab, language)}</strong>
                </span>
              )}
              {!isBuilder && summary.petTimeSeconds > 0 && (
                <span>
                  {t.petsQueueLabel}:{' '}
                  <strong>
                    {formatDuration(summary.petTimeSeconds, language)}
                  </strong>
                </span>
              )}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-4 py-2.5 text-sm font-semibold text-slate-800 dark:text-slate-100 transition hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4 text-emerald-500" />
                  {t.copiedSummaryButton}
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4 text-slate-500 dark:text-slate-400" />
                  {t.copySummaryButton}
                </>
              )}
            </button>

            <button
              type="button"
              disabled={downloading}
              onClick={handleDownloadPng}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 px-4 py-2.5 text-sm font-semibold text-slate-950 shadow-md shadow-amber-500/20 transition hover:brightness-110 disabled:opacity-50 cursor-pointer"
            >
              <Download className="h-4 w-4" />
              {t.downloadCardButton}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
