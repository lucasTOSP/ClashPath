/**
 * Syncs official Clash of Clans upgrade costs, build times, resources, and TH/BH requirements
 * from ClashKing's live datamined `static_data.json` into `codigo/frontend/src/data/officialGameData.json`.
 *
 * Run from repo root: node scripts/syncOfficialData.mjs
 * Or from codigo/frontend: npm run sync:data
 */
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const STATIC_DATA_URL = 'https://assets.clashk.ing/static_data.json';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const OUTPUT_PATH = path.resolve(
  __dirname,
  '../codigo/frontend/src/data/officialGameData.json'
);
const EXTRAS_OUTPUT_PATH = path.resolve(
  __dirname,
  '../codigo/frontend/src/data/officialExtrasData.json'
);

// All entity IDs tracked by our Home Village, Laboratory, Pets, and Builder Base catalogs
const TRACKED_IDS = new Set([
  // Home Village Defenses & Merged Defenses
  1000008, 1000009, 1000013, 1000012, 1000011, 1000028, 1000019, 1000032,
  1000021, 1000027, 1000031, 1000067, 1000015, 1000072, 1000077, 1000089,
  1000086, 1000107, 1000084, 1000085, 1000079, 1000102, 1000108,
  // Home Village Resources
  1000004, 1000002, 1000023, 1000005, 1000003, 1000024,
  // Home Village Army
  1000000, 1000006, 1000026, 1000007, 1000020, 1000029, 1000014, 1000071,
  1000070, 1000059, 1000068, 1000106,
  // Home Village Walls
  1000010,
  // Home Village Traps
  12000000, 12000001, 12000002, 12000005, 12000006, 12000008, 12000016, 12000020,
  // Home Village Heroes (6)
  28000000, 28000001, 28000006, 28000002, 28000004, 28000007,
  // Elixir Troops (19)
  4000000, 4000001, 4000003, 4000002, 4000004, 4000005, 4000006, 4000007,
  4000008, 4000009, 4000023, 4000024, 4000059, 4000053, 4000065, 4000095,
  4000110, 4000132, 4000177,
  // Dark Elixir Troops (13)
  4000010, 4000011, 4000012, 4000013, 4000015, 4000017, 4000022, 4000058,
  4000082, 4000097, 4000123, 4000150, 4000109,
  // Elixir Spells (11)
  26000000, 26000001, 26000002, 26000003, 26000005, 26000016, 26000035,
  26000053, 26000098, 26000120, 26000153,
  // Dark Spells (7)
  26000009, 26000010, 26000011, 26000017, 26000028, 26000070, 26000109,
  // Siege Machines (9)
  4000051, 4000052, 4000062, 4000075, 4000087, 4000091, 4000092, 4000135, 4000188,
  // Squads (12 — Lv 1 unlocked TH8..19, Lab upgrades Lv 2-3 at TH19)
  4000195, 4000196, 4000197, 4000198, 4000199, 4000200, 4000201, 4000202,
  4000203, 4000204, 4000205, 4000206,
  // Pets (12)
  73000000, 73000001, 73000002, 73000003, 73000004, 73000007, 73000008,
  73000009, 73000010, 73000011, 73000016, 73000017,
  // Builder Base Defenses (14)
  1000044, 1000048, 1000041, 1000043, 1000050, 1000055, 1000051, 1000054,
  1000045, 1000056, 1000057, 1000052, 1000063, 1000081,
  // Builder Base Resources & Special (8)
  1000037, 1000035, 1000038, 1000036, 1000058, 1000039, 1000078, 1000065,
  // Builder Base Army (5)
  1000040, 1000046, 1000042, 1000049, 1000082,
  // Builder Base Walls
  1000033,
  // Builder Base Traps (4)
  12000010, 12000011, 12000013, 12000014,
  // Builder Base Heroes (2)
  28000003, 28000005,
  // Builder Base Star Laboratory Troops (12)
  4000031, 4000032, 4000034, 4000033, 4000035, 4000041, 4000037, 4000042,
  4000038, 4000036, 4000070, 4000106,
]);

// Fallback minTh for buildings where Supercell CSV leaves required_townhall as null
const FALLBACK_MIN_TH = {
  1000065: 9, // B.O.B Control (BH 9)
};

function mapResource(raw) {
  const s = String(raw || '').toLowerCase();
  if (s.includes('dark')) return 'dark_elixir';
  if (s.includes('elixir')) return 'elixir';
  return 'gold';
}

function normalizeBuildingOrTrapLevels(entity) {
  const rawLevels = Array.isArray(entity.levels) ? entity.levels : [];
  const fallbackTh = FALLBACK_MIN_TH[entity._id] ?? 1;
  let lastTh = fallbackTh;

  return rawLevels.map((lvl) => {
    const minTh =
      typeof lvl.required_townhall === 'number' && lvl.required_townhall > 0
        ? lvl.required_townhall
        : lastTh;
    lastTh = minTh;
    return [
      lvl.level,
      minTh,
      Math.max(0, Math.round(lvl.build_cost ?? 0)),
      Math.max(0, Math.round(lvl.build_time ?? 0)),
    ];
  });
}

/**
 * In Supercell CSVs (and static_data.json), troops/spells/heroes/pets store
 * `upgrade_cost` and `upgrade_time` on level N to represent upgrading FROM N -> N+1.
 * Our app stores the cost/time to REACH level N on entry N.
 *
 * For Builder Base 2.0 troops (which unlock at higher display levels, max 20)
 * and Battle Copter (unlocks at display level 15, max 35), we align levels to
 * their in-game display levels (which match the official CoC export JSON).
 */
function normalizeResearchOrHeroLevels(entity, displayMaxCap = null) {
  const rawLevels = Array.isArray(entity.levels) ? entity.levels : [];
  if (rawLevels.length === 0) return [];

  const offset =
    displayMaxCap !== null && rawLevels.length < displayMaxCap
      ? displayMaxCap - rawLevels.length
      : 0;

  const firstRawTh =
    typeof rawLevels[0].required_townhall === 'number' &&
    rawLevels[0].required_townhall > 0
      ? rawLevels[0].required_townhall
      : 1;

  const result = [];

  // Placeholder free levels below unlock display level (e.g. Battle Copter 1..14)
  for (let lvl = 1; lvl <= offset; lvl++) {
    result.push([lvl, firstRawTh, 0, 0]);
  }

  let lastTh = firstRawTh;
  for (let i = 0; i < rawLevels.length; i++) {
    const curr = rawLevels[i];
    const prev = i > 0 ? rawLevels[i - 1] : null;
    const displayLevel = curr.level + offset;
    const minTh =
      typeof curr.required_townhall === 'number' && curr.required_townhall > 0
        ? curr.required_townhall
        : lastTh;
    lastTh = minTh;

    const cost = prev ? Math.max(0, Math.round(prev.upgrade_cost ?? 0)) : 0;
    const time = prev ? Math.max(0, Math.round(prev.upgrade_time ?? 0)) : 0;

    result.push([displayLevel, minTh, cost, time]);
  }

  return result;
}

async function main() {
  console.log(`Fetching ${STATIC_DATA_URL}...`);
  const res = await fetch(STATIC_DATA_URL);
  if (!res.ok) {
    throw new Error(`HTTP ${res.status} while fetching static_data.json`);
  }
  const data = await res.json();

  const output = {};

  for (const b of data.buildings ?? []) {
    if (!TRACKED_IDS.has(b._id)) continue;
    output[b._id] = {
      resource: mapResource(b.upgrade_resource),
      levels: normalizeBuildingOrTrapLevels(b),
    };
  }

  for (const tr of data.traps ?? []) {
    if (!TRACKED_IDS.has(tr._id)) continue;
    output[tr._id] = {
      resource: mapResource(tr.upgrade_resource),
      levels: normalizeBuildingOrTrapLevels(tr),
    };
  }

  for (const h of data.heroes ?? []) {
    if (!TRACKED_IDS.has(h._id)) continue;
    const cap = h._id === 28000005 ? 35 : null; // Battle Copter unlocks at display Lv 15 -> max 35
    output[h._id] = {
      resource: mapResource(h.upgrade_resource),
      levels: normalizeResearchOrHeroLevels(h, cap),
    };
  }

  for (const t of data.troops ?? []) {
    if (!TRACKED_IDS.has(t._id)) continue;
    const cap = t.village === 'builderBase' ? 20 : null;
    output[t._id] = {
      resource: mapResource(t.upgrade_resource),
      levels: normalizeResearchOrHeroLevels(t, cap),
    };
  }

  for (const sp of data.spells ?? []) {
    if (!TRACKED_IDS.has(sp._id)) continue;
    output[sp._id] = {
      resource: mapResource(sp.upgrade_resource),
      levels: normalizeResearchOrHeroLevels(sp, null),
    };
  }

  for (const p of data.pets ?? []) {
    if (!TRACKED_IDS.has(p._id)) continue;
    output[p._id] = {
      resource: mapResource(p.upgrade_resource),
      levels: normalizeResearchOrHeroLevels(p, null),
    };
  }

  // Sync Hero Equipment (Ore costs: [level, minTh, shinyOre, glowyOre, starryOre])
  const equipmentOutput = {};
  for (const eq of data.equipment ?? []) {
    const rawLevels = Array.isArray(eq.levels) ? eq.levels : [];
    if (rawLevels.length === 0) continue;

    let lastTh =
      typeof rawLevels[0].required_townhall === 'number' &&
      rawLevels[0].required_townhall > 0
        ? rawLevels[0].required_townhall
        : 8;

    const levels = [];
    for (let i = 0; i < rawLevels.length; i++) {
      const curr = rawLevels[i];
      const prev = i > 0 ? rawLevels[i - 1] : null;
      const minTh =
        typeof curr.required_townhall === 'number' && curr.required_townhall > 0
          ? curr.required_townhall
          : lastTh;
      lastTh = minTh;

      const prevCost = prev?.upgrade_cost ?? {};
      levels.push([
        curr.level,
        minTh,
        Math.max(0, Math.round(prevCost.shiny_ore ?? 0)),
        Math.max(0, Math.round(prevCost.glowy_ore ?? 0)),
        Math.max(0, Math.round(prevCost.starry_ore ?? 0)),
      ]);
    }

    equipmentOutput[eq._id] = {
      rarity:
        eq.rarity === 'Legendary'
          ? 'Legendary'
          : eq.rarity === 'Epic'
          ? 'Epic'
          : 'Common',
      hero: String(eq.hero || ''),
      levels,
    };
  }

  // Fallback for brand-new Legendary Equipment (Blizzard Axe / Machado Nevado, ID 90000063, Dec 2026)
  // if not yet present in static_data.json. Official totals Lv 1->33: 79,760 Shiny / 5,100 Glowy / 705 Starry.
  const hasBlizzardAxe = Object.values(equipmentOutput).some(
    (e) => e.rarity === 'Legendary'
  );
  if (!hasBlizzardAxe && !equipmentOutput['90000063']) {
    equipmentOutput['90000063'] = {
      rarity: 'Legendary',
      hero: 'Barbarian King',
      levels: [
        [1, 8, 0, 0, 0],
        [2, 8, 120, 0, 0],
        [3, 8, 240, 20, 0],
        [4, 8, 400, 0, 0],
        [5, 8, 600, 0, 0],
        [6, 8, 840, 100, 0],
        [7, 8, 1120, 0, 0],
        [8, 8, 1440, 0, 0],
        [9, 8, 1800, 200, 10],
        [10, 8, 1900, 0, 0],
        [11, 8, 2000, 0, 0],
        [12, 8, 2100, 400, 20],
        [13, 10, 2200, 0, 0],
        [14, 10, 2300, 0, 0],
        [15, 10, 2400, 600, 30],
        [16, 12, 2500, 0, 0],
        [17, 12, 2600, 0, 0],
        [18, 12, 2700, 600, 50],
        [19, 14, 2800, 0, 0],
        [20, 14, 2900, 0, 0],
        [21, 14, 3000, 600, 90],
        [22, 15, 3100, 0, 0],
        [23, 15, 3200, 0, 0],
        [24, 15, 3300, 600, 110],
        [25, 16, 3400, 0, 0],
        [26, 16, 3500, 0, 0],
        [27, 16, 3600, 600, 120],
        [28, 16, 3700, 0, 0],
        [29, 16, 3800, 0, 0],
        [30, 16, 3900, 680, 135],
        [31, 18, 4000, 0, 0],
        [32, 18, 4100, 0, 0],
        [33, 18, 4200, 700, 140],
      ],
    };
  }

  // Sync Village Helpers ([level, minTh, gemsCost, boostMultiplier])
  const helpersOutput = {};
  for (const helper of data.helpers ?? []) {
    const rawLevels = Array.isArray(helper.levels) ? helper.levels : [];
    if (rawLevels.length === 0) continue;

    let lastTh = 9;
    const levels = rawLevels.map((lvl) => {
      const minTh =
        typeof lvl.required_townhall === 'number' && lvl.required_townhall > 0
          ? lvl.required_townhall
          : lastTh;
      lastTh = minTh;
      return [
        lvl.level,
        minTh,
        Math.max(0, Math.round(lvl.upgrade_cost ?? 0)),
        Math.max(0, Math.round(lvl.boost_multiplier ?? 0)),
      ];
    });

    helpersOutput[helper._id] = { levels };
  }

  // Fallback for Blacksmith Level 11 (TH18, 31M Elixir, 15d 12h — unlocks Legendary Equipment Lv 31-33)
  if (
    output[1000070] &&
    !output[1000070].levels.some((lvl) => lvl[0] === 11)
  ) {
    output[1000070].levels.push([11, 18, 31000000, 1339200]);
  }

  const missing = [...TRACKED_IDS].filter((id) => !output[id]);
  if (missing.length > 0) {
    console.warn('Warning: Missing IDs in static_data.json:', missing);
  }

  await fs.writeFile(OUTPUT_PATH, JSON.stringify(output, null, 2) + '\n', 'utf8');
  await fs.writeFile(
    EXTRAS_OUTPUT_PATH,
    JSON.stringify({ equipment: equipmentOutput, helpers: helpersOutput }, null, 2) + '\n',
    'utf8'
  );
  console.log(
    `Synced ${Object.keys(output).length}/${TRACKED_IDS.size} entities, ${Object.keys(equipmentOutput).length} equipment, and ${Object.keys(helpersOutput).length} helpers.`
  );
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
