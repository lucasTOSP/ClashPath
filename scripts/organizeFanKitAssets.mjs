/**
 * Organizes PNG/WebP sprites downloaded from the Supercell Fan Kit
 * (https://fankit.supercell.com/d/vkEdmkUCngKw/game-assets)
 * into the exact folder structure expected by Clash Tracker:
 *   - Home Village: codigo/frontend/public/assets/<category>/<slug>/lvl_<N>.png (or default.png)
 *   - Builder Base: codigo/frontend/public/assets/builder_base/<category>/<slug>/lvl_<N>.png
 *   - Town Hall:    codigo/frontend/public/assets/town_hall/lvl_<N>.png
 *   - Builder Hall: codigo/frontend/public/assets/builder_base/builder_hall/lvl_<N>.png
 *
 * Usage:
 *   node scripts/organizeFanKitAssets.mjs "<source_folder>" [--dry-run]
 */
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const FRONTEND_DIR = path.resolve(__dirname, '../codigo/frontend');
const ASSETS_OUT_DIR = path.join(FRONTEND_DIR, 'public/assets');

const CATALOG_FILES = [
  path.join(FRONTEND_DIR, 'src/data/catalog.ts'),
  path.join(FRONTEND_DIR, 'src/data/laboratoryCatalog.ts'),
  path.join(FRONTEND_DIR, 'src/data/equipmentCatalog.ts'),
  path.join(FRONTEND_DIR, 'src/data/builderCatalog.ts'),
];

function normalizeToken(str) {
  return str
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();
}

async function loadCatalogTargets() {
  const targets = [
    {
      category: 'town_hall',
      slug: '',
      isBuilderBase: false,
      aliases: ['town hall', 'townhall', 'centro de vila', 'th'],
    },
    {
      category: 'bb_builder_hall',
      slug: '',
      isBuilderBase: true,
      aliases: ['builder hall', 'builderhall', 'casa do construtor', 'bh'],
    },
  ];

  const objectBlockRe =
    /slug:\s*'([^']+)'[\s\S]*?name:\s*['"]([^'"]+)['"][\s\S]*?nameEn:\s*['"]([^'"]+)['"][\s\S]*?category:\s*'([^']+)'/g;
  const equipLineRe =
    /slug:\s*'([^']+)',\s*name:\s*'([^']+)',\s*nameEn:\s*'([^']+)'/g;

  for (const file of CATALOG_FILES) {
    const content = await fs.readFile(file, 'utf8');
    const isEquipFile = file.endsWith('equipmentCatalog.ts');

    if (isEquipFile) {
      for (const m of content.matchAll(equipLineRe)) {
        const [, slug, name, nameEn] = m;
        targets.push({
          category: 'equipment',
          slug,
          isBuilderBase: false,
          aliases: [
            normalizeToken(slug),
            normalizeToken(nameEn),
            normalizeToken(name),
          ],
        });
      }
      continue;
    }

    for (const m of content.matchAll(objectBlockRe)) {
      const [, slug, name, nameEn, category] = m;
      const isBuilderBase = category.startsWith('bb_');
      const aliases = new Set([
        normalizeToken(slug),
        normalizeToken(nameEn),
        normalizeToken(name),
      ]);
      // Common Fan Kit singular/plural variants
      if (slug === 'wall') {
        aliases.add('wall');
        aliases.add('walls');
        aliases.add('muro');
      }
      if (slug === 'builders_hut') {
        aliases.add('builder hut');
        aliases.add('builders hut');
      }
      if (slug === 'x_bow') {
        aliases.add('xbow');
        aliases.add('x bow');
      }
      targets.push({
        category,
        slug,
        isBuilderBase,
        aliases: Array.from(aliases).filter((a) => a.length >= 3),
      });
    }
  }

  return targets;
}

async function walkImageFiles(dir) {
  const results = [];
  const entries = await fs.readdir(dir, { withFileTypes: true });
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...(await walkImageFiles(full)));
    } else if (/\.(png|webp)$/i.test(entry.name)) {
      results.push(full);
    }
  }
  return results;
}

function parseSpriteFilename(fullPath, rootDir) {
  const relPath = path.relative(rootDir, fullPath);
  const relNorm = normalizeToken(relPath);
  const ext = path.extname(fullPath).toLowerCase();
  const baseName = path.basename(fullPath, ext);

  const isBuilderBasePath =
    /\b(builder base|builderbase|bb|bh|versus|builder hall|star lab)\b/.test(
      relNorm
    );

  // Extract level number from patterns like "_14", "_lvl_14", "Level 14", "Lv14"
  let level = null;
  let cleanedName = baseName;

  const levelPatterns = [
    /(?:^|[_\-\s])(?:level|lvl|lv)[_\-\s]*(\d{1,3})(?:$|[_\-\s])/i,
    /[_\-\s](\d{1,3})$/,
  ];

  for (const re of levelPatterns) {
    const m = cleanedName.match(re);
    if (m) {
      const parsed = Number.parseInt(m[1], 10);
      if (parsed >= 1 && parsed <= 120) {
        level = parsed;
        cleanedName = cleanedName.replace(re, ' ');
        break;
      }
    }
  }

  // Strip common Supercell Fan Kit prefixes/noise tokens
  const stripped = normalizeToken(cleanedName)
    .replace(
      /\b(building|icon|hv|bb|character|hero|equipment|spell|trap|troop|pet|defense|resource|army|coc|clash|render|sprite|thumb|thumbnail|ui)\b/g,
      ' '
    )
    .replace(/\s+/g, ' ')
    .trim();

  return {
    relPath,
    ext,
    level,
    cleanedToken: stripped,
    fullBaseToken: normalizeToken(cleanedName),
    isBuilderBasePath,
  };
}

function findBestTarget(parsed, targets) {
  const candidates = [parsed.cleanedToken, parsed.fullBaseToken].filter(Boolean);
  let best = null;
  let bestScore = 0;

  for (const target of targets) {
    // Only match Builder Base targets if path suggests BB (and vice-versa for shared slugs like cannon/wall)
    if (target.isBuilderBase !== parsed.isBuilderBasePath) {
      continue;
    }

    for (const alias of target.aliases) {
      for (const token of candidates) {
        let score = 0;
        if (token === alias) {
          score = 100 + alias.length;
        } else if (
          token.startsWith(`${alias} `) ||
          token.endsWith(` ${alias}`) ||
          token.includes(` ${alias} `)
        ) {
          score = 60 + alias.length;
        }

        if (score > bestScore) {
          bestScore = score;
          best = target;
        }
      }
    }
  }

  return best;
}

function buildDestinationPath(target, level, ext) {
  const fileName = level !== null ? `lvl_${level}${ext}` : `default${ext}`;

  if (target.category === 'town_hall') {
    return path.join(ASSETS_OUT_DIR, 'town_hall', fileName);
  }
  if (target.category === 'bb_builder_hall') {
    return path.join(ASSETS_OUT_DIR, 'builder_base', 'builder_hall', fileName);
  }
  if (target.isBuilderBase) {
    const cleanCat = target.category.replace(/^bb_/, '');
    return path.join(
      ASSETS_OUT_DIR,
      'builder_base',
      cleanCat,
      target.slug,
      fileName
    );
  }
  return path.join(ASSETS_OUT_DIR, target.category, target.slug, fileName);
}

async function main() {
  const args = process.argv.slice(2);
  const dryRun = args.includes('--dry-run');
  const sourceArg = args.find((a) => !a.startsWith('--'));

  if (!sourceArg) {
    console.log(
      'Uso: node scripts/organizeFanKitAssets.mjs "<pasta_do_fankit>" [--dry-run]'
    );
    console.log(
      'Exemplo: node scripts/organizeFanKitAssets.mjs "C:\\Downloads\\Supercell_FanKit" --dry-run'
    );
    process.exit(1);
  }

  const sourceDir = path.resolve(sourceArg);
  const stat = await fs.stat(sourceDir).catch(() => null);
  if (!stat || !stat.isDirectory()) {
    console.error(`Pasta de origem não encontrada: ${sourceDir}`);
    process.exit(1);
  }

  const targets = await loadCatalogTargets();
  const files = await walkImageFiles(sourceDir);

  let matchedCount = 0;
  const unmatched = [];

  for (const file of files) {
    const parsed = parseSpriteFilename(file, sourceDir);
    const target = findBestTarget(parsed, targets);

    if (!target) {
      unmatched.push(parsed.relPath);
      continue;
    }

    const dest = buildDestinationPath(target, parsed.level, parsed.ext);
    const relDest = path.relative(FRONTEND_DIR, dest);
    matchedCount++;

    if (dryRun) {
      console.log(`[DRY-RUN] ${parsed.relPath}  ->  ${relDest}`);
    } else {
      await fs.mkdir(path.dirname(dest), { recursive: true });
      await fs.copyFile(file, dest);
      console.log(`[OK] ${parsed.relPath}  ->  ${relDest}`);
    }
  }

  console.log('\n--- Resumo ---');
  console.log(`Arquivos escaneados: ${files.length}`);
  console.log(
    `${dryRun ? 'Seriam copiados' : 'Copiados'}: ${matchedCount}`
  );
  console.log(`Não reconhecidos: ${unmatched.length}`);
  if (unmatched.length > 0 && unmatched.length <= 30) {
    console.log('Arquivos não reconhecidos:');
    for (const u of unmatched) {
      console.log(`  - ${u}`);
    }
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
