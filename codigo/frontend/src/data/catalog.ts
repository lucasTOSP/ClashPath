import { Category, EntityDefinition, ResourceType, UpgradeLevel } from '../types/game';

export const TOWN_HALL_ID = 1000001;
export const MIN_TH = 1;
export const MAX_TH = 16;

export const CATEGORY_META: Record<
  Category,
  { label: string; accent: string }
> = {
  defenses: {
    label: 'Defesas',
    accent: 'text-amber-400',
  },
  resources: {
    label: 'Recursos',
    accent: 'text-emerald-400',
  },
  army: {
    label: 'Exército',
    accent: 'text-fuchsia-400',
  },
  traps: {
    label: 'Armadilhas',
    accent: 'text-orange-400',
  },
  heroes: {
    label: 'Heróis',
    accent: 'text-violet-400',
  },
  walls: {
    label: 'Muros',
    accent: 'text-sky-400',
  },
};

export const CATEGORIES_ORDER: Category[] = [
  'defenses',
  'resources',
  'army',
  'traps',
  'heroes',
  'walls',
];

const MINUTE = 60;
const HOUR = 3600;
const DAY = 86400;

/**
 * Helper to expand concise [th, count] milestones into a full Record<number, number> for TH1..TH16.
 */
function countsByTh(milestones: Array<[number, number]>): Record<number, number> {
  const result: Record<number, number> = {};
  let current = 0;
  const map = new Map(milestones);
  for (let th = MIN_TH; th <= MAX_TH; th++) {
    if (map.has(th)) {
      current = map.get(th)!;
    }
    result[th] = current;
  }
  return result;
}

/**
 * Helper to build UpgradeLevel entries concisely from tuples:
 * [level, minTh, cost, buildTimeSeconds]
 */
function buildLevels(
  resource: ResourceType,
  specs: Array<[number, number, number, number]>
): UpgradeLevel[] {
  return specs.map(([level, minTh, cost, buildTimeSeconds]) => ({
    level,
    minTh,
    cost,
    resource,
    buildTimeSeconds,
  }));
}

/**
 * Generates hero levels cleanly from TH cap milestones.
 */
function buildHeroLevels(
  resource: ResourceType,
  maxLevelByTh: Array<[number, number]>,
  baseCost: number,
  costStep: number,
  baseTimeHours: number,
  maxTimeHours: number
): UpgradeLevel[] {
  const levels: UpgradeLevel[] = [];
  const totalMax = maxLevelByTh[maxLevelByTh.length - 1][1];
  let milestoneIdx = 0;

  for (let lvl = 1; lvl <= totalMax; lvl++) {
    while (
      milestoneIdx < maxLevelByTh.length - 1 &&
      lvl > maxLevelByTh[milestoneIdx][1]
    ) {
      milestoneIdx++;
    }
    const minTh = maxLevelByTh[milestoneIdx][0];
    const progress = totalMax > 1 ? (lvl - 1) / (totalMax - 1) : 0;
    const cost = lvl === 1 ? baseCost : Math.round((baseCost + (lvl - 1) * costStep) / 500) * 500;
    const timeHours =
      lvl === 1
        ? 0
        : Math.round(baseTimeHours + progress * (maxTimeHours - baseTimeHours));
    levels.push({
      level: lvl,
      minTh,
      cost,
      resource,
      buildTimeSeconds: timeHours * HOUR,
    });
  }
  return levels;
}

export const CATALOG: EntityDefinition[] = [
  // ============================ DEFENSES ============================
  {
    id: 1000008,
    slug: 'cannon',
    name: 'Canhão',
    category: 'defenses',
    maxCountByTh: countsByTh([
      [1, 2],
      [5, 3],
      [7, 5],
      [10, 6],
      [11, 7],
    ]),
    levels: buildLevels('gold', [
      [1, 1, 250, 10],
      [2, 1, 1000, 15 * MINUTE],
      [3, 2, 4000, 30 * MINUTE],
      [4, 3, 16000, 1 * HOUR],
      [5, 4, 50000, 2 * HOUR],
      [6, 5, 100000, 4 * HOUR],
      [7, 6, 200000, 6 * HOUR],
      [8, 7, 400000, 8 * HOUR],
      [9, 8, 600000, 12 * HOUR],
      [10, 8, 800000, 16 * HOUR],
      [11, 9, 1200000, 1 * DAY],
      [12, 10, 1800000, 1.5 * DAY],
      [13, 10, 2400000, 2 * DAY],
      [14, 11, 3200000, 2.5 * DAY],
      [15, 11, 4000000, 3 * DAY],
      [16, 12, 5200000, 4 * DAY],
      [17, 12, 6500000, 5 * DAY],
      [18, 13, 8200000, 6 * DAY],
      [19, 13, 9800000, 7 * DAY],
      [20, 14, 12000000, 8 * DAY],
      [21, 15, 14500000, 9 * DAY],
    ]),
  },
  {
    id: 1000009,
    slug: 'archer_tower',
    name: 'Torre Arqueira',
    category: 'defenses',
    maxCountByTh: countsByTh([
      [2, 1],
      [4, 2],
      [5, 3],
      [7, 4],
      [8, 5],
      [9, 6],
      [10, 7],
      [11, 8],
    ]),
    levels: buildLevels('gold', [
      [1, 2, 1000, 15 * MINUTE],
      [2, 2, 2000, 30 * MINUTE],
      [3, 3, 5000, 45 * MINUTE],
      [4, 4, 20000, 1.5 * HOUR],
      [5, 5, 80000, 3 * HOUR],
      [6, 5, 160000, 5 * HOUR],
      [7, 6, 300000, 8 * HOUR],
      [8, 7, 500000, 10 * HOUR],
      [9, 8, 700000, 14 * HOUR],
      [10, 8, 950000, 18 * HOUR],
      [11, 9, 1400000, 1 * DAY],
      [12, 10, 2000000, 1.5 * DAY],
      [13, 10, 2600000, 2 * DAY],
      [14, 11, 3400000, 2.5 * DAY],
      [15, 11, 4200000, 3 * DAY],
      [16, 12, 5400000, 4 * DAY],
      [17, 12, 6800000, 5 * DAY],
      [18, 13, 8500000, 6 * DAY],
      [19, 13, 10200000, 7 * DAY],
      [20, 14, 12500000, 8 * DAY],
      [21, 15, 15000000, 9 * DAY],
    ]),
  },
  {
    id: 1000013,
    slug: 'mortar',
    name: 'Morteiro',
    category: 'defenses',
    maxCountByTh: countsByTh([
      [3, 1],
      [6, 2],
      [7, 3],
      [8, 4],
    ]),
    levels: buildLevels('gold', [
      [1, 3, 5000, 3 * HOUR],
      [2, 4, 25000, 6 * HOUR],
      [3, 5, 100000, 8 * HOUR],
      [4, 6, 300000, 12 * HOUR],
      [5, 7, 600000, 16 * HOUR],
      [6, 8, 1000000, 1 * DAY],
      [7, 9, 1600000, 1.5 * DAY],
      [8, 10, 2400000, 2 * DAY],
      [9, 11, 3400000, 2.5 * DAY],
      [10, 11, 4200000, 3 * DAY],
      [11, 12, 5600000, 4 * DAY],
      [12, 12, 7000000, 5 * DAY],
      [13, 13, 9000000, 6 * DAY],
      [14, 14, 11500000, 7.5 * DAY],
      [15, 15, 14500000, 9 * DAY],
      [16, 16, 17500000, 10 * DAY],
    ]),
  },
  {
    id: 1000012,
    slug: 'air_defense',
    name: 'Defesa Aérea',
    category: 'defenses',
    maxCountByTh: countsByTh([
      [4, 1],
      [6, 2],
      [7, 3],
      [9, 4],
    ]),
    levels: buildLevels('gold', [
      [1, 4, 22000, 2 * HOUR],
      [2, 4, 80000, 4 * HOUR],
      [3, 5, 220000, 8 * HOUR],
      [4, 6, 450000, 12 * HOUR],
      [5, 7, 800000, 16 * HOUR],
      [6, 8, 1200000, 1 * DAY],
      [7, 9, 2000000, 1.5 * DAY],
      [8, 10, 3000000, 2 * DAY],
      [9, 11, 4400000, 3 * DAY],
      [10, 12, 6500000, 4.5 * DAY],
      [11, 13, 9500000, 6.5 * DAY],
      [12, 14, 12500000, 8 * DAY],
      [13, 15, 15500000, 9.5 * DAY],
      [14, 16, 18500000, 11 * DAY],
    ]),
  },
  {
    id: 1000011,
    slug: 'wizard_tower',
    name: 'Torre do Mago',
    category: 'defenses',
    maxCountByTh: countsByTh([
      [5, 1],
      [6, 2],
      [8, 3],
      [9, 4],
      [11, 5],
    ]),
    levels: buildLevels('gold', [
      [1, 5, 120000, 4 * HOUR],
      [2, 5, 250000, 6 * HOUR],
      [3, 6, 450000, 10 * HOUR],
      [4, 7, 750000, 14 * HOUR],
      [5, 8, 1100000, 18 * HOUR],
      [6, 8, 1500000, 1 * DAY],
      [7, 9, 2200000, 1.5 * DAY],
      [8, 10, 3200000, 2 * DAY],
      [9, 10, 4000000, 2.5 * DAY],
      [10, 11, 5200000, 3.5 * DAY],
      [11, 12, 7000000, 5 * DAY],
      [12, 13, 9500000, 6.5 * DAY],
      [13, 13, 11500000, 7.5 * DAY],
      [14, 14, 13800000, 8.5 * DAY],
      [15, 15, 16200000, 10 * DAY],
      [16, 16, 19000000, 11 * DAY],
    ]),
  },
  {
    id: 1000028,
    slug: 'air_sweeper',
    name: 'Dispensador Aéreo',
    category: 'defenses',
    maxCountByTh: countsByTh([
      [6, 1],
      [9, 2],
    ]),
    levels: buildLevels('gold', [
      [1, 6, 400000, 8 * HOUR],
      [2, 6, 650000, 12 * HOUR],
      [3, 7, 1000000, 16 * HOUR],
      [4, 8, 1500000, 1 * DAY],
      [5, 9, 2200000, 1.5 * DAY],
      [6, 10, 3400000, 2.5 * DAY],
      [7, 11, 4800000, 3.5 * DAY],
    ]),
  },
  {
    id: 1000019,
    slug: 'hidden_tesla',
    name: 'Tesla Oculta',
    category: 'defenses',
    maxCountByTh: countsByTh([
      [7, 2],
      [8, 3],
      [9, 4],
      [12, 5],
    ]),
    levels: buildLevels('gold', [
      [1, 7, 500000, 6 * HOUR],
      [2, 7, 750000, 10 * HOUR],
      [3, 7, 1000000, 14 * HOUR],
      [4, 8, 1350000, 18 * HOUR],
      [5, 8, 1700000, 1 * DAY],
      [6, 8, 2100000, 1.25 * DAY],
      [7, 9, 2600000, 1.5 * DAY],
      [8, 10, 3400000, 2 * DAY],
      [9, 11, 4500000, 3 * DAY],
      [10, 12, 6200000, 4 * DAY],
      [11, 13, 8500000, 5.5 * DAY],
      [12, 13, 10500000, 6.5 * DAY],
      [13, 14, 13000000, 8 * DAY],
      [14, 15, 15800000, 9.5 * DAY],
      [15, 16, 18500000, 11 * DAY],
    ]),
  },
  {
    id: 1000032,
    slug: 'bomb_tower',
    name: 'Torre de Bombas',
    category: 'defenses',
    maxCountByTh: countsByTh([
      [8, 1],
      [10, 2],
    ]),
    levels: buildLevels('gold', [
      [1, 8, 1200000, 12 * HOUR],
      [2, 8, 1800000, 18 * HOUR],
      [3, 9, 2400000, 1.5 * DAY],
      [4, 10, 3400000, 2 * DAY],
      [5, 11, 4600000, 3 * DAY],
      [6, 11, 5600000, 3.5 * DAY],
      [7, 12, 7200000, 4.5 * DAY],
      [8, 13, 9600000, 6 * DAY],
      [9, 14, 12500000, 7.5 * DAY],
      [10, 15, 15200000, 9 * DAY],
      [11, 16, 18200000, 10.5 * DAY],
    ]),
  },
  {
    id: 1000021,
    slug: 'x_bow',
    name: 'X-Besta',
    category: 'defenses',
    maxCountByTh: countsByTh([
      [9, 2],
      [10, 3],
      [11, 4],
    ]),
    levels: buildLevels('gold', [
      [1, 9, 1500000, 1 * DAY],
      [2, 9, 2200000, 1.5 * DAY],
      [3, 9, 3000000, 2 * DAY],
      [4, 10, 4200000, 3 * DAY],
      [5, 11, 5800000, 4 * DAY],
      [6, 12, 7800000, 5.5 * DAY],
      [7, 13, 10200000, 7 * DAY],
      [8, 13, 12200000, 8 * DAY],
      [9, 14, 14500000, 9.5 * DAY],
      [10, 15, 17000000, 11 * DAY],
      [11, 16, 19800000, 12 * DAY],
    ]),
  },
  {
    id: 1000027,
    slug: 'inferno_tower',
    name: 'Torre Inferno',
    category: 'defenses',
    maxCountByTh: countsByTh([
      [10, 2],
      [12, 3],
    ]),
    levels: buildLevels('gold', [
      [1, 10, 2200000, 1.5 * DAY],
      [2, 10, 3200000, 2 * DAY],
      [3, 10, 4400000, 3 * DAY],
      [4, 11, 5600000, 4 * DAY],
      [5, 11, 6800000, 4.5 * DAY],
      [6, 12, 8500000, 6 * DAY],
      [7, 13, 11000000, 7.5 * DAY],
      [8, 14, 14200000, 9 * DAY],
      [9, 15, 17500000, 10.5 * DAY],
      [10, 16, 20500000, 12 * DAY],
    ]),
  },
  {
    id: 1000031,
    slug: 'eagle_artillery',
    name: 'Artilharia Águia',
    category: 'defenses',
    maxCountByTh: countsByTh([[11, 1]]),
    levels: buildLevels('gold', [
      [1, 11, 5000000, 3.5 * DAY],
      [2, 11, 7000000, 5 * DAY],
      [3, 12, 9500000, 6.5 * DAY],
      [4, 13, 12500000, 8 * DAY],
      [5, 14, 15500000, 10 * DAY],
      [6, 15, 18800000, 11.5 * DAY],
      [7, 16, 21500000, 13 * DAY],
    ]),
  },
  {
    id: 1000067,
    slug: 'scattershot',
    name: 'Disseminador',
    category: 'defenses',
    maxCountByTh: countsByTh([[13, 2]]),
    levels: buildLevels('gold', [
      [1, 13, 9500000, 6 * DAY],
      [2, 13, 12500000, 8 * DAY],
      [3, 14, 15800000, 9.5 * DAY],
      [4, 15, 18800000, 11 * DAY],
      [5, 16, 21500000, 12.5 * DAY],
    ]),
  },

  // ============================ RESOURCES ============================
  {
    id: 1000004,
    slug: 'gold_mine',
    name: 'Mina de Ouro',
    category: 'resources',
    maxCountByTh: countsByTh([
      [1, 1],
      [2, 2],
      [3, 3],
      [4, 4],
      [5, 5],
      [6, 6],
      [10, 7],
    ]),
    levels: buildLevels('elixir', [
      [1, 1, 150, 10],
      [2, 1, 300, 1 * MINUTE],
      [3, 2, 700, 5 * MINUTE],
      [4, 2, 1400, 15 * MINUTE],
      [5, 3, 3000, 1 * HOUR],
      [6, 3, 7000, 2 * HOUR],
      [7, 4, 14000, 4 * HOUR],
      [8, 4, 28000, 6 * HOUR],
      [9, 5, 56000, 8 * HOUR],
      [10, 5, 84000, 12 * HOUR],
      [11, 7, 168000, 16 * HOUR],
      [12, 8, 336000, 1 * DAY],
      [13, 9, 700000, 1.5 * DAY],
      [14, 10, 1200000, 2 * DAY],
      [15, 12, 2200000, 3 * DAY],
      [16, 14, 3800000, 4 * DAY],
    ]),
  },
  {
    id: 1000002,
    slug: 'elixir_collector',
    name: 'Coletor de Elixir',
    category: 'resources',
    maxCountByTh: countsByTh([
      [1, 1],
      [2, 2],
      [3, 3],
      [4, 4],
      [5, 5],
      [6, 6],
      [10, 7],
    ]),
    levels: buildLevels('gold', [
      [1, 1, 150, 10],
      [2, 1, 300, 1 * MINUTE],
      [3, 2, 700, 5 * MINUTE],
      [4, 2, 1400, 15 * MINUTE],
      [5, 3, 3000, 1 * HOUR],
      [6, 3, 7000, 2 * HOUR],
      [7, 4, 14000, 4 * HOUR],
      [8, 4, 28000, 6 * HOUR],
      [9, 5, 56000, 8 * HOUR],
      [10, 5, 84000, 12 * HOUR],
      [11, 7, 168000, 16 * HOUR],
      [12, 8, 336000, 1 * DAY],
      [13, 9, 700000, 1.5 * DAY],
      [14, 10, 1200000, 2 * DAY],
      [15, 12, 2200000, 3 * DAY],
      [16, 14, 3800000, 4 * DAY],
    ]),
  },
  {
    id: 1000023,
    slug: 'dark_elixir_drill',
    name: 'Broca de Elixir Negro',
    category: 'resources',
    maxCountByTh: countsByTh([
      [7, 1],
      [8, 2],
      [9, 3],
    ]),
    levels: buildLevels('elixir', [
      [1, 7, 600000, 6 * HOUR],
      [2, 7, 900000, 10 * HOUR],
      [3, 7, 1200000, 14 * HOUR],
      [4, 9, 1600000, 1 * DAY],
      [5, 9, 2000000, 1.5 * DAY],
      [6, 9, 2500000, 2 * DAY],
      [7, 10, 3200000, 2.5 * DAY],
      [8, 11, 4200000, 3.5 * DAY],
      [9, 12, 5800000, 4.5 * DAY],
      [10, 14, 8200000, 6 * DAY],
    ]),
  },
  {
    id: 1000005,
    slug: 'gold_storage',
    name: 'Depósito de Ouro',
    category: 'resources',
    maxCountByTh: countsByTh([
      [1, 1],
      [3, 2],
      [8, 3],
      [9, 4],
    ]),
    levels: buildLevels('elixir', [
      [1, 1, 300, 10],
      [2, 2, 750, 15 * MINUTE],
      [3, 2, 1500, 30 * MINUTE],
      [4, 3, 3000, 1 * HOUR],
      [5, 3, 6000, 2 * HOUR],
      [6, 3, 12000, 3 * HOUR],
      [7, 4, 25000, 4 * HOUR],
      [8, 4, 50000, 6 * HOUR],
      [9, 5, 100000, 8 * HOUR],
      [10, 6, 250000, 12 * HOUR],
      [11, 7, 500000, 18 * HOUR],
      [12, 11, 1800000, 1.5 * DAY],
      [13, 12, 3200000, 2.5 * DAY],
      [14, 13, 5000000, 4 * DAY],
      [15, 14, 7200000, 5.5 * DAY],
      [16, 15, 9500000, 7 * DAY],
      [17, 16, 12000000, 8.5 * DAY],
    ]),
  },
  {
    id: 1000003,
    slug: 'elixir_storage',
    name: 'Depósito de Elixir',
    category: 'resources',
    maxCountByTh: countsByTh([
      [1, 1],
      [3, 2],
      [8, 3],
      [9, 4],
    ]),
    levels: buildLevels('gold', [
      [1, 1, 300, 10],
      [2, 2, 750, 15 * MINUTE],
      [3, 2, 1500, 30 * MINUTE],
      [4, 3, 3000, 1 * HOUR],
      [5, 3, 6000, 2 * HOUR],
      [6, 3, 12000, 3 * HOUR],
      [7, 4, 25000, 4 * HOUR],
      [8, 4, 50000, 6 * HOUR],
      [9, 5, 100000, 8 * HOUR],
      [10, 6, 250000, 12 * HOUR],
      [11, 7, 500000, 18 * HOUR],
      [12, 11, 1800000, 1.5 * DAY],
      [13, 12, 3200000, 2.5 * DAY],
      [14, 13, 5000000, 4 * DAY],
      [15, 14, 7200000, 5.5 * DAY],
      [16, 15, 9500000, 7 * DAY],
      [17, 16, 12000000, 8.5 * DAY],
    ]),
  },
  {
    id: 1000024,
    slug: 'dark_elixir_storage',
    name: 'Depósito de Elixir Negro',
    category: 'resources',
    maxCountByTh: countsByTh([[7, 1]]),
    levels: buildLevels('elixir', [
      [1, 7, 500000, 8 * HOUR],
      [2, 7, 900000, 12 * HOUR],
      [3, 8, 1400000, 18 * HOUR],
      [4, 8, 2000000, 1 * DAY],
      [5, 9, 2600000, 1.5 * DAY],
      [6, 9, 3200000, 2 * DAY],
      [7, 12, 5200000, 3.5 * DAY],
      [8, 13, 7600000, 5 * DAY],
      [9, 14, 10500000, 6.5 * DAY],
      [10, 15, 13500000, 8 * DAY],
      [11, 16, 16500000, 9.5 * DAY],
    ]),
  },

  // ============================ ARMY ============================
  {
    id: 1000000,
    slug: 'army_camp',
    name: 'Acampamento',
    category: 'army',
    maxCountByTh: countsByTh([
      [1, 1],
      [3, 2],
      [5, 3],
      [7, 4],
    ]),
    levels: buildLevels('elixir', [
      [1, 1, 250, 10],
      [2, 2, 2000, 30 * MINUTE],
      [3, 3, 10000, 1 * HOUR],
      [4, 4, 80000, 3 * HOUR],
      [5, 5, 220000, 6 * HOUR],
      [6, 6, 600000, 12 * HOUR],
      [7, 9, 1800000, 1.5 * DAY],
      [8, 10, 3200000, 2.5 * DAY],
      [9, 11, 5000000, 3.5 * DAY],
      [10, 12, 7500000, 5 * DAY],
      [11, 13, 10500000, 7 * DAY],
      [12, 15, 15000000, 9.5 * DAY],
    ]),
  },
  {
    id: 1000006,
    slug: 'barracks',
    name: 'Quartel',
    category: 'army',
    maxCountByTh: countsByTh([[1, 1]]),
    levels: buildLevels('elixir', [
      [1, 1, 200, 10],
      [2, 1, 1000, 15 * MINUTE],
      [3, 1, 2500, 30 * MINUTE],
      [4, 2, 5000, 1 * HOUR],
      [5, 3, 10000, 2 * HOUR],
      [6, 4, 50000, 4 * HOUR],
      [7, 5, 150000, 6 * HOUR],
      [8, 6, 400000, 10 * HOUR],
      [9, 7, 900000, 16 * HOUR],
      [10, 8, 1500000, 1 * DAY],
      [11, 9, 2200000, 1.5 * DAY],
      [12, 10, 3200000, 2.5 * DAY],
      [13, 11, 4600000, 3.5 * DAY],
      [14, 12, 6800000, 5 * DAY],
      [15, 13, 9500000, 6.5 * DAY],
      [16, 15, 13500000, 8.5 * DAY],
      [17, 16, 17500000, 10.5 * DAY],
    ]),
  },
  {
    id: 1000026,
    slug: 'dark_barracks',
    name: 'Quartel Negro',
    category: 'army',
    maxCountByTh: countsByTh([[7, 1]]),
    levels: buildLevels('elixir', [
      [1, 7, 500000, 8 * HOUR],
      [2, 7, 900000, 12 * HOUR],
      [3, 8, 1400000, 18 * HOUR],
      [4, 8, 1900000, 1 * DAY],
      [5, 9, 2500000, 1.5 * DAY],
      [6, 9, 3100000, 2 * DAY],
      [7, 10, 4000000, 2.5 * DAY],
      [8, 11, 5200000, 3.5 * DAY],
      [9, 12, 7200000, 5 * DAY],
      [10, 15, 11500000, 7.5 * DAY],
      [11, 16, 15500000, 9.5 * DAY],
    ]),
  },
  {
    id: 1000007,
    slug: 'laboratory',
    name: 'Laboratório',
    category: 'army',
    maxCountByTh: countsByTh([[3, 1]]),
    levels: buildLevels('elixir', [
      [1, 3, 10000, 15 * MINUTE],
      [2, 4, 25000, 1 * HOUR],
      [3, 5, 50000, 3 * HOUR],
      [4, 6, 120000, 6 * HOUR],
      [5, 7, 300000, 12 * HOUR],
      [6, 8, 650000, 18 * HOUR],
      [7, 9, 1400000, 1.5 * DAY],
      [8, 10, 2400000, 2 * DAY],
      [9, 11, 3600000, 3 * DAY],
      [10, 12, 5200000, 4 * DAY],
      [11, 13, 7400000, 5.5 * DAY],
      [12, 14, 9800000, 7 * DAY],
      [13, 15, 12500000, 8.5 * DAY],
      [14, 16, 15800000, 10 * DAY],
    ]),
  },
  {
    id: 1000020,
    slug: 'spell_factory',
    name: 'Fábrica de Feitiços',
    category: 'army',
    maxCountByTh: countsByTh([[5, 1]]),
    levels: buildLevels('elixir', [
      [1, 5, 150000, 6 * HOUR],
      [2, 6, 400000, 12 * HOUR],
      [3, 7, 900000, 18 * HOUR],
      [4, 9, 1800000, 1.5 * DAY],
      [5, 10, 3000000, 2.5 * DAY],
      [6, 11, 4500000, 3.5 * DAY],
      [7, 13, 8500000, 6 * DAY],
    ]),
  },
  {
    id: 1000029,
    slug: 'dark_spell_factory',
    name: 'Fábrica de Feitiços Sombrios',
    category: 'army',
    maxCountByTh: countsByTh([[8, 1]]),
    levels: buildLevels('elixir', [
      [1, 8, 1000000, 12 * HOUR],
      [2, 8, 1500000, 18 * HOUR],
      [3, 9, 2200000, 1.5 * DAY],
      [4, 9, 2800000, 2 * DAY],
      [5, 10, 3800000, 3 * DAY],
      [6, 14, 9500000, 6.5 * DAY],
    ]),
  },
  {
    id: 1000014,
    slug: 'clan_castle',
    name: 'Castelo do Clã',
    category: 'army',
    maxCountByTh: countsByTh([[1, 1]]),
    levels: buildLevels('elixir', [
      [1, 1, 10000, 10],
      [2, 4, 100000, 4 * HOUR],
      [3, 6, 600000, 12 * HOUR],
      [4, 8, 1400000, 1 * DAY],
      [5, 9, 2800000, 2 * DAY],
      [6, 10, 4500000, 3 * DAY],
      [7, 11, 6800000, 4.5 * DAY],
      [8, 12, 9500000, 6 * DAY],
      [9, 13, 12800000, 8 * DAY],
      [10, 14, 15800000, 10 * DAY],
      [11, 15, 18800000, 11.5 * DAY],
      [12, 16, 21500000, 13 * DAY],
    ]),
  },
  {
    id: 1000059,
    slug: 'workshop',
    name: 'Oficina',
    category: 'army',
    maxCountByTh: countsByTh([[12, 1]]),
    levels: buildLevels('elixir', [
      [1, 12, 5200000, 4 * DAY],
      [2, 12, 6800000, 5 * DAY],
      [3, 12, 8400000, 6 * DAY],
      [4, 13, 10500000, 7.5 * DAY],
      [5, 13, 12200000, 8.5 * DAY],
      [6, 14, 14800000, 10 * DAY],
      [7, 15, 17500000, 11.5 * DAY],
    ]),
  },

  // ============================ TRAPS ============================
  {
    id: 12000000,
    slug: 'bomb',
    name: 'Bomba',
    category: 'traps',
    maxCountByTh: countsByTh([
      [3, 2],
      [5, 4],
      [7, 6],
      [14, 7],
      [15, 8],
    ]),
    levels: buildLevels('gold', [
      [1, 3, 400, 10],
      [2, 3, 1000, 15 * MINUTE],
      [3, 5, 10000, 1 * HOUR],
      [4, 7, 100000, 4 * HOUR],
      [5, 8, 500000, 8 * HOUR],
      [6, 9, 1000000, 12 * HOUR],
      [7, 10, 1600000, 1 * DAY],
      [8, 11, 2400000, 1.5 * DAY],
      [9, 12, 3400000, 2 * DAY],
      [10, 14, 5200000, 3 * DAY],
      [11, 15, 7000000, 4 * DAY],
      [12, 16, 9200000, 5 * DAY],
    ]),
  },
  {
    id: 12000001,
    slug: 'spring_trap',
    name: 'Armadilha de Mola',
    category: 'traps',
    maxCountByTh: countsByTh([
      [4, 2],
      [6, 4],
      [8, 6],
      [13, 8],
      [14, 9],
    ]),
    levels: buildLevels('gold', [
      [1, 4, 2000, 10],
      [2, 7, 150000, 4 * HOUR],
      [3, 8, 450000, 8 * HOUR],
      [4, 9, 900000, 16 * HOUR],
      [5, 10, 1800000, 1.5 * DAY],
    ]),
  },
  {
    id: 12000002,
    slug: 'giant_bomb',
    name: 'Bomba Gigante',
    category: 'traps',
    maxCountByTh: countsByTh([
      [6, 1],
      [7, 2],
      [8, 3],
      [9, 4],
      [10, 5],
      [12, 6],
      [14, 7],
    ]),
    levels: buildLevels('gold', [
      [1, 6, 12500, 10],
      [2, 6, 60000, 4 * HOUR],
      [3, 8, 500000, 10 * HOUR],
      [4, 10, 1600000, 1 * DAY],
      [5, 11, 2800000, 1.5 * DAY],
      [6, 13, 4800000, 2.5 * DAY],
      [7, 13, 6200000, 3.5 * DAY],
      [8, 14, 8000000, 4.5 * DAY],
      [9, 15, 10200000, 5.5 * DAY],
      [10, 16, 12500000, 6.5 * DAY],
    ]),
  },
  {
    id: 12000005,
    slug: 'air_bomb',
    name: 'Bomba Aérea',
    category: 'traps',
    maxCountByTh: countsByTh([
      [5, 2],
      [8, 4],
      [10, 5],
      [12, 6],
      [14, 7],
    ]),
    levels: buildLevels('gold', [
      [1, 5, 4000, 10],
      [2, 5, 20000, 2 * HOUR],
      [3, 7, 150000, 6 * HOUR],
      [4, 9, 800000, 12 * HOUR],
      [5, 11, 2000000, 1.5 * DAY],
      [6, 12, 3400000, 2 * DAY],
      [7, 13, 5200000, 3 * DAY],
      [8, 14, 7200000, 4 * DAY],
      [9, 15, 9500000, 5 * DAY],
      [10, 16, 11800000, 6 * DAY],
    ]),
  },
  {
    id: 12000006,
    slug: 'seeking_air_mine',
    name: 'Mina Aérea Guiada',
    category: 'traps',
    maxCountByTh: countsByTh([
      [7, 1],
      [8, 2],
      [9, 4],
      [10, 5],
      [12, 6],
      [13, 7],
      [14, 8],
    ]),
    levels: buildLevels('gold', [
      [1, 7, 15000, 10],
      [2, 9, 1200000, 16 * HOUR],
      [3, 10, 2400000, 1.5 * DAY],
      [4, 13, 4600000, 2.5 * DAY],
      [5, 15, 8200000, 4.5 * DAY],
      [6, 16, 11200000, 6 * DAY],
    ]),
  },
  {
    id: 12000008,
    slug: 'skeleton_trap',
    name: 'Armadilha de Esqueleto',
    category: 'traps',
    maxCountByTh: countsByTh([
      [8, 2],
      [10, 3],
      [14, 4],
    ]),
    levels: buildLevels('gold', [
      [1, 8, 6000, 10],
      [2, 8, 400000, 6 * HOUR],
      [3, 9, 1000000, 16 * HOUR],
      [4, 11, 2400000, 1.5 * DAY],
    ]),
  },
  {
    id: 12000016,
    slug: 'tornado_trap',
    name: 'Armadilha de Tornado',
    category: 'traps',
    maxCountByTh: countsByTh([[11, 1]]),
    levels: buildLevels('gold', [
      [1, 11, 1800000, 10],
      [2, 11, 2800000, 1.5 * DAY],
      [3, 12, 4200000, 2.5 * DAY],
    ]),
  },

  // ============================ HEROES ============================
  {
    id: 28000000,
    slug: 'barbarian_king',
    name: 'Rei Bárbaro',
    category: 'heroes',
    maxCountByTh: countsByTh([[7, 1]]),
    levels: buildHeroLevels(
      'dark_elixir',
      [
        [7, 5],
        [8, 10],
        [9, 30],
        [10, 40],
        [11, 50],
        [12, 65],
        [13, 75],
        [14, 80],
        [15, 90],
        [16, 95],
      ],
      10000,
      3500,
      12,
      192
    ),
  },
  {
    id: 28000001,
    slug: 'archer_queen',
    name: 'Rainha Arqueira',
    category: 'heroes',
    maxCountByTh: countsByTh([[9, 1]]),
    levels: buildHeroLevels(
      'dark_elixir',
      [
        [9, 30],
        [10, 40],
        [11, 50],
        [12, 65],
        [13, 75],
        [14, 80],
        [15, 90],
        [16, 95],
      ],
      20000,
      3600,
      12,
      192
    ),
  },
  {
    id: 28000002,
    slug: 'grand_warden',
    name: 'Grande Guardião',
    category: 'heroes',
    maxCountByTh: countsByTh([[11, 1]]),
    levels: buildHeroLevels(
      'elixir',
      [
        [11, 20],
        [12, 40],
        [13, 50],
        [14, 55],
        [15, 65],
        [16, 70],
      ],
      1000000,
      240000,
      24,
      192
    ),
  },
  {
    id: 28000004,
    slug: 'royal_champion',
    name: 'Campeã Real',
    category: 'heroes',
    maxCountByTh: countsByTh([[13, 1]]),
    levels: buildHeroLevels(
      'dark_elixir',
      [
        [13, 25],
        [14, 30],
        [15, 40],
        [16, 45],
      ],
      80000,
      6000,
      36,
      192
    ),
  },

  // ============================ WALLS ============================
  {
    id: 1000010,
    slug: 'wall',
    name: 'Muros',
    category: 'walls',
    isGrouped: true,
    maxCountByTh: countsByTh([
      [1, 0],
      [2, 25],
      [3, 50],
      [4, 75],
      [5, 100],
      [6, 125],
      [7, 175],
      [8, 225],
      [9, 250],
      [10, 275],
      [11, 300],
      [14, 325],
    ]),
    levels: buildLevels('gold', [
      [1, 2, 50, 0],
      [2, 2, 1000, 0],
      [3, 3, 5000, 0],
      [4, 4, 10000, 0],
      [5, 5, 25000, 0],
      [6, 6, 50000, 0],
      [7, 7, 100000, 0],
      [8, 8, 200000, 0],
      [9, 9, 300000, 0],
      [10, 9, 500000, 0],
      [11, 10, 1000000, 0],
      [12, 11, 1500000, 0],
      [13, 12, 2500000, 0],
      [14, 13, 4000000, 0],
      [15, 14, 5500000, 0],
      [16, 15, 7000000, 0],
      [17, 16, 9000000, 0],
    ]),
  },
];

export const CATALOG_BY_ID: Record<number, EntityDefinition> = Object.fromEntries(
  CATALOG.map((entity) => [entity.id, entity])
);

/**
 * Returns the maximum level allowed for an entity at a given Town Hall level.
 */
export function getMaxLevelForTh(entity: EntityDefinition, th: number): number {
  let maxLvl = 0;
  for (const lvl of entity.levels) {
    if (lvl.minTh <= th && lvl.level > maxLvl) {
      maxLvl = lvl.level;
    }
  }
  return maxLvl;
}

/**
 * Returns the maximum number of instances allowed for an entity at a given Town Hall level.
 */
export function getMaxCountForTh(entity: EntityDefinition, th: number): number {
  const clampedTh = Math.max(MIN_TH, Math.min(MAX_TH, th));
  return entity.maxCountByTh[clampedTh] ?? 0;
}
