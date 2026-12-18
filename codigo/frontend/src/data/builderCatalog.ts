import { BuilderCategory, EntityDefinition } from '../types/game';
import { buildMilestoneLevels } from './catalogHelpers';

export const BUILDER_HALL_ID = 1000034;
export const MIN_BH = 1;
export const MAX_BH = 10;

export const BUILDER_CATEGORIES_ORDER: BuilderCategory[] = [
  'bb_defenses',
  'bb_resources',
  'bb_army',
  'bb_traps',
  'bb_heroes',
  'bb_laboratory',
  'bb_walls',
];

function countsByBh(milestones: Array<[number, number]>): Record<number, number> {
  const result: Record<number, number> = {};
  let current = 0;
  const map = new Map(milestones);
  for (let bh = MIN_BH; bh <= MAX_BH; bh++) {
    if (map.has(bh)) {
      current = map.get(bh)!;
    }
    result[bh] = current;
  }
  return result;
}

/**
 * Standard Builder Base scaling where a building unlocked at `unlockBh`
 * caps at `bh` (1 level per Builder Hall up to BH 10).
 */
function buildStandardBhLevels(
  resource: 'gold' | 'elixir',
  unlockBh: number,
  maxLvl: number,
  baseCost: number,
  maxCost: number,
  baseHours: number,
  maxHours: number
) {
  const milestones: Array<[number, number]> = [];
  for (let bh = unlockBh; bh <= MAX_BH; bh++) {
    const cap = Math.min(maxLvl, bh);
    milestones.push([bh, cap]);
  }
  if (milestones[milestones.length - 1][1] < maxLvl) {
    milestones[milestones.length - 1][1] = maxLvl;
  }
  return buildMilestoneLevels(
    resource,
    milestones,
    baseCost,
    maxCost,
    baseHours,
    maxHours,
    false
  );
}

/**
 * Star Laboratory troops all cap at BH * 2 (BH2=4, BH3=6 ... BH10=20).
 */
function buildStarLabTroopLevels(unlockBh: number) {
  const milestones: Array<[number, number]> = [];
  const startBh = Math.max(2, unlockBh);
  if (unlockBh === 1) {
    milestones.push([1, 2]);
  }
  for (let bh = startBh; bh <= MAX_BH; bh++) {
    milestones.push([bh, bh * 2]);
  }
  return buildMilestoneLevels(
    'elixir',
    milestones,
    50_000,
    5_200_000,
    4,
    144,
    true
  );
}

export const BUILDER_CATALOG: EntityDefinition[] = [
  // ======================== BB DEFENSES (14) ========================
  {
    id: 1000044,
    slug: 'cannon',
    name: 'Canhão',
    nameEn: 'Cannon',
    category: 'bb_defenses',
    maxCountByTh: countsByBh([[1, 1], [2, 2], [7, 3]]),
    levels: buildStandardBhLevels('gold', 1, 10, 4_000, 4_400_000, 1, 120),
  },
  {
    id: 1000048,
    slug: 'archer_tower',
    name: 'Torre Arqueira',
    nameEn: 'Archer Tower',
    category: 'bb_defenses',
    maxCountByTh: countsByBh([[2, 1], [3, 2], [6, 3]]),
    levels: buildStandardBhLevels('gold', 2, 10, 10_000, 4_500_000, 1, 120),
  },
  {
    id: 1000041,
    slug: 'double_cannon',
    name: 'Canhão Duplo',
    nameEn: 'Double Cannon',
    category: 'bb_defenses',
    maxCountByTh: countsByBh([[2, 1], [5, 2], [8, 3]]),
    levels: buildStandardBhLevels('gold', 2, 10, 12_000, 4_600_000, 1, 120),
  },
  {
    id: 1000043,
    slug: 'hidden_tesla',
    name: 'Tesla Oculta',
    nameEn: 'Hidden Tesla',
    category: 'bb_defenses',
    maxCountByTh: countsByBh([[3, 1], [4, 2], [7, 3]]),
    levels: buildStandardBhLevels('gold', 3, 10, 60_000, 4_600_000, 2, 120),
  },
  {
    id: 1000051,
    slug: 'firecrackers',
    name: 'Fogos de Artifício',
    nameEn: 'Firecrackers',
    category: 'bb_defenses',
    maxCountByTh: countsByBh([[3, 1], [4, 2], [5, 3], [7, 4], [8, 5]]),
    levels: buildStandardBhLevels('gold', 3, 10, 40_000, 4_200_000, 2, 120),
  },
  {
    id: 1000050,
    slug: 'crusher',
    name: 'Esmagador',
    nameEn: 'Crusher',
    category: 'bb_defenses',
    maxCountByTh: countsByBh([[3, 1], [6, 2]]),
    levels: buildStandardBhLevels('gold', 3, 10, 80_000, 4_800_000, 4, 132),
  },
  {
    id: 1000049,
    slug: 'guard_post',
    name: 'Posto de Guarda',
    nameEn: 'Guard Post',
    category: 'bb_defenses',
    maxCountByTh: countsByBh([[4, 1]]),
    levels: buildStandardBhLevels('gold', 4, 10, 150_000, 4_700_000, 6, 120),
  },
  {
    id: 1000052,
    slug: 'air_bombs',
    name: 'Bombas Aéreas',
    nameEn: 'Air Bombs',
    category: 'bb_defenses',
    maxCountByTh: countsByBh([[4, 1]]),
    levels: buildStandardBhLevels('gold', 4, 10, 180_000, 4_800_000, 6, 132),
  },
  {
    id: 1000045,
    slug: 'multi_mortar',
    name: 'Morteiro Múltiplo',
    nameEn: 'Multi Mortar',
    category: 'bb_defenses',
    maxCountByTh: countsByBh([[5, 1]]),
    levels: buildStandardBhLevels('gold', 5, 10, 400_000, 5_000_000, 12, 144),
  },
  {
    id: 1000053,
    slug: 'roaster',
    name: 'Calcinador',
    nameEn: 'Roaster',
    category: 'bb_defenses',
    maxCountByTh: countsByBh([[6, 1]]),
    levels: buildStandardBhLevels('gold', 6, 10, 800_000, 5_100_000, 24, 144),
  },
  {
    id: 1000054,
    slug: 'giant_cannon',
    name: 'Canhão Gigante',
    nameEn: 'Giant Cannon',
    category: 'bb_defenses',
    maxCountByTh: countsByBh([[7, 1]]),
    levels: buildStandardBhLevels('gold', 7, 10, 1_400_000, 5_200_000, 36, 144),
  },
  {
    id: 1000055,
    slug: 'mega_tesla',
    name: 'Mega Tesla',
    nameEn: 'Mega Tesla',
    category: 'bb_defenses',
    maxCountByTh: countsByBh([[8, 1]]),
    levels: buildStandardBhLevels('gold', 8, 10, 2_200_000, 5_400_000, 48, 156),
  },
  {
    id: 1000056,
    slug: 'lava_launcher',
    name: 'Lançador de Lava',
    nameEn: 'Lava Launcher',
    category: 'bb_defenses',
    maxCountByTh: countsByBh([[9, 1]]),
    levels: buildStandardBhLevels('gold', 9, 10, 3_000_000, 5_500_000, 60, 156),
  },
  {
    id: 1000079,
    slug: 'x_bow',
    name: 'X-Besta',
    nameEn: 'X-Bow',
    category: 'bb_defenses',
    maxCountByTh: countsByBh([[10, 1]]),
    levels: buildMilestoneLevels('gold', [[10, 5]], 3_200_000, 5_600_000, 72, 168),
  },

  // ======================== BB RESOURCES & SPECIAL (8) ========================
  {
    id: 1000036,
    slug: 'gold_mine',
    name: 'Mina de Ouro',
    nameEn: 'Gold Mine',
    category: 'bb_resources',
    maxCountByTh: countsByBh([[1, 1], [3, 2], [6, 3]]),
    levels: buildStandardBhLevels('elixir', 1, 10, 1_000, 2_600_000, 1, 96),
  },
  {
    id: 1000035,
    slug: 'elixir_collector',
    name: 'Coletor de Elixir',
    nameEn: 'Elixir Collector',
    category: 'bb_resources',
    maxCountByTh: countsByBh([[1, 1], [3, 2], [6, 3]]),
    levels: buildStandardBhLevels('gold', 1, 10, 1_000, 2_600_000, 1, 96),
  },
  {
    id: 1000038,
    slug: 'gold_storage',
    name: 'Depósito de Ouro',
    nameEn: 'Gold Storage',
    category: 'bb_resources',
    maxCountByTh: countsByBh([[1, 1], [3, 2]]),
    levels: buildStandardBhLevels('elixir', 1, 10, 2_000, 3_200_000, 1, 108),
  },
  {
    id: 1000037,
    slug: 'elixir_storage',
    name: 'Depósito de Elixir',
    nameEn: 'Elixir Storage',
    category: 'bb_resources',
    maxCountByTh: countsByBh([[1, 1], [3, 2]]),
    levels: buildStandardBhLevels('gold', 1, 10, 2_000, 3_200_000, 1, 108),
  },
  {
    id: 1000047,
    slug: 'gem_mine',
    name: 'Mina de Gemas',
    nameEn: 'Gem Mine',
    category: 'bb_resources',
    maxCountByTh: countsByBh([[3, 1]]),
    levels: buildStandardBhLevels('elixir', 3, 10, 60_000, 3_800_000, 6, 120),
  },
  {
    id: 1000039,
    slug: 'clock_tower',
    name: 'Torre do Relógio',
    nameEn: 'Clock Tower',
    category: 'bb_resources',
    maxCountByTh: countsByBh([[4, 1]]),
    levels: buildStandardBhLevels('gold', 4, 10, 120_000, 4_000_000, 8, 120),
  },
  {
    id: 1000064,
    slug: 'otto_outpost',
    name: 'Posto Avançado do O.T.T.O.',
    nameEn: "O.T.T.O.'s Outpost",
    category: 'bb_resources',
    maxCountByTh: countsByBh([[6, 1]]),
    levels: buildStandardBhLevels('gold', 6, 10, 700_000, 4_600_000, 24, 144),
  },
  {
    id: 1000080,
    slug: 'bob_control',
    name: 'Controle do B.O.B.',
    nameEn: 'B.O.B Control',
    category: 'bb_resources',
    maxCountByTh: countsByBh([[9, 1]]),
    levels: buildMilestoneLevels('gold', [[9, 5]], 100_000, 500_000, 0, 0, true),
  },

  // ======================== BB ARMY (5) ========================
  {
    id: 1000040,
    slug: 'builder_barracks',
    name: 'Quartel do Construtor',
    nameEn: 'Builder Barracks',
    category: 'bb_army',
    maxCountByTh: countsByBh([[1, 1]]),
    levels: buildMilestoneLevels(
      'elixir',
      [[1, 2], [2, 3], [3, 4], [4, 6], [5, 7], [6, 8], [7, 9], [8, 10], [9, 11], [10, 12]],
      2_000,
      4_800_000,
      1,
      144
    ),
  },
  {
    id: 1000046,
    slug: 'star_laboratory',
    name: 'Laboratório Estelar',
    nameEn: 'Star Laboratory',
    category: 'bb_army',
    maxCountByTh: countsByBh([[2, 1]]),
    levels: buildStandardBhLevels('elixir', 2, 10, 15_000, 4_500_000, 2, 132),
  },
  {
    id: 1000042,
    slug: 'army_camp',
    name: 'Acampamento do Exército',
    nameEn: 'Army Camp',
    category: 'bb_army',
    maxCountByTh: countsByBh([[1, 1], [2, 2], [3, 3], [4, 4], [7, 5], [8, 6]]),
    levels: buildMilestoneLevels('elixir', [[1, 1]], 100_000, 1_500_000, 1, 12),
  },
  {
    id: 1000081,
    slug: 'reinforcement_camp',
    name: 'Acampamento de Reforço',
    nameEn: 'Reinforcement Camp',
    category: 'bb_army',
    maxCountByTh: countsByBh([[6, 1], [9, 2]]),
    levels: buildMilestoneLevels('elixir', [[6, 1]], 1_000_000, 2_500_000, 12, 24),
  },
  {
    id: 1000078,
    slug: 'healing_hut',
    name: 'Cabana de Cura',
    nameEn: 'Healing Hut',
    category: 'bb_army',
    maxCountByTh: countsByBh([[6, 1]]),
    levels: buildMilestoneLevels(
      'elixir',
      [[6, 2], [7, 3], [8, 4], [9, 5], [10, 6]],
      900_000,
      4_500_000,
      24,
      132
    ),
  },

  // ======================== BB TRAPS (4) ========================
  {
    id: 12000010,
    slug: 'push_trap',
    name: 'Armadilha de Impulso',
    nameEn: 'Push Trap',
    category: 'bb_traps',
    maxCountByTh: countsByBh([[2, 1], [4, 2], [6, 3], [8, 4], [9, 5]]),
    levels: buildStandardBhLevels('gold', 2, 10, 5_000, 2_000_000, 1, 60),
  },
  {
    id: 12000011,
    slug: 'spring_trap',
    name: 'Armadilha de Mola',
    nameEn: 'Spring Trap',
    category: 'bb_traps',
    maxCountByTh: countsByBh([[3, 2], [5, 4], [7, 5], [9, 6]]),
    levels: buildMilestoneLevels(
      'gold',
      [[3, 1], [5, 2], [7, 3], [8, 4], [10, 5]],
      20_000,
      2_200_000,
      1,
      60
    ),
  },
  {
    id: 12000012,
    slug: 'mine',
    name: 'Mina',
    nameEn: 'Mine',
    category: 'bb_traps',
    maxCountByTh: countsByBh([[3, 2], [4, 3], [5, 4], [6, 5], [9, 6]]),
    levels: buildStandardBhLevels('gold', 3, 10, 15_000, 2_100_000, 1, 60),
  },
  {
    id: 12000013,
    slug: 'mega_mine',
    name: 'Mega Mina',
    nameEn: 'Mega Mine',
    category: 'bb_traps',
    maxCountByTh: countsByBh([[4, 1], [5, 2], [7, 3], [8, 4]]),
    levels: buildStandardBhLevels('gold', 4, 10, 40_000, 2_500_000, 2, 72),
  },

  // ======================== BB HEROES (2) ========================
  {
    id: 28000003,
    slug: 'battle_machine',
    name: 'Máquina de Batalha',
    nameEn: 'Battle Machine',
    category: 'bb_heroes',
    maxCountByTh: countsByBh([[5, 1]]),
    levels: buildMilestoneLevels(
      'elixir',
      [[5, 5], [6, 10], [7, 20], [8, 25], [9, 30], [10, 35]],
      600_000,
      5_400_000,
      12,
      144,
      true
    ),
  },
  {
    id: 28000005,
    slug: 'battle_copter',
    name: 'Helicóptero de Batalha',
    nameEn: 'Battle Copter',
    category: 'bb_heroes',
    maxCountByTh: countsByBh([[8, 1]]),
    levels: buildMilestoneLevels(
      'elixir',
      [[8, 25], [9, 30], [10, 35]],
      2_200_000,
      5_500_000,
      48,
      144,
      true
    ),
  },

  // ======================== STAR LABORATORY TROOPS (12) ========================
  {
    id: 4000031,
    slug: 'raged_barbarian',
    name: 'Bárbaro Enfurecido',
    nameEn: 'Raged Barbarian',
    category: 'bb_laboratory',
    subGroup: 'bb_troop',
    maxCountByTh: countsByBh([[1, 1]]),
    levels: buildStarLabTroopLevels(1),
  },
  {
    id: 4000032,
    slug: 'sneaky_archer',
    name: 'Arqueira Sorrateira',
    nameEn: 'Sneaky Archer',
    category: 'bb_laboratory',
    subGroup: 'bb_troop',
    maxCountByTh: countsByBh([[1, 1]]),
    levels: buildStarLabTroopLevels(1),
  },
  {
    id: 4000033,
    slug: 'boxer_giant',
    name: 'Gigante Boxeador',
    nameEn: 'Boxer Giant',
    category: 'bb_laboratory',
    subGroup: 'bb_troop',
    maxCountByTh: countsByBh([[2, 1]]),
    levels: buildStarLabTroopLevels(2),
  },
  {
    id: 4000034,
    slug: 'beta_minion',
    name: 'Servo Beta',
    nameEn: 'Beta Minion',
    category: 'bb_laboratory',
    subGroup: 'bb_troop',
    maxCountByTh: countsByBh([[3, 1]]),
    levels: buildStarLabTroopLevels(3),
  },
  {
    id: 4000035,
    slug: 'bomber',
    name: 'Bombardeiro',
    nameEn: 'Bomber',
    category: 'bb_laboratory',
    subGroup: 'bb_troop',
    maxCountByTh: countsByBh([[4, 1]]),
    levels: buildStarLabTroopLevels(4),
  },
  {
    id: 4000036,
    slug: 'baby_dragon',
    name: 'Bebê Dragão',
    nameEn: 'Baby Dragon',
    category: 'bb_laboratory',
    subGroup: 'bb_troop',
    maxCountByTh: countsByBh([[4, 1]]),
    levels: buildStarLabTroopLevels(4),
  },
  {
    id: 4000037,
    slug: 'cannon_cart',
    name: 'Carrinho de Canhão',
    nameEn: 'Cannon Cart',
    category: 'bb_laboratory',
    subGroup: 'bb_troop',
    maxCountByTh: countsByBh([[5, 1]]),
    levels: buildStarLabTroopLevels(5),
  },
  {
    id: 4000038,
    slug: 'night_witch',
    name: 'Bruxa Sombria',
    nameEn: 'Night Witch',
    category: 'bb_laboratory',
    subGroup: 'bb_troop',
    maxCountByTh: countsByBh([[6, 1]]),
    levels: buildStarLabTroopLevels(6),
  },
  {
    id: 4000039,
    slug: 'drop_ship',
    name: 'Balão de Ossos',
    nameEn: 'Drop Ship',
    category: 'bb_laboratory',
    subGroup: 'bb_troop',
    maxCountByTh: countsByBh([[7, 1]]),
    levels: buildStarLabTroopLevels(7),
  },
  {
    id: 4000040,
    slug: 'power_pekka',
    name: 'P.E.K.K.A Poderosa',
    nameEn: 'Power P.E.K.K.A',
    category: 'bb_laboratory',
    subGroup: 'bb_troop',
    maxCountByTh: countsByBh([[8, 1]]),
    levels: buildStarLabTroopLevels(8),
  },
  {
    id: 4000041,
    slug: 'hog_glider',
    name: 'Corredor Planador',
    nameEn: 'Hog Glider',
    category: 'bb_laboratory',
    subGroup: 'bb_troop',
    maxCountByTh: countsByBh([[9, 1]]),
    levels: buildStarLabTroopLevels(9),
  },
  {
    id: 4000042,
    slug: 'electrofire_wizard',
    name: 'Mago Eletroíneo',
    nameEn: 'Electrofire Wizard',
    category: 'bb_laboratory',
    subGroup: 'bb_troop',
    maxCountByTh: countsByBh([[10, 1]]),
    levels: buildStarLabTroopLevels(10),
  },

  // ======================== BB WALLS (up to 180 / Lv. 10) ========================
  {
    id: 1000033,
    slug: 'wall',
    name: 'Muros',
    nameEn: 'Walls',
    category: 'bb_walls',
    isGrouped: true,
    maxCountByTh: countsByBh([
      [1, 0],
      [2, 20],
      [3, 50],
      [4, 75],
      [5, 100],
      [6, 120],
      [7, 140],
      [8, 160],
      [9, 180],
    ]),
    levels: buildMilestoneLevels(
      'gold',
      [[2, 2], [3, 3], [4, 4], [5, 5], [6, 6], [7, 7], [8, 8], [9, 9], [10, 10]],
      2_000,
      1_200_000,
      0,
      0
    ).map((l) => ({ ...l, buildTimeSeconds: 0 })),
  },
];

export const BUILDER_CATALOG_BY_ID: Record<number, EntityDefinition> =
  Object.fromEntries(BUILDER_CATALOG.map((e) => [e.id, e]));

export function getMaxCountForBh(entity: EntityDefinition, bh: number): number {
  const clamped = Math.max(MIN_BH, Math.min(MAX_BH, bh));
  return entity.maxCountByTh[clamped] ?? 0;
}
