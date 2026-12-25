import { BUILDER_CATALOG, getMaxCountForBh } from '../data/builderCatalog';
import { CATALOG, getMaxCountForTh, getMaxLevelForTh } from '../data/catalog';
import {
  EntityDefinition,
  PlannerLane,
  UpgradePriorityTier,
  VillageMode,
  VillageProfile,
} from '../types/game';
import { getNextUpgradeInfo, getNormalizedInstanceLevels } from './progressCalculator';

// Key high-impact defenses (Tier 3) — all other defenses default to Tier 4
const KEY_HOME_DEFENSE_SLUGS = new Set([
  'eagle_artillery',
  'monolith',
  'scattershot',
  'inferno_tower',
  'x_bow',
  'air_defense',
  'spell_tower',
  'firespitter',
  'revenge_tower',
  'spiky_tower',
  'multi_archer_tower',
  'ricochet_cannon',
  'multi_gear_tower',
  'super_wizard_tower',
  'firecracker_tower',
]);

const KEY_BB_DEFENSE_SLUGS = new Set([
  'mega_tesla',
  'lava_launcher',
  'multi_mortar',
  'roaster',
  'giant_cannon',
  'crusher',
  'air_bombs',
  'x_bow',
]);

const BB_TIER1_RESOURCE_SLUGS = new Set(['otto_outpost', 'bob_control']);

// Fine-grained ordering inside Tier 1 (lower = higher priority)
const FINE_WEIGHT: Record<string, number> = {
  laboratory: 1,
  star_laboratory: 1,
  clan_castle: 2,
  army_camp: 3,
  reinforcement_camp: 3,
  hero_hall: 4,
  blacksmith: 5,
  spell_factory: 6,
  dark_spell_factory: 7,
  barracks: 8,
  builder_barracks: 8,
  dark_barracks: 9,
  workshop: 10,
  pet_house: 11,
  squad_barracks: 12,
  healing_hut: 12,
  otto_outpost: 13,
  bob_control: 14,
  // Heroes
  archer_queen: 15,
  grand_warden: 16,
  royal_champion: 17,
  barbarian_king: 18,
  minion_prince: 19,
  dragon_duke: 20,
  battle_machine: 15,
  battle_copter: 16,
  // Storages before collectors
  dark_elixir_storage: 30,
  elixir_storage: 31,
  gold_storage: 32,
  gem_mine: 33,
  clock_tower: 34,
  dark_elixir_drill: 35,
  elixir_collector: 36,
  gold_mine: 37,
  // Key defenses
  monolith: 50,
  eagle_artillery: 51,
  scattershot: 52,
  spell_tower: 53,
  inferno_tower: 54,
  x_bow: 55,
  air_defense: 56,
  multi_archer_tower: 57,
  ricochet_cannon: 58,
  multi_gear_tower: 59,
  super_wizard_tower: 60,
  firecracker_tower: 61,
  firespitter: 62,
  revenge_tower: 63,
  spiky_tower: 64,
};

/**
 * Classifies any Home Village or Builder Base entity into a 4-tier upgrade priority guide:
 * - Tier 1: Essential / Offense (Lab, Army, Heroes, Lab/Pet upgrades, O.T.T.O / B.O.B)
 * - Tier 2: Economy & Support (Storages, Mines/Collectors, Gem Mine, Clock Tower)
 * - Tier 3: Key Defenses (Core splash/heavy defenses & Merged Defenses)
 * - Tier 4: Complementary (Standard defenses, Traps, Walls, Equipment)
 */
export function getEntityPriorityTier(
  entity: Pick<EntityDefinition, 'category' | 'slug'>
): UpgradePriorityTier {
  const { category, slug } = entity;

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

  if (category === 'bb_resources' && BB_TIER1_RESOURCE_SLUGS.has(slug)) {
    return 1;
  }

  if (category === 'resources' || category === 'bb_resources') {
    return 2;
  }

  if (category === 'defenses' && KEY_HOME_DEFENSE_SLUGS.has(slug)) {
    return 3;
  }
  if (category === 'bb_defenses' && KEY_BB_DEFENSE_SLUGS.has(slug)) {
    return 3;
  }

  return 4;
}

/**
 * Numeric sort key combining Priority Tier (1..4) and fine-grained entity weight.
 */
export function getPrioritySortWeight(
  entity: Pick<EntityDefinition, 'category' | 'slug'>
): number {
  const tier = getEntityPriorityTier(entity);
  const fine = FINE_WEIGHT[entity.slug] ?? 80;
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
 * Returns pending upgrades ordered by strategic priority (Tier 1 -> Tier 4),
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
    const tier = getEntityPriorityTier(entity);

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
    const wa = getPrioritySortWeight(a.entity);
    const wb = getPrioritySortWeight(b.entity);
    if (wa !== wb) return wa - wb;
    // Lower level instances first, then shorter upgrades
    if (a.currentLevel !== b.currentLevel) return a.currentLevel - b.currentLevel;
    return a.buildTimeSeconds - b.buildTimeSeconds;
  });

  return candidates.slice(0, limit);
}
