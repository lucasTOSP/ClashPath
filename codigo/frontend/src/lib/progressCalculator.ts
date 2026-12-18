import {
  BOB_CONTROL_ID,
  BUILDER_CATALOG,
  BUILDER_CATEGORIES_ORDER,
  getMaxCountForBh,
} from '../data/builderCatalog';
import {
  CATALOG,
  CATEGORIES_ORDER,
  getMaxCountForTh,
  getMaxLevelForTh,
} from '../data/catalog';
import {
  BobProgressSummary,
  Category,
  CategoryProgress,
  EntityDefinition,
  GoldPassDiscount,
  ResourceType,
  VillageItemState,
  VillageMode,
  VillageProfile,
  VillageProgressSummary,
} from '../types/game';

export interface NextUpgradeInfo {
  nextLevel: number;
  cost: number;
  resource: ResourceType;
  buildTimeSeconds: number;
}

export function applyGoldPassDiscount(
  value: number,
  discount: GoldPassDiscount
): number {
  if (discount === 0 || value <= 0) return value;
  return Math.round(value * (1 - discount / 100));
}

function getEntityMaxCount(entity: EntityDefinition, hallLevel: number): number {
  return entity.category.startsWith('bb_')
    ? getMaxCountForBh(entity, hallLevel)
    : getMaxCountForTh(entity, hallLevel);
}

/**
 * Returns normalized levels array for an entity at a given Town Hall / Builder Hall.
 */
export function getNormalizedInstanceLevels(
  entity: EntityDefinition,
  hallLevel: number,
  itemState?: VillageItemState
): number[] {
  const maxCount = getEntityMaxCount(entity, hallLevel);
  const maxLevel = getMaxLevelForTh(entity, hallLevel);
  const result: number[] = [];

  for (let i = 0; i < maxCount; i++) {
    const rawLevel = itemState?.levels[i] ?? 0;
    result.push(Math.max(0, Math.min(maxLevel, rawLevel)));
  }

  return result;
}

/**
 * Returns the cost and build time for the next single upgrade of an instance,
 * or null if it is already maxed for the current Hall level.
 */
export function getNextUpgradeInfo(
  entity: EntityDefinition,
  currentLevel: number,
  hallLevel: number,
  discount: GoldPassDiscount
): NextUpgradeInfo | null {
  const maxLevel = getMaxLevelForTh(entity, hallLevel);
  if (currentLevel >= maxLevel) return null;

  const nextLevelNum = currentLevel + 1;
  const spec = entity.levels.find((l) => l.level === nextLevelNum);
  if (!spec) return null;

  return {
    nextLevel: spec.level,
    cost: applyGoldPassDiscount(spec.cost, discount),
    resource: spec.resource,
    buildTimeSeconds: applyGoldPassDiscount(spec.buildTimeSeconds, discount),
  };
}

/**
 * Calculates remaining costs and time for one entity across all its instances.
 */
export function calculateEntityRemaining(
  entity: EntityDefinition,
  hallLevel: number,
  discount: GoldPassDiscount,
  itemState?: VillageItemState
) {
  const maxCount = getEntityMaxCount(entity, hallLevel);
  const maxLevel = getMaxLevelForTh(entity, hallLevel);
  const levels = getNormalizedInstanceLevels(entity, hallLevel, itemState);

  let completedLevels = 0;
  const totalLevels = maxCount * maxLevel;
  let remainingTimeSeconds = 0;
  const remainingCost = { gold: 0, elixir: 0, dark_elixir: 0 };
  let maxedInstances = 0;

  const levelMap = new Map(entity.levels.map((l) => [l.level, l]));

  for (const lvl of levels) {
    completedLevels += lvl;
    if (lvl >= maxLevel && maxLevel > 0) {
      maxedInstances++;
      continue;
    }

    for (let next = lvl + 1; next <= maxLevel; next++) {
      const spec = levelMap.get(next);
      if (!spec) continue;
      remainingCost[spec.resource] += applyGoldPassDiscount(spec.cost, discount);
      remainingTimeSeconds += applyGoldPassDiscount(
        spec.buildTimeSeconds,
        discount
      );
    }
  }

  return {
    completedLevels,
    totalLevels,
    percent: totalLevels > 0 ? (completedLevels / totalLevels) * 100 : 100,
    remainingTimeSeconds,
    remainingCost,
    maxedInstances,
    totalInstances: maxCount,
  };
}

function calculateProgressForSet(
  catalog: EntityDefinition[],
  categoriesOrder: Category[],
  hallLevel: number,
  discount: GoldPassDiscount,
  itemsMap: Record<number, VillageItemState>
): VillageProgressSummary {
  const categories: Record<string, CategoryProgress> = {};

  for (const cat of categoriesOrder) {
    categories[cat] = {
      category: cat,
      completedLevels: 0,
      totalLevels: 0,
      percent: 100,
      remainingTimeSeconds: 0,
      remainingCost: { gold: 0, elixir: 0, dark_elixir: 0 },
      maxedInstances: 0,
      totalInstances: 0,
    };
  }

  let overallCompleted = 0;
  let overallTotal = 0;
  let overallTime = 0;
  const overallCost = { gold: 0, elixir: 0, dark_elixir: 0 };

  for (const entity of catalog) {
    const maxCount = getEntityMaxCount(entity, hallLevel);
    const maxLevel = getMaxLevelForTh(entity, hallLevel);
    if (maxCount === 0 || maxLevel === 0) continue;

    const stats = calculateEntityRemaining(
      entity,
      hallLevel,
      discount,
      itemsMap[entity.id]
    );

    const catStats = categories[entity.category];
    catStats.completedLevels += stats.completedLevels;
    catStats.totalLevels += stats.totalLevels;
    catStats.remainingTimeSeconds += stats.remainingTimeSeconds;
    catStats.remainingCost.gold += stats.remainingCost.gold;
    catStats.remainingCost.elixir += stats.remainingCost.elixir;
    catStats.remainingCost.dark_elixir += stats.remainingCost.dark_elixir;
    catStats.maxedInstances += stats.maxedInstances;
    catStats.totalInstances += stats.totalInstances;

    overallCompleted += stats.completedLevels;
    overallTotal += stats.totalLevels;
    overallTime += stats.remainingTimeSeconds;
    overallCost.gold += stats.remainingCost.gold;
    overallCost.elixir += stats.remainingCost.elixir;
    overallCost.dark_elixir += stats.remainingCost.dark_elixir;
  }

  for (const cat of categoriesOrder) {
    const c = categories[cat];
    c.percent = c.totalLevels > 0 ? (c.completedLevels / c.totalLevels) * 100 : 100;
  }

  return {
    overallPercent:
      overallTotal > 0 ? (overallCompleted / overallTotal) * 100 : 100,
    completedLevels: overallCompleted,
    totalLevels: overallTotal,
    remainingTimeSeconds: overallTime,
    remainingCost: overallCost,
    categories,
  };
}

/**
 * Calculates complete Home Village or Builder Base progress.
 */
export function calculateVillageProgress(
  village: VillageProfile,
  mode: VillageMode = 'home'
): VillageProgressSummary {
  if (mode === 'builder') {
    // Gold Pass cost/time boost does not apply to Builder Base upgrades here
    return calculateProgressForSet(
      BUILDER_CATALOG,
      BUILDER_CATEGORIES_ORDER,
      village.builderHallLevel,
      0,
      village.builderItems ?? {}
    );
  }

  return calculateProgressForSet(
    CATALOG,
    CATEGORIES_ORDER,
    village.townHallLevel,
    village.goldPassDiscount,
    village.items ?? {}
  );
}

/**
 * Calculates live progress toward unlocking the 6th Builder (B.O.B.) for the Home Village
 * based on Builder Base levels (BH9+, Troop Lv18, Defense Lv9, Combined Heroes 45, 3 Gear-Ups).
 */
export function calculateBobProgress(village: VillageProfile): BobProgressSummary {
  const bh = village.builderHallLevel;
  const bbItems = village.builderItems ?? {};
  const builderHallReady = bh >= 9;

  const gearUpsCompleted = Math.max(0, Math.min(3, village.gearUpsCompleted ?? 0));
  const gearUpsReady = gearUpsCompleted >= 3;

  let maxTroopLevel = 0;
  let maxDefenseLevel = 0;
  let combinedHeroLevels = 0;

  for (const entity of BUILDER_CATALOG) {
    const levels = bbItems[entity.id]?.levels ?? [];
    if (entity.category === 'bb_laboratory') {
      for (const lvl of levels) {
        if (lvl > maxTroopLevel) maxTroopLevel = lvl;
      }
    } else if (entity.category === 'bb_defenses') {
      for (const lvl of levels) {
        if (lvl > maxDefenseLevel) maxDefenseLevel = lvl;
      }
    } else if (entity.category === 'bb_heroes') {
      for (const lvl of levels) {
        combinedHeroLevels += Math.max(0, lvl);
      }
    }
  }

  const troopReady = maxTroopLevel >= 18;
  const defenseReady = maxDefenseLevel >= 9;
  const heroesReady = combinedHeroLevels >= 45;

  // Also honor B.O.B Control building explicitly maxed to level 5 (ID 1000065)
  const bobControlMaxed = (bbItems[BOB_CONTROL_ID]?.levels?.[0] ?? 0) >= 5;

  const tasks = [gearUpsReady, troopReady, defenseReady, heroesReady];
  const completedTasks = bobControlMaxed
    ? 4
    : tasks.filter(Boolean).length;

  const isUnlocked =
    bobControlMaxed || (builderHallReady && completedTasks === 4);

  return {
    builderHallReady,
    gearUpsCompleted: bobControlMaxed ? 3 : gearUpsCompleted,
    gearUpsReady: bobControlMaxed || gearUpsReady,
    maxTroopLevel,
    troopReady: bobControlMaxed || troopReady,
    maxDefenseLevel,
    defenseReady: bobControlMaxed || defenseReady,
    combinedHeroLevels,
    heroesReady: bobControlMaxed || heroesReady,
    completedTasks,
    totalTasks: 4,
    isUnlocked,
  };
}
