import { BUILDER_CATALOG, getMaxCountForBh } from '../data/builderCatalog';
import { CATALOG, getMaxCountForTh, getMaxLevelForTh } from '../data/catalog';
import {
  EntityDefinition,
  PlannerLane,
  UpgradePriorityTier,
  VillageMode,
  VillageProfile,
} from '../types/game';
import {
  calculateBobProgress,
  getNextUpgradeInfo,
  getNormalizedInstanceLevels,
} from './progressCalculator';

export interface PriorityContextOptions {
  /** On Builder Base, shifts priority from B.O.B. fast-track (Multi-Mortar P1) to post-B.O.B. maxing (Gem Mine & Clock Tower P1). */
  bobUnlocked?: boolean;
}

// Home Village Storages (Tier 2 — needed to hold upgrade costs; Mines/Collectors/Drills are Tier 4)
const HOME_STORAGE_SLUGS = new Set([
  'dark_elixir_storage',
  'elixir_storage',
  'gold_storage',
]);

// Home Village Key / Heavy / Merged / Splash / Support Defenses (Tier 3)
const KEY_HOME_DEFENSE_SLUGS = new Set([
  'monolith',
  'spell_tower',
  'eagle_artillery',
  'scattershot',
  'inferno_tower',
  'multi_archer_tower',
  'ricochet_cannon',
  'multi_gear_tower',
  'super_wizard_tower',
  'firecracker_tower',
  'firespitter',
  'revenge_tower',
  'spiky_tower',
  'x_bow',
  'air_defense',
  'air_sweeper',
  'builders_hut',
  'wizard_tower',
  'bomb_tower',
]);

// Builder Base Storages & Utility (Tier 2 before B.O.B.; Gem Mine & Clock Tower promote to Tier 1 post-B.O.B.)
const BB_STORAGE_SLUGS = new Set(['elixir_storage', 'gold_storage']);
const BB_UTILITY_SLUGS = new Set(['gem_mine', 'clock_tower']);
const BB_BOB_CORE_SLUGS = new Set(['otto_outpost', 'bob_control']);

// Builder Base Heavy Defenses (Tier 3; Multi-Mortar promotes to Tier 1 before B.O.B. is unlocked)
const KEY_BB_DEFENSE_SLUGS = new Set([
  'mega_tesla',
  'lava_launcher',
  'x_bow',
  'roaster',
  'crusher',
  'giant_cannon',
  'multi_mortar',
  'air_bombs',
]);

// Item-by-item fine weights within each tier for Home Village (lower = higher priority)
const HOME_FINE_WEIGHT: Record<string, number> = {
  // Tier 1 — Day 1 Offense, Heroes, Unlock Buildings, Lab/Pets
  laboratory: 1,
  clan_castle: 2,
  army_camp: 3,
  hero_hall: 4,
  blacksmith: 5,
  spell_factory: 6,
  dark_spell_factory: 7,
  archer_queen: 8,
  grand_warden: 9,
  royal_champion: 10,
  barbarian_king: 11,
  minion_prince: 12,
  dragon_duke: 13,
  pet_house: 14,
  barracks: 15,
  dark_barracks: 16,
  workshop: 17,
  squad_barracks: 18,
  // Tier 2 — Storages
  dark_elixir_storage: 1,
  elixir_storage: 2,
  gold_storage: 3,
  // Tier 3 — Heavy, Merged, Air, Armed Builder's Hut & Splash Defenses
  monolith: 1,
  spell_tower: 2,
  eagle_artillery: 3,
  scattershot: 4,
  inferno_tower: 5,
  multi_archer_tower: 6,
  ricochet_cannon: 7,
  multi_gear_tower: 8,
  super_wizard_tower: 9,
  firecracker_tower: 10,
  firespitter: 11,
  revenge_tower: 12,
  spiky_tower: 13,
  x_bow: 14,
  air_defense: 15,
  air_sweeper: 16,
  builders_hut: 17,
  wizard_tower: 18,
  bomb_tower: 19,
  // Tier 4 — Point Defenses -> Traps -> Collectors -> Walls
  hidden_tesla: 10,
  archer_tower: 11,
  cannon: 12,
  mortar: 13,
  tornado_trap: 20,
  giga_bomb: 21,
  seeking_air_mine: 22,
  air_bomb: 23,
  giant_bomb: 24,
  skeleton_trap: 25,
  spring_trap: 26,
  bomb: 27,
  dark_elixir_drill: 35,
  elixir_collector: 36,
  gold_mine: 37,
  wall: 50,
};

// Item-by-item fine weights for Builder Base (Pre-B.O.B. fast-track vs Post-B.O.B. maxing)
const BB_FINE_WEIGHT_PRE_BOB: Record<string, number> = {
  // Tier 1 — B.O.B. fast-track core
  star_laboratory: 1,
  army_camp: 2,
  bob_control: 3,
  otto_outpost: 4,
  battle_machine: 5,
  battle_copter: 6,
  multi_mortar: 7, // Completes both 3rd Gear-Up & Lv. 9 Defense B.O.B. tasks
  builder_barracks: 8,
  reinforcement_camp: 9,
  healing_hut: 10,
  baby_dragon: 11, // Best value Lv. 18 B.O.B. troop
  power_pekka: 12, // Second best value Lv. 18 B.O.B. troop
  // Tier 2 — Storages & Permanent Utility
  elixir_storage: 1,
  gold_storage: 2,
  gem_mine: 3,
  clock_tower: 4,
  // Tier 3 — Heavy Defenses
  mega_tesla: 1,
  lava_launcher: 2,
  x_bow: 3,
  roaster: 4,
  crusher: 5,
  giant_cannon: 6,
  air_bombs: 7,
  // Tier 4 — Secondary Defenses -> Traps -> Collectors -> Walls
  firecrackers: 10,
  guard_post: 11,
  hidden_tesla: 12,
  double_cannon: 13,
  archer_tower: 14,
  cannon: 15,
  mega_mine: 20,
  mine: 21,
  push_trap: 22,
  spring_trap: 23,
  elixir_collector: 35,
  gold_mine: 36,
  wall: 50,
};

const BB_FINE_WEIGHT_POST_BOB: Record<string, number> = {
  // Tier 1 — Permanent value (Gems + Boost) & Offense
  gem_mine: 1,
  clock_tower: 2,
  star_laboratory: 3,
  army_camp: 4,
  reinforcement_camp: 5,
  builder_barracks: 6,
  healing_hut: 7,
  battle_machine: 8,
  battle_copter: 9,
  otto_outpost: 10,
  bob_control: 11,
  // Tier 2 — Storages
  elixir_storage: 1,
  gold_storage: 2,
  // Tier 3 — Heavy Defenses
  mega_tesla: 1,
  lava_launcher: 2,
  x_bow: 3,
  roaster: 4,
  crusher: 5,
  giant_cannon: 6,
  multi_mortar: 7,
  air_bombs: 8,
  // Tier 4 — Secondary Defenses -> Traps -> Collectors -> Walls
  firecrackers: 10,
  guard_post: 11,
  hidden_tesla: 12,
  double_cannon: 13,
  archer_tower: 14,
  cannon: 15,
  mega_mine: 20,
  mine: 21,
  push_trap: 22,
  spring_trap: 23,
  elixir_collector: 35,
  gold_mine: 36,
  wall: 50,
};

/**
 * Classifies any Home Village or Builder Base entity into a 4-tier upgrade priority guide
 * based on the 2025/2026 competitive meta:
 * - Tier 1: Essential / Offense (Lab, CC, Camps, Hero Hall, Blacksmith, Heroes, Pet House, Barracks;
 *           and on Builder Base: B.O.B. fast-track incl. Multi-Mortar before unlock, or Gem Mine & Clock Tower after unlock)
 * - Tier 2: Economy & Capacity (Storages; and Gem Mine / Clock Tower on Builder Base pre-B.O.B.)
 * - Tier 3: Key Defenses (Heavy, Merged, Air, Armed Builder's Hut, Wizard Tower, Bomb Tower)
 * - Tier 4: Complementary (Single-target defenses, Traps, Mines/Collectors/Drills, Walls, Equipment)
 */
export function getEntityPriorityTier(
  entity: Pick<EntityDefinition, 'category' | 'slug'>,
  options?: PriorityContextOptions
): UpgradePriorityTier {
  const { category, slug } = entity;
  const bobUnlocked = options?.bobUnlocked ?? false;

  if (
    category === 'army' ||
    category === 'bb_army' ||
    category === 'heroes' ||
    category === 'bb_heroes' ||
    category === 'laboratory' ||
    category === 'bb_laboratory' ||
    category === 'pets'
  ) {
    return 1;
  }

  // Home Village resources: only Storages are Tier 2; Mines/Collectors/Drills drop to Tier 4
  if (category === 'resources') {
    return HOME_STORAGE_SLUGS.has(slug) ? 2 : 4;
  }

  // Builder Base resources & B.O.B.-aware priority
  if (category === 'bb_resources') {
    if (BB_BOB_CORE_SLUGS.has(slug)) return 1;
    if (BB_UTILITY_SLUGS.has(slug)) return bobUnlocked ? 1 : 2;
    if (BB_STORAGE_SLUGS.has(slug)) return 2;
    return 4; // Gold Mine & Elixir Collector
  }

  if (category === 'defenses') {
    return KEY_HOME_DEFENSE_SLUGS.has(slug) ? 3 : 4;
  }

  if (category === 'bb_defenses') {
    // Before B.O.B. is unlocked, Multi-Mortar Lv. 9 satisfies 2 B.O.B. tasks at once
    if (!bobUnlocked && slug === 'multi_mortar') return 1;
    return KEY_BB_DEFENSE_SLUGS.has(slug) ? 3 : 4;
  }

  return 4;
}

/**
 * Numeric sort key combining Priority Tier (1..4) and item-by-item meta weight.
 */
export function getPrioritySortWeight(
  entity: Pick<EntityDefinition, 'category' | 'slug'>,
  options?: PriorityContextOptions
): number {
  const tier = getEntityPriorityTier(entity, options);
  const isBuilder = entity.category.startsWith('bb_');
  const bobUnlocked = options?.bobUnlocked ?? false;
  const weightTable = isBuilder
    ? bobUnlocked
      ? BB_FINE_WEIGHT_POST_BOB
      : BB_FINE_WEIGHT_PRE_BOB
    : HOME_FINE_WEIGHT;

  // Give Lab & Pet items a neutral weight within Tier 1 so buildings keep exact Day-1 order
  const defaultFine =
    entity.category === 'laboratory' ||
    entity.category === 'bb_laboratory' ||
    entity.category === 'pets'
      ? 25
      : 60;

  const fine = weightTable[entity.slug] ?? defaultFine;
  return tier * 100 + fine;
}

export function getEntityPlannerLane(entity: EntityDefinition): PlannerLane {
  if (entity.category === 'laboratory' || entity.category === 'bb_laboratory') {
    return 'laboratory';
  }
  if (entity.category === 'pets') {
    return 'pet_house';
  }
  return 'builder';
}

export interface RecommendedUpgradeCandidate {
  entity: EntityDefinition;
  instanceIndex: number;
  currentLevel: number;
  targetLevel: number;
  lane: PlannerLane;
  tier: UpgradePriorityTier;
  buildTimeSeconds: number;
  cost: number;
  resource: EntityDefinition['levels'][number]['resource'];
}

/**
 * Returns pending upgrades ordered by item-by-item strategic priority (Tier 1 -> Tier 4),
 * skipping instant/non-timed items like Walls and Hero Equipment.
 */
export function getRecommendedNextUpgrades(
  village: VillageProfile,
  mode: VillageMode,
  limit = 60
): RecommendedUpgradeCandidate[] {
  const isBuilder = mode === 'builder';
  const catalog = isBuilder ? BUILDER_CATALOG : CATALOG;
  const hallLevel = isBuilder ? village.builderHallLevel : village.townHallLevel;
  const itemsMap = isBuilder ? village.builderItems ?? {} : village.items ?? {};
  const discount = isBuilder ? 0 : village.goldPassDiscount;
  const priorityOptions: PriorityContextOptions = {
    bobUnlocked: isBuilder ? calculateBobProgress(village).isUnlocked : false,
  };

  const candidates: RecommendedUpgradeCandidate[] = [];

  for (const entity of catalog) {
    if (
      entity.category === 'walls' ||
      entity.category === 'bb_walls' ||
      entity.category === 'equipment'
    ) {
      continue;
    }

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
    const lane = getEntityPlannerLane(entity);
    const tier = getEntityPriorityTier(entity, priorityOptions);

    for (let idx = 0; idx < levels.length; idx++) {
      const currentLevel = levels[idx];
      if (currentLevel >= maxLevel) continue;

      const next = getNextUpgradeInfo(entity, currentLevel, hallLevel, discount);
      if (!next || next.buildTimeSeconds <= 0) continue;

      candidates.push({
        entity,
        instanceIndex: idx,
        currentLevel,
        targetLevel: next.nextLevel,
        lane,
        tier,
        buildTimeSeconds: next.buildTimeSeconds,
        cost: next.cost,
        resource: next.resource,
      });
    }
  }

  candidates.sort((a, b) => {
    const wa = getPrioritySortWeight(a.entity, priorityOptions);
    const wb = getPrioritySortWeight(b.entity, priorityOptions);
    if (wa !== wb) return wa - wb;
    // Lower level instances first, then shorter upgrades
    if (a.currentLevel !== b.currentLevel) return a.currentLevel - b.currentLevel;
    return a.buildTimeSeconds - b.buildTimeSeconds;
  });

  return candidates.slice(0, limit);
}
