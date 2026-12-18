import { EntityDefinition } from '../types/game';
import { buildMilestoneLevels, countsByTh } from './catalogHelpers';

/**
 * Laboratory entities (19 Elixir Troops, 13 Dark Elixir Troops, 11 Elixir Spells,
 * 7 Dark Spells, 9 Siege Machines) + 12 Hero Pets up to TH 19.
 * Uses official CoC export JSON IDs (units: 4000000+, spells: 26000000+, pets: 73000000+).
 */
export const LABORATORY_AND_PETS_CATALOG: EntityDefinition[] = [
  // ======================== ELIXIR TROOPS (19) ========================
  {
    id: 4000000,
    slug: 'barbarian',
    name: 'Bárbaro',
    nameEn: 'Barbarian',
    category: 'laboratory',
    subGroup: 'elixir_troop',
    maxCountByTh: countsByTh([[1, 1]]),
    levels: buildMilestoneLevels(
      'elixir',
      [[1, 1], [3, 2], [5, 3], [7, 4], [8, 5], [9, 6], [10, 7], [11, 7], [12, 8], [13, 9], [14, 10], [15, 11], [17, 12], [18, 13], [19, 14]],
      50_000, 18_500_000, 4, 240, true
    ),
  },
  {
    id: 4000001,
    slug: 'archer',
    name: 'Arqueira',
    nameEn: 'Archer',
    category: 'laboratory',
    subGroup: 'elixir_troop',
    maxCountByTh: countsByTh([[1, 1]]),
    levels: buildMilestoneLevels(
      'elixir',
      [[1, 1], [3, 2], [5, 3], [7, 4], [8, 5], [9, 6], [10, 7], [12, 8], [13, 9], [14, 10], [15, 11], [16, 12], [17, 13], [18, 14], [19, 15]],
      50_000, 19_000_000, 4, 240, true
    ),
  },
  {
    id: 4000003,
    slug: 'giant',
    name: 'Gigante',
    nameEn: 'Giant',
    category: 'laboratory',
    subGroup: 'elixir_troop',
    maxCountByTh: countsByTh([[1, 1]]),
    levels: buildMilestoneLevels(
      'elixir',
      [[1, 1], [4, 2], [6, 3], [7, 4], [8, 5], [9, 6], [10, 7], [11, 8], [12, 9], [13, 10], [15, 11], [16, 12], [17, 13], [18, 14], [19, 15]],
      60_000, 19_000_000, 6, 240, true
    ),
  },
  {
    id: 4000002,
    slug: 'goblin',
    name: 'Goblin',
    nameEn: 'Goblin',
    category: 'laboratory',
    subGroup: 'elixir_troop',
    maxCountByTh: countsByTh([[2, 1]]),
    levels: buildMilestoneLevels(
      'elixir',
      [[2, 1], [3, 2], [5, 3], [7, 4], [8, 5], [10, 6], [11, 7], [13, 8], [15, 9], [18, 10], [19, 11]],
      50_000, 16_000_000, 4, 216, true
    ),
  },
  {
    id: 4000004,
    slug: 'wall_breaker',
    name: 'Destruidor de Muros',
    nameEn: 'Wall Breaker',
    category: 'laboratory',
    subGroup: 'elixir_troop',
    maxCountByTh: countsByTh([[3, 1]]),
    levels: buildMilestoneLevels(
      'elixir',
      [[3, 1], [4, 2], [6, 3], [7, 4], [8, 5], [10, 6], [11, 7], [12, 8], [13, 9], [14, 10], [15, 11], [16, 12], [17, 13], [18, 14], [19, 15]],
      80_000, 19_000_000, 6, 240, true
    ),
  },
  {
    id: 4000005,
    slug: 'balloon',
    name: 'Balão',
    nameEn: 'Balloon',
    category: 'laboratory',
    subGroup: 'elixir_troop',
    maxCountByTh: countsByTh([[4, 1]]),
    levels: buildMilestoneLevels(
      'elixir',
      [[4, 1], [5, 2], [6, 3], [7, 4], [8, 5], [9, 6], [11, 7], [12, 8], [13, 9], [14, 10], [16, 11], [17, 12], [18, 13], [19, 14]],
      100_000, 19_500_000, 8, 252, true
    ),
  },
  {
    id: 4000006,
    slug: 'wizard',
    name: 'Mago',
    nameEn: 'Wizard',
    category: 'laboratory',
    subGroup: 'elixir_troop',
    maxCountByTh: countsByTh([[5, 1]]),
    levels: buildMilestoneLevels(
      'elixir',
      [[5, 2], [6, 3], [7, 4], [8, 5], [9, 6], [10, 7], [11, 8], [12, 9], [13, 10], [15, 11], [16, 12], [17, 13], [18, 14], [19, 15]],
      120_000, 19_500_000, 8, 252, true
    ),
  },
  {
    id: 4000007,
    slug: 'healer',
    name: 'Curadora',
    nameEn: 'Healer',
    category: 'laboratory',
    subGroup: 'elixir_troop',
    maxCountByTh: countsByTh([[6, 1]]),
    levels: buildMilestoneLevels(
      'elixir',
      [[6, 1], [7, 2], [8, 3], [9, 4], [11, 5], [13, 6], [14, 7], [15, 8], [16, 9], [17, 10], [18, 11], [19, 12]],
      300_000, 19_000_000, 12, 240, true
    ),
  },
  {
    id: 4000008,
    slug: 'dragon',
    name: 'Dragão',
    nameEn: 'Dragon',
    category: 'laboratory',
    subGroup: 'elixir_troop',
    maxCountByTh: countsByTh([[7, 1]]),
    levels: buildMilestoneLevels(
      'elixir',
      [[7, 2], [8, 3], [9, 4], [10, 5], [11, 6], [12, 7], [13, 8], [14, 9], [15, 10], [16, 11], [17, 12], [18, 13], [19, 14]],
      600_000, 20_500_000, 18, 264, true
    ),
  },
  {
    id: 4000009,
    slug: 'pekka',
    name: 'P.E.K.K.A',
    nameEn: 'P.E.K.K.A',
    category: 'laboratory',
    subGroup: 'elixir_troop',
    maxCountByTh: countsByTh([[8, 1]]),
    levels: buildMilestoneLevels(
      'elixir',
      [[8, 3], [9, 4], [10, 6], [11, 7], [12, 8], [13, 9], [15, 10], [16, 11], [17, 12], [18, 13], [19, 14]],
      900_000, 20_500_000, 24, 264, true
    ),
  },
  {
    id: 4000023,
    slug: 'baby_dragon',
    name: 'Bebê Dragão',
    nameEn: 'Baby Dragon',
    category: 'laboratory',
    subGroup: 'elixir_troop',
    maxCountByTh: countsByTh([[9, 1]]),
    levels: buildMilestoneLevels(
      'elixir',
      [[9, 2], [10, 4], [11, 5], [12, 6], [13, 7], [14, 8], [15, 9], [16, 10], [17, 11], [18, 12], [19, 13]],
      1_200_000, 19_500_000, 24, 252, true
    ),
  },
  {
    id: 4000024,
    slug: 'miner',
    name: 'Mineiro',
    nameEn: 'Miner',
    category: 'laboratory',
    subGroup: 'elixir_troop',
    maxCountByTh: countsByTh([[10, 1]]),
    levels: buildMilestoneLevels(
      'elixir',
      [[10, 3], [11, 5], [12, 6], [13, 7], [14, 8], [15, 9], [16, 10], [17, 11], [18, 12], [19, 13]],
      2_000_000, 19_500_000, 36, 252, true
    ),
  },
  {
    id: 4000059,
    slug: 'electro_dragon',
    name: 'Dragão Elétrico',
    nameEn: 'Electro Dragon',
    category: 'laboratory',
    subGroup: 'elixir_troop',
    maxCountByTh: countsByTh([[11, 1]]),
    levels: buildMilestoneLevels(
      'elixir',
      [[11, 2], [12, 3], [13, 4], [14, 5], [15, 6], [16, 7], [17, 8], [18, 9], [19, 10]],
      4_500_000, 21_000_000, 72, 276, true
    ),
  },
  {
    id: 4000053,
    slug: 'yeti',
    name: 'Yeti',
    nameEn: 'Yeti',
    category: 'laboratory',
    subGroup: 'elixir_troop',
    maxCountByTh: countsByTh([[12, 1]]),
    levels: buildMilestoneLevels(
      'elixir',
      [[12, 2], [13, 3], [14, 4], [15, 5], [16, 6], [17, 7], [18, 8], [19, 9]],
      6_000_000, 21_000_000, 84, 276, true
    ),
  },
  {
    id: 4000065,
    slug: 'dragon_rider',
    name: 'Cavaleiro Dragão',
    nameEn: 'Dragon Rider',
    category: 'laboratory',
    subGroup: 'elixir_troop',
    maxCountByTh: countsByTh([[13, 1]]),
    levels: buildMilestoneLevels(
      'elixir',
      [[13, 2], [14, 3], [16, 4], [17, 5], [18, 6], [19, 7]],
      8_500_000, 21_500_000, 120, 288, true
    ),
  },
  {
    id: 4000095,
    slug: 'electro_titan',
    name: 'Titã Elétrica',
    nameEn: 'Electro Titan',
    category: 'laboratory',
    subGroup: 'elixir_troop',
    maxCountByTh: countsByTh([[14, 1]]),
    levels: buildMilestoneLevels(
      'elixir',
      [[14, 2], [15, 3], [17, 4], [18, 5], [19, 6]],
      10_000_000, 22_000_000, 144, 288, true
    ),
  },
  {
    id: 4000110,
    slug: 'root_rider',
    name: 'Cavaleira de Raiz',
    nameEn: 'Root Rider',
    category: 'laboratory',
    subGroup: 'elixir_troop',
    maxCountByTh: countsByTh([[15, 1]]),
    levels: buildMilestoneLevels(
      'elixir',
      [[15, 2], [17, 3], [18, 4], [19, 5]],
      12_500_000, 22_500_000, 168, 300, true
    ),
  },
  {
    id: 4000132,
    slug: 'thrower',
    name: 'Arremessador',
    nameEn: 'Thrower',
    category: 'laboratory',
    subGroup: 'elixir_troop',
    maxCountByTh: countsByTh([[16, 1]]),
    levels: buildMilestoneLevels(
      'elixir',
      [[16, 2], [17, 3], [18, 4], [19, 5]],
      14_500_000, 23_000_000, 180, 300, true
    ),
  },
  {
    id: 4000150,
    slug: 'meteor_golem',
    name: 'Golem Meteoro',
    nameEn: 'Meteor Golem',
    category: 'laboratory',
    subGroup: 'elixir_troop',
    maxCountByTh: countsByTh([[17, 1]]),
    levels: buildMilestoneLevels(
      'elixir',
      [[17, 2], [18, 3], [19, 4]],
      17_000_000, 24_000_000, 216, 312, true
    ),
  },

  // ======================== DARK ELIXIR TROOPS (13) ========================
  {
    id: 4000010,
    slug: 'minion',
    name: 'Servo',
    nameEn: 'Minion',
    category: 'laboratory',
    subGroup: 'dark_troop',
    maxCountByTh: countsByTh([[7, 1]]),
    levels: buildMilestoneLevels(
      'dark_elixir',
      [[7, 2], [8, 4], [9, 5], [10, 6], [11, 7], [12, 8], [13, 9], [14, 10], [15, 11], [16, 12], [17, 13], [18, 14], [19, 15]],
      6_000, 310_000, 12, 252, true
    ),
  },
  {
    id: 4000011,
    slug: 'hog_rider',
    name: 'Corredor',
    nameEn: 'Hog Rider',
    category: 'laboratory',
    subGroup: 'dark_troop',
    maxCountByTh: countsByTh([[7, 1]]),
    levels: buildMilestoneLevels(
      'dark_elixir',
      [[7, 2], [8, 4], [9, 5], [10, 6], [11, 7], [12, 9], [13, 10], [14, 11], [15, 12], [16, 13], [17, 14], [18, 15], [19, 16]],
      8_000, 325_000, 16, 264, true
    ),
  },
  {
    id: 4000012,
    slug: 'valkyrie',
    name: 'Valquíria',
    nameEn: 'Valkyrie',
    category: 'laboratory',
    subGroup: 'dark_troop',
    maxCountByTh: countsByTh([[8, 1]]),
    levels: buildMilestoneLevels(
      'dark_elixir',
      [[8, 2], [9, 4], [10, 5], [11, 6], [12, 7], [13, 8], [14, 9], [15, 10], [16, 11], [17, 12], [19, 13]],
      14_000, 315_000, 24, 252, true
    ),
  },
  {
    id: 4000013,
    slug: 'golem',
    name: 'Golem',
    nameEn: 'Golem',
    category: 'laboratory',
    subGroup: 'dark_troop',
    maxCountByTh: countsByTh([[8, 1]]),
    levels: buildMilestoneLevels(
      'dark_elixir',
      [[8, 2], [9, 4], [10, 5], [11, 7], [12, 9], [13, 10], [14, 11], [15, 12], [16, 13], [17, 14], [18, 15], [19, 16]],
      20_000, 330_000, 24, 264, true
    ),
  },
  {
    id: 4000015,
    slug: 'witch',
    name: 'Bruxa',
    nameEn: 'Witch',
    category: 'laboratory',
    subGroup: 'dark_troop',
    maxCountByTh: countsByTh([[9, 1]]),
    levels: buildMilestoneLevels(
      'dark_elixir',
      [[9, 2], [10, 3], [11, 4], [12, 5], [15, 6], [17, 7], [18, 8], [19, 9]],
      35_000, 320_000, 48, 264, true
    ),
  },
  {
    id: 4000017,
    slug: 'lava_hound',
    name: 'Lava Hound',
    nameEn: 'Lava Hound',
    category: 'laboratory',
    subGroup: 'dark_troop',
    maxCountByTh: countsByTh([[9, 1]]),
    levels: buildMilestoneLevels(
      'dark_elixir',
      [[9, 2], [10, 3], [11, 4], [12, 5], [13, 6], [17, 7], [18, 8], [19, 9]],
      40_000, 325_000, 48, 264, true
    ),
  },
  {
    id: 4000022,
    slug: 'bowler',
    name: 'Lançador',
    nameEn: 'Bowler',
    category: 'laboratory',
    subGroup: 'dark_troop',
    maxCountByTh: countsByTh([[10, 1]]),
    levels: buildMilestoneLevels(
      'dark_elixir',
      [[10, 2], [11, 3], [12, 4], [13, 5], [14, 6], [15, 7], [16, 8], [17, 9], [18, 10], [19, 11]],
      55_000, 325_000, 60, 264, true
    ),
  },
  {
    id: 4000058,
    slug: 'ice_golem',
    name: 'Golem de Gelo',
    nameEn: 'Ice Golem',
    category: 'laboratory',
    subGroup: 'dark_troop',
    maxCountByTh: countsByTh([[11, 1]]),
    levels: buildMilestoneLevels(
      'dark_elixir',
      [[11, 3], [12, 4], [13, 5], [14, 6], [15, 7], [16, 8], [17, 9]],
      60_000, 300_000, 60, 240, true
    ),
  },
  {
    id: 4000082,
    slug: 'headhunter',
    name: 'Caçadora de Heróis',
    nameEn: 'Headhunter',
    category: 'laboratory',
    subGroup: 'dark_troop',
    maxCountByTh: countsByTh([[12, 1]]),
    levels: buildMilestoneLevels(
      'dark_elixir',
      [[12, 2], [13, 3], [18, 4], [19, 5]],
      100_000, 310_000, 96, 252, true
    ),
  },
  {
    id: 4000097,
    slug: 'apprentice_warden',
    name: 'Aprendiz de Guardião',
    nameEn: 'Apprentice Warden',
    category: 'laboratory',
    subGroup: 'dark_troop',
    maxCountByTh: countsByTh([[13, 1]]),
    levels: buildMilestoneLevels(
      'dark_elixir',
      [[13, 2], [14, 3], [15, 4]],
      130_000, 280_000, 120, 240, true
    ),
  },
  {
    id: 4000123,
    slug: 'druid',
    name: 'Druida',
    nameEn: 'Druid',
    category: 'laboratory',
    subGroup: 'dark_troop',
    maxCountByTh: countsByTh([[14, 1]]),
    levels: buildMilestoneLevels(
      'dark_elixir',
      [[14, 2], [15, 4], [17, 5], [18, 6], [19, 7]],
      160_000, 330_000, 144, 276, true
    ),
  },
  {
    id: 4000140,
    slug: 'furnace',
    name: 'Fornalha',
    nameEn: 'Furnace',
    category: 'laboratory',
    subGroup: 'dark_troop',
    maxCountByTh: countsByTh([[15, 1]]),
    levels: buildMilestoneLevels(
      'dark_elixir',
      [[15, 2], [17, 3], [19, 4]],
      200_000, 340_000, 180, 288, true
    ),
  },
  {
    id: 4000148,
    slug: 'ruin_witch',
    name: 'Bruxa das Ruínas',
    nameEn: 'Ruin Witch',
    category: 'laboratory',
    subGroup: 'dark_troop',
    maxCountByTh: countsByTh([[16, 1]]),
    levels: buildMilestoneLevels(
      'dark_elixir',
      [[16, 2], [17, 3], [18, 4], [19, 5]],
      220_000, 350_000, 192, 300, true
    ),
  },

  // ======================== ELIXIR SPELLS (11) ========================
  {
    id: 26000000,
    slug: 'lightning_spell',
    name: 'Feitiço de Relâmpago',
    nameEn: 'Lightning Spell',
    category: 'laboratory',
    subGroup: 'elixir_spell',
    maxCountByTh: countsByTh([[5, 1]]),
    levels: buildMilestoneLevels(
      'elixir',
      [[5, 4], [8, 5], [9, 6], [10, 7], [11, 8], [12, 9], [15, 10], [16, 11], [17, 12], [18, 13], [19, 14]],
      100_000, 19_500_000, 8, 252, true
    ),
  },
  {
    id: 26000001,
    slug: 'healing_spell',
    name: 'Feitiço de Cura',
    nameEn: 'Healing Spell',
    category: 'laboratory',
    subGroup: 'elixir_spell',
    maxCountByTh: countsByTh([[6, 1]]),
    levels: buildMilestoneLevels(
      'elixir',
      [[6, 3], [7, 4], [8, 5], [9, 6], [10, 7], [13, 8], [15, 9], [16, 10], [17, 11], [18, 12], [19, 13]],
      200_000, 19_000_000, 12, 240, true
    ),
  },
  {
    id: 26000002,
    slug: 'rage_spell',
    name: 'Feitiço de Fúria',
    nameEn: 'Rage Spell',
    category: 'laboratory',
    subGroup: 'elixir_spell',
    maxCountByTh: countsByTh([[7, 1]]),
    levels: buildMilestoneLevels(
      'elixir',
      [[7, 4], [8, 5], [12, 6], [18, 7]],
      350_000, 18_000_000, 16, 240, true
    ),
  },
  {
    id: 26000003,
    slug: 'jump_spell',
    name: 'Feitiço de Salto',
    nameEn: 'Jump Spell',
    category: 'laboratory',
    subGroup: 'elixir_spell',
    maxCountByTh: countsByTh([[9, 1]]),
    levels: buildMilestoneLevels(
      'elixir',
      [[9, 2], [10, 3], [13, 4], [15, 5]],
      1_500_000, 14_000_000, 36, 192, true
    ),
  },
  {
    id: 26000005,
    slug: 'freeze_spell',
    name: 'Feitiço de Gelo',
    nameEn: 'Freeze Spell',
    category: 'laboratory',
    subGroup: 'elixir_spell',
    maxCountByTh: countsByTh([[9, 1]]),
    levels: buildMilestoneLevels(
      'elixir',
      [[9, 2], [10, 5], [11, 6], [12, 7], [18, 8]],
      1_000_000, 18_500_000, 24, 240, true
    ),
  },
  {
    id: 26000016,
    slug: 'clone_spell',
    name: 'Feitiço de Clone',
    nameEn: 'Clone Spell',
    category: 'laboratory',
    subGroup: 'elixir_spell',
    maxCountByTh: countsByTh([[10, 1]]),
    levels: buildMilestoneLevels(
      'elixir',
      [[10, 3], [11, 4], [12, 5], [13, 6], [14, 7], [15, 8], [18, 9]],
      2_500_000, 19_000_000, 48, 252, true
    ),
  },
  {
    id: 26000035,
    slug: 'invisibility_spell',
    name: 'Feitiço de Invisibilidade',
    nameEn: 'Invisibility Spell',
    category: 'laboratory',
    subGroup: 'elixir_spell',
    maxCountByTh: countsByTh([[11, 1]]),
    levels: buildMilestoneLevels(
      'elixir',
      [[11, 2], [12, 3], [13, 4]],
      4_000_000, 12_000_000, 60, 168, true
    ),
  },
  {
    id: 26000053,
    slug: 'recall_spell',
    name: 'Feitiço de Retorno',
    nameEn: 'Recall Spell',
    category: 'laboratory',
    subGroup: 'elixir_spell',
    maxCountByTh: countsByTh([[13, 1]]),
    levels: buildMilestoneLevels(
      'elixir',
      [[13, 2], [14, 3], [15, 4], [16, 5], [17, 6], [18, 7]],
      7_500_000, 19_500_000, 96, 252, true
    ),
  },
  {
    id: 26000098,
    slug: 'revive_spell',
    name: 'Feitiço de Ressurreição',
    nameEn: 'Revive Spell',
    category: 'laboratory',
    subGroup: 'elixir_spell',
    maxCountByTh: countsByTh([[15, 1]]),
    levels: buildMilestoneLevels(
      'elixir',
      [[15, 2], [16, 3], [17, 4], [18, 5]],
      12_000_000, 21_000_000, 144, 264, true
    ),
  },
  {
    id: 26000105,
    slug: 'totem_spell',
    name: 'Feitiço de Totem',
    nameEn: 'Totem Spell',
    category: 'laboratory',
    subGroup: 'elixir_spell',
    maxCountByTh: countsByTh([[16, 1]]),
    levels: buildMilestoneLevels(
      'elixir',
      [[16, 2], [17, 4], [18, 5]],
      14_000_000, 21_500_000, 168, 276, true
    ),
  },
  {
    id: 26000112,
    slug: 'heroic_spell',
    name: 'Feitiço Heroico',
    nameEn: 'Heroic Spell',
    category: 'laboratory',
    subGroup: 'elixir_spell',
    maxCountByTh: countsByTh([[17, 1]]),
    levels: buildMilestoneLevels(
      'elixir',
      [[17, 2], [18, 4], [19, 5]],
      16_500_000, 23_000_000, 192, 288, true
    ),
  },

  // ======================== DARK SPELLS (7) ========================
  {
    id: 26000009,
    slug: 'poison_spell',
    name: 'Feitiço de Veneno',
    nameEn: 'Poison Spell',
    category: 'laboratory',
    subGroup: 'dark_spell',
    maxCountByTh: countsByTh([[8, 1]]),
    levels: buildMilestoneLevels(
      'dark_elixir',
      [[8, 2], [9, 3], [10, 4], [11, 5], [12, 6], [13, 7], [14, 8], [15, 9], [16, 10], [17, 11], [18, 13]],
      15_000, 310_000, 24, 252, true
    ),
  },
  {
    id: 26000010,
    slug: 'earthquake_spell',
    name: 'Feitiço de Terremoto',
    nameEn: 'Earthquake Spell',
    category: 'laboratory',
    subGroup: 'dark_spell',
    maxCountByTh: countsByTh([[8, 1]]),
    levels: buildMilestoneLevels(
      'dark_elixir',
      [[8, 2], [9, 3], [10, 4], [11, 5], [16, 6], [17, 7], [18, 8]],
      18_000, 290_000, 24, 240, true
    ),
  },
  {
    id: 26000011,
    slug: 'haste_spell',
    name: 'Feitiço de Precipitação',
    nameEn: 'Haste Spell',
    category: 'laboratory',
    subGroup: 'dark_spell',
    maxCountByTh: countsByTh([[9, 1]]),
    levels: buildMilestoneLevels(
      'dark_elixir',
      [[9, 2], [10, 4], [12, 5], [16, 6], [17, 7], [18, 8]],
      25_000, 290_000, 36, 240, true
    ),
  },
  {
    id: 26000017,
    slug: 'skeleton_spell',
    name: 'Feitiço de Esqueleto',
    nameEn: 'Skeleton Spell',
    category: 'laboratory',
    subGroup: 'dark_spell',
    maxCountByTh: countsByTh([[9, 1]]),
    levels: buildMilestoneLevels(
      'dark_elixir',
      [[9, 1], [10, 3], [11, 4], [12, 6], [13, 7], [14, 8]],
      35_000, 270_000, 48, 216, true
    ),
  },
  {
    id: 26000028,
    slug: 'bat_spell',
    name: 'Feitiço de Morcego',
    nameEn: 'Bat Spell',
    category: 'laboratory',
    subGroup: 'dark_spell',
    maxCountByTh: countsByTh([[10, 1]]),
    levels: buildMilestoneLevels(
      'dark_elixir',
      [[10, 3], [11, 4], [12, 5], [15, 6], [17, 7], [18, 8], [19, 9]],
      50_000, 315_000, 60, 252, true
    ),
  },
  {
    id: 26000070,
    slug: 'overgrowth_spell',
    name: 'Feitiço de Crescimento Excessivo',
    nameEn: 'Overgrowth Spell',
    category: 'laboratory',
    subGroup: 'dark_spell',
    maxCountByTh: countsByTh([[12, 1]]),
    levels: buildMilestoneLevels(
      'dark_elixir',
      [[12, 2], [14, 3], [15, 4], [18, 5]],
      110_000, 300_000, 96, 252, true
    ),
  },
  {
    id: 26000090,
    slug: 'ice_block_spell',
    name: 'Feitiço de Bloco de Gelo',
    nameEn: 'Ice Block Spell',
    category: 'laboratory',
    subGroup: 'dark_spell',
    maxCountByTh: countsByTh([[14, 1]]),
    levels: buildMilestoneLevels(
      'dark_elixir',
      [[14, 2], [15, 3], [16, 4], [17, 5], [18, 6]],
      150_000, 320_000, 132, 264, true
    ),
  },

  // ======================== SIEGE MACHINES (9) ========================
  {
    id: 4000051,
    slug: 'wall_wrecker',
    name: 'Destruidor de Muros (Cerco)',
    nameEn: 'Wall Wrecker',
    category: 'laboratory',
    subGroup: 'siege',
    maxCountByTh: countsByTh([[12, 1]]),
    levels: buildMilestoneLevels(
      'elixir',
      [[12, 3], [13, 4], [16, 5], [18, 6]],
      4_500_000, 18_000_000, 72, 240, true
    ),
  },
  {
    id: 4000052,
    slug: 'battle_blimp',
    name: 'Dirigível Bélico',
    nameEn: 'Battle Blimp',
    category: 'laboratory',
    subGroup: 'siege',
    maxCountByTh: countsByTh([[12, 1]]),
    levels: buildMilestoneLevels(
      'elixir',
      [[12, 3], [13, 4], [16, 5], [18, 6]],
      4_500_000, 18_000_000, 72, 240, true
    ),
  },
  {
    id: 4000062,
    slug: 'stone_slammer',
    name: 'Quebra-Pedras',
    nameEn: 'Stone Slammer',
    category: 'laboratory',
    subGroup: 'siege',
    maxCountByTh: countsByTh([[12, 1]]),
    levels: buildMilestoneLevels(
      'elixir',
      [[12, 3], [13, 4], [16, 5], [18, 6]],
      4_500_000, 18_000_000, 72, 240, true
    ),
  },
  {
    id: 4000075,
    slug: 'siege_barracks',
    name: 'Quartel de Cerco',
    nameEn: 'Siege Barracks',
    category: 'laboratory',
    subGroup: 'siege',
    maxCountByTh: countsByTh([[13, 1]]),
    levels: buildMilestoneLevels(
      'elixir',
      [[13, 4], [16, 5], [18, 6]],
      6_000_000, 19_000_000, 96, 252, true
    ),
  },
  {
    id: 4000087,
    slug: 'log_launcher',
    name: 'Lançador de Troncos',
    nameEn: 'Log Launcher',
    category: 'laboratory',
    subGroup: 'siege',
    maxCountByTh: countsByTh([[13, 1]]),
    levels: buildMilestoneLevels(
      'elixir',
      [[13, 4], [16, 5], [18, 6]],
      6_000_000, 19_000_000, 96, 252, true
    ),
  },
  {
    id: 4000091,
    slug: 'flame_flinger',
    name: 'Lança-Chamas',
    nameEn: 'Flame Flinger',
    category: 'laboratory',
    subGroup: 'siege',
    maxCountByTh: countsByTh([[14, 1]]),
    levels: buildMilestoneLevels(
      'elixir',
      [[14, 4], [18, 5], [19, 6]],
      8_000_000, 20_000_000, 120, 264, true
    ),
  },
  {
    id: 4000092,
    slug: 'battle_drill',
    name: 'Furadeira de Batalha',
    nameEn: 'Battle Drill',
    category: 'laboratory',
    subGroup: 'siege',
    maxCountByTh: countsByTh([[15, 1]]),
    levels: buildMilestoneLevels(
      'elixir',
      [[15, 4], [17, 5], [18, 6]],
      9_500_000, 20_500_000, 132, 264, true
    ),
  },
  {
    id: 4000135,
    slug: 'troop_launcher',
    name: 'Lançador de Tropas',
    nameEn: 'Troop Launcher',
    category: 'laboratory',
    subGroup: 'siege',
    maxCountByTh: countsByTh([[16, 1]]),
    levels: buildMilestoneLevels(
      'elixir',
      [[16, 4]],
      12_000_000, 19_500_000, 156, 240, true
    ),
  },
  {
    id: 4000145,
    slug: 'sky_wagon',
    name: 'Carroça Celeste',
    nameEn: 'Sky Wagon',
    category: 'laboratory',
    subGroup: 'siege',
    maxCountByTh: countsByTh([[17, 1]]),
    levels: buildMilestoneLevels(
      'elixir',
      [[17, 4]],
      14_500_000, 21_500_000, 180, 264, true
    ),
  },

  // ======================== HERO PETS (12) ========================
  {
    id: 73000000,
    slug: 'lassi',
    name: 'L.A.S.S.I',
    nameEn: 'L.A.S.S.I',
    category: 'pets',
    maxCountByTh: countsByTh([[14, 1]]),
    levels: buildMilestoneLevels('dark_elixir', [[14, 10], [15, 15]], 100_000, 280_000, 48, 192, true),
  },
  {
    id: 73000001,
    slug: 'mighty_yak',
    name: 'Iaque Poderoso',
    nameEn: 'Mighty Yak',
    category: 'pets',
    maxCountByTh: countsByTh([[14, 1]]),
    levels: buildMilestoneLevels('dark_elixir', [[14, 10], [15, 15]], 110_000, 290_000, 48, 192, true),
  },
  {
    id: 73000002,
    slug: 'electro_owl',
    name: 'Coruja Elétrica',
    nameEn: 'Electro Owl',
    category: 'pets',
    maxCountByTh: countsByTh([[14, 1]]),
    levels: buildMilestoneLevels('dark_elixir', [[14, 10], [16, 15]], 110_000, 290_000, 48, 192, true),
  },
  {
    id: 73000003,
    slug: 'unicorn',
    name: 'Unicórnio',
    nameEn: 'Unicorn',
    category: 'pets',
    maxCountByTh: countsByTh([[14, 1]]),
    levels: buildMilestoneLevels('dark_elixir', [[14, 10], [17, 15]], 120_000, 310_000, 60, 192, true),
  },
  {
    id: 73000004,
    slug: 'frosty',
    name: 'Frosty',
    nameEn: 'Frosty',
    category: 'pets',
    maxCountByTh: countsByTh([[15, 1]]),
    levels: buildMilestoneLevels('dark_elixir', [[15, 10], [18, 15]], 140_000, 315_000, 72, 192, true),
  },
  {
    id: 73000007,
    slug: 'diggy',
    name: 'Diggy',
    nameEn: 'Diggy',
    category: 'pets',
    maxCountByTh: countsByTh([[15, 1]]),
    levels: buildMilestoneLevels('dark_elixir', [[15, 10], [19, 15]], 145_000, 320_000, 72, 192, true),
  },
  {
    id: 73000008,
    slug: 'poison_lizard',
    name: 'Lagarto Venenoso',
    nameEn: 'Poison Lizard',
    category: 'pets',
    maxCountByTh: countsByTh([[15, 1]]),
    levels: buildMilestoneLevels('dark_elixir', [[15, 10], [19, 15]], 150_000, 320_000, 72, 192, true),
  },
  {
    id: 73000009,
    slug: 'phoenix',
    name: 'Fênix',
    nameEn: 'Phoenix',
    category: 'pets',
    maxCountByTh: countsByTh([[15, 1]]),
    levels: buildMilestoneLevels('dark_elixir', [[15, 10], [19, 15]], 160_000, 330_000, 84, 192, true),
  },
  {
    id: 73000010,
    slug: 'spirit_fox',
    name: 'Raposa Espiritual',
    nameEn: 'Spirit Fox',
    category: 'pets',
    maxCountByTh: countsByTh([[16, 1]]),
    levels: buildMilestoneLevels('dark_elixir', [[16, 10], [19, 15]], 180_000, 340_000, 96, 192, true),
  },
  {
    id: 73000011,
    slug: 'angry_jelly',
    name: 'Água-Viva Raivosa',
    nameEn: 'Angry Jelly',
    category: 'pets',
    maxCountByTh: countsByTh([[16, 1]]),
    levels: buildMilestoneLevels('dark_elixir', [[16, 10], [18, 15]], 190_000, 345_000, 96, 192, true),
  },
  {
    id: 73000012,
    slug: 'sneezy',
    name: 'Sneezy',
    nameEn: 'Sneezy',
    category: 'pets',
    maxCountByTh: countsByTh([[17, 1]]),
    levels: buildMilestoneLevels('dark_elixir', [[17, 10], [19, 15]], 210_000, 355_000, 108, 192, true),
  },
  {
    id: 73000013,
    slug: 'greedy_raven',
    name: 'Corvo Ganancioso',
    nameEn: 'Greedy Raven',
    category: 'pets',
    maxCountByTh: countsByTh([[18, 1]]),
    levels: buildMilestoneLevels('dark_elixir', [[18, 10], [19, 15]], 230_000, 365_000, 120, 192, true),
  },
];
