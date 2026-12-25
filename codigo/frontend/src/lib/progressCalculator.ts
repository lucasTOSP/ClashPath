import {
  BOB_CONTROL_ID,
  BUILDER_CATALOG,
  BUILDER_CATEGORIES_ORDER,
  MAX_BH,
  MIN_BH,
  getMaxCountForBh,
} from '../data/builderCatalog';
import {
  CATALOG,
  CATEGORIES_ORDER,
  MAX_TH,
  MIN_TH,
  getMaxCountForTh,
  getMaxLevelForTh,
} from '../data/catalog';
import {
  ActiveUpgradeEntry,
  BobProgressSummary,
  Category,
  CategoryProgress,
  EntityDefinition,
  GoldPassDiscount,
  OreCost,
  ProgressMetricMode,
  ResourceType,
  VillageItemState,
  VillageMode,
  VillageProfile,
  VillageProgressSummary,
} from '../types/game';

interface NextUpgradeInfo {
  nextLevel: number;
  cost: number;
  resource: ResourceType;
  buildTimeSeconds: number;
  oreCost?: OreCost;
}

export function applyGoldPassDiscount(
  value: number,
  discount: GoldPassDiscount
): number {
  if (discount === 0 || value <= 0) return value;
  return Math.round(value * (1 - discount / 100));
}

/**
 * Estimates calendar time in seconds for builder upgrades given N builders
 * and optional Builder's Apprentice level (saves `apprenticeLevel` hours per day).
 */
export function estimateEffectiveBuilderTimeSeconds(
  totalWorkSeconds: number,
  builderCount: number,
  apprenticeLevel = 0
): number {
  if (totalWorkSeconds <= 0) return 0;
  const safeBuilders = Math.max(1, builderCount);
  const safeApprentice = Math.max(0, Math.min(8, Math.floor(apprenticeLevel)));
  const effectiveDailyBuilderHours = safeBuilders * 24 + safeApprentice;
  return Math.ceil((totalWorkSeconds * 24) / effectiveDailyBuilderHours);
}

/**
 * Estimates calendar time in seconds for Laboratory upgrades given Lab Assistant level
 * (saves `labAssistantLevel` hours per day on top of 24h/day lab progress).
 */
export function estimateEffectiveLabTimeSeconds(
  totalLabSeconds: number,
  labAssistantLevel = 0
): number {
  if (totalLabSeconds <= 0) return 0;
  const safeAssistant = Math.max(0, Math.min(12, Math.floor(labAssistantLevel)));
  return Math.ceil((totalLabSeconds * 24) / (24 + safeAssistant));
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
    // Gold Pass never discounts Hero Equipment Ore costs
    oreCost: spec.oreCost ? { ...spec.oreCost } : undefined,
  };
}

function getOreWeight(ore?: OreCost): number {
  if (!ore) return 0;
  return ore.shiny + ore.glowy * 10 + ore.starry * 100;
}

/**
 * Calculates remaining costs, ores, time, and completion metrics for one entity across all its instances.
 * Base (undiscounted) time/cost values are used for % weighting so Gold Pass never distorts completion %.
 */
export function calculateEntityRemaining(
  entity: EntityDefinition,
  hallLevel: number,
  discount: GoldPassDiscount,
  itemState?: VillageItemState,
  metricMode: ProgressMetricMode = 'time'
) {
  const maxCount = getEntityMaxCount(entity, hallLevel);
  const maxLevel = getMaxLevelForTh(entity, hallLevel);
  const levels = getNormalizedInstanceLevels(entity, hallLevel, itemState);

  let completedLevels = 0;
  const totalLevels = maxCount * maxLevel;
  let completedTimeSeconds = 0;
  let totalTimeSeconds = 0;
  let completedCost = 0;
  let totalCost = 0;
  let completedOreWeight = 0;
  let totalOreWeight = 0;
  let remainingTimeSeconds = 0;
  const remainingCost = { gold: 0, elixir: 0, dark_elixir: 0 };
  const remainingOre: OreCost = { shiny: 0, glowy: 0, starry: 0 };
  let maxedInstances = 0;

  const levelMap = new Map(entity.levels.map((l) => [l.level, l]));

  let perInstanceTotalTime = 0;
  let perInstanceTotalCost = 0;
  let perInstanceTotalOreWeight = 0;
  for (let l = 1; l <= maxLevel; l++) {
    const spec = levelMap.get(l);
    if (!spec) continue;
    perInstanceTotalTime += spec.buildTimeSeconds;
    perInstanceTotalCost += spec.cost;
    perInstanceTotalOreWeight += getOreWeight(spec.oreCost);
  }
  totalTimeSeconds = maxCount * perInstanceTotalTime;
  totalCost = maxCount * perInstanceTotalCost;
  totalOreWeight = maxCount * perInstanceTotalOreWeight;

  for (const lvl of levels) {
    completedLevels += lvl;

    for (let done = 1; done <= lvl; done++) {
      const spec = levelMap.get(done);
      if (!spec) continue;
      completedTimeSeconds += spec.buildTimeSeconds;
      completedCost += spec.cost;
      completedOreWeight += getOreWeight(spec.oreCost);
    }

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
      if (spec.oreCost) {
        remainingOre.shiny += spec.oreCost.shiny;
        remainingOre.glowy += spec.oreCost.glowy;
        remainingOre.starry += spec.oreCost.starry;
      }
    }
  }

  const percentByLevels =
    totalLevels > 0 ? (completedLevels / totalLevels) * 100 : 100;
  const percentByTime =
    totalTimeSeconds > 0
      ? (completedTimeSeconds / totalTimeSeconds) * 100
      : totalCost > 0
      ? (completedCost / totalCost) * 100
      : totalOreWeight > 0
      ? (completedOreWeight / totalOreWeight) * 100
      : percentByLevels;

  return {
    completedLevels,
    totalLevels,
    completedTimeSeconds,
    totalTimeSeconds,
    completedCost,
    totalCost,
    completedOreWeight,
    totalOreWeight,
    percentByLevels,
    percentByTime,
    percent: metricMode === 'levels' ? percentByLevels : percentByTime,
    remainingTimeSeconds,
    remainingCost,
    remainingOre,
    maxedInstances,
    totalInstances: maxCount,
  };
}

function calculateProgressForSet(
  catalog: EntityDefinition[],
  categoriesOrder: Category[],
  hallLevel: number,
  discount: GoldPassDiscount,
  itemsMap: Record<number, VillageItemState>,
  metricMode: ProgressMetricMode
): VillageProgressSummary {
  const categories: Record<string, CategoryProgress> = {};
  const categoryWeightAccum: Record<
    string,
    {
      completedCost: number;
      totalCost: number;
      completedOreWeight: number;
      totalOreWeight: number;
    }
  > = {};

  for (const cat of categoriesOrder) {
    categories[cat] = {
      category: cat,
      completedLevels: 0,
      totalLevels: 0,
      completedTimeSeconds: 0,
      totalTimeSeconds: 0,
      percentByLevels: 100,
      percentByTime: 100,
      percent: 100,
      remainingTimeSeconds: 0,
      remainingCost: { gold: 0, elixir: 0, dark_elixir: 0 },
      maxedInstances: 0,
      totalInstances: 0,
    };
    categoryWeightAccum[cat] = {
      completedCost: 0,
      totalCost: 0,
      completedOreWeight: 0,
      totalOreWeight: 0,
    };
  }

  let overallCompleted = 0;
  let overallTotal = 0;
  let overallCompletedTime = 0;
  let overallTotalTime = 0;
  let overallTime = 0;
  let builderTimeSeconds = 0;
  let labTimeSeconds = 0;
  let petTimeSeconds = 0;
  const overallCost = { gold: 0, elixir: 0, dark_elixir: 0 };
  const buildingsRemainingCost = { gold: 0, elixir: 0, dark_elixir: 0 };
  let wallsRemainingCost = 0;
  const remainingOreOwned: OreCost = { shiny: 0, glowy: 0, starry: 0 };
  const remainingOreAll: OreCost = { shiny: 0, glowy: 0, starry: 0 };

  for (const entity of catalog) {
    const maxCount = getEntityMaxCount(entity, hallLevel);
    const maxLevel = getMaxLevelForTh(entity, hallLevel);
    if (maxCount === 0 || maxLevel === 0) continue;

    const itemState = itemsMap[entity.id];
    const stats = calculateEntityRemaining(
      entity,
      hallLevel,
      discount,
      itemState,
      metricMode
    );

    const catStats = categories[entity.category];
    catStats.completedLevels += stats.completedLevels;
    catStats.totalLevels += stats.totalLevels;
    catStats.completedTimeSeconds += stats.completedTimeSeconds;
    catStats.totalTimeSeconds += stats.totalTimeSeconds;
    catStats.remainingTimeSeconds += stats.remainingTimeSeconds;
    catStats.remainingCost.gold += stats.remainingCost.gold;
    catStats.remainingCost.elixir += stats.remainingCost.elixir;
    catStats.remainingCost.dark_elixir += stats.remainingCost.dark_elixir;
    catStats.maxedInstances += stats.maxedInstances;
    catStats.totalInstances += stats.totalInstances;

    const catAcc = categoryWeightAccum[entity.category];
    catAcc.completedCost += stats.completedCost;
    catAcc.totalCost += stats.totalCost;
    catAcc.completedOreWeight += stats.completedOreWeight;
    catAcc.totalOreWeight += stats.totalOreWeight;

    if (entity.category !== 'equipment') {
      overallCompleted += stats.completedLevels;
      overallTotal += stats.totalLevels;
      overallCompletedTime += stats.completedTimeSeconds;
      overallTotalTime += stats.totalTimeSeconds;
    }
    overallTime += stats.remainingTimeSeconds;

    if (entity.category === 'laboratory' || entity.category === 'bb_laboratory') {
      labTimeSeconds += stats.remainingTimeSeconds;
    } else if (entity.category === 'pets') {
      petTimeSeconds += stats.remainingTimeSeconds;
    } else if (entity.category !== 'equipment') {
      builderTimeSeconds += stats.remainingTimeSeconds;
    }

    overallCost.gold += stats.remainingCost.gold;
    overallCost.elixir += stats.remainingCost.elixir;
    overallCost.dark_elixir += stats.remainingCost.dark_elixir;

    if (entity.category === 'walls' || entity.category === 'bb_walls') {
      wallsRemainingCost += stats.remainingCost.gold + stats.remainingCost.elixir;
    } else {
      buildingsRemainingCost.gold += stats.remainingCost.gold;
      buildingsRemainingCost.elixir += stats.remainingCost.elixir;
      buildingsRemainingCost.dark_elixir += stats.remainingCost.dark_elixir;
    }

    if (entity.category === 'equipment') {
      remainingOreAll.shiny += stats.remainingOre.shiny;
      remainingOreAll.glowy += stats.remainingOre.glowy;
      remainingOreAll.starry += stats.remainingOre.starry;

      const currentLvl = itemState?.levels?.[0] ?? 0;
      if (currentLvl >= 1) {
        remainingOreOwned.shiny += stats.remainingOre.shiny;
        remainingOreOwned.glowy += stats.remainingOre.glowy;
        remainingOreOwned.starry += stats.remainingOre.starry;
      }
    }
  }

  for (const cat of categoriesOrder) {
    const c = categories[cat];
    const acc = categoryWeightAccum[cat];
    c.percentByLevels =
      c.totalLevels > 0 ? (c.completedLevels / c.totalLevels) * 100 : 100;
    c.percentByTime =
      c.totalTimeSeconds > 0
        ? (c.completedTimeSeconds / c.totalTimeSeconds) * 100
        : acc.totalCost > 0
        ? (acc.completedCost / acc.totalCost) * 100
        : acc.totalOreWeight > 0
        ? (acc.completedOreWeight / acc.totalOreWeight) * 100
        : c.percentByLevels;
    c.percent = metricMode === 'levels' ? c.percentByLevels : c.percentByTime;
  }

  const overallPercentByLevels =
    overallTotal > 0 ? (overallCompleted / overallTotal) * 100 : 100;
  const overallPercentByTime =
    overallTotalTime > 0
      ? (overallCompletedTime / overallTotalTime) * 100
      : overallPercentByLevels;

  return {
    metricMode,
    overallPercent:
      metricMode === 'levels' ? overallPercentByLevels : overallPercentByTime,
    overallPercentByLevels,
    overallPercentByTime,
    completedLevels: overallCompleted,
    totalLevels: overallTotal,
    completedTimeSeconds: overallCompletedTime,
    totalTimeSeconds: overallTotalTime,
    remainingTimeSeconds: overallTime,
    builderTimeSeconds,
    labTimeSeconds,
    petTimeSeconds,
    remainingCost: overallCost,
    buildingsRemainingCost,
    wallsRemainingCost,
    remainingOreOwned,
    remainingOreAll,
    categories,
  };
}

/**
 * Calculates complete Home Village or Builder Base progress.
 * Pass `targetHallLevel` (e.g. MAX_TH = 19 or MAX_BH = 10) to calculate Full Max progress.
 */
export function calculateVillageProgress(
  village: VillageProfile,
  mode: VillageMode = 'home',
  targetHallLevel?: number,
  metricMode: ProgressMetricMode = 'time'
): VillageProgressSummary {
  if (mode === 'builder') {
    const effectiveBh =
      typeof targetHallLevel === 'number'
        ? Math.max(MIN_BH, Math.min(MAX_BH, Math.floor(targetHallLevel)))
        : village.builderHallLevel;
    // Gold Pass cost/time boost does not apply to Builder Base upgrades here
    return calculateProgressForSet(
      BUILDER_CATALOG,
      BUILDER_CATEGORIES_ORDER,
      effectiveBh,
      0,
      village.builderItems ?? {},
      metricMode
    );
  }

  const effectiveTh =
    typeof targetHallLevel === 'number'
      ? Math.max(MIN_TH, Math.min(MAX_TH, Math.floor(targetHallLevel)))
      : village.townHallLevel;

  return calculateProgressForSet(
    CATALOG,
    CATEGORIES_ORDER,
    effectiveTh,
    village.goldPassDiscount,
    village.items ?? {},
    metricMode
  );
}

/**
 * Extracts all currently active upgrade timers for Home Village or Builder Base,
 * subtracting time elapsed since the JSON export timestamp.
 */
export function getActiveUpgrades(
  village: VillageProfile,
  mode: VillageMode,
  nowSeconds = Math.floor(Date.now() / 1000)
): ActiveUpgradeEntry[] {
  const isBuilder = mode === 'builder';
  const catalog = isBuilder ? BUILDER_CATALOG : CATALOG;
  const hallLevel = isBuilder ? village.builderHallLevel : village.townHallLevel;
  const itemsMap = isBuilder ? village.builderItems ?? {} : village.items ?? {};
  const exportTs = village.exportTimestamp;
  const elapsed =
    typeof exportTs === 'number' && exportTs > 0
      ? Math.max(0, nowSeconds - exportTs)
      : 0;

  const entries: ActiveUpgradeEntry[] = [];

  for (const entity of catalog) {
    const state = itemsMap[entity.id];
    if (!state?.timers || state.timers.length === 0) continue;

    const maxCount = getEntityMaxCount(entity, hallLevel);
    const maxLevel = getMaxLevelForTh(entity, hallLevel);
    if (maxCount === 0 || maxLevel === 0) continue;

    const queue: ActiveUpgradeEntry['queue'] =
      entity.category === 'laboratory' || entity.category === 'bb_laboratory'
        ? 'laboratory'
        : entity.category === 'pets'
        ? 'pet_house'
        : 'builder';

    for (let i = 0; i < Math.min(maxCount, state.timers.length); i++) {
      const rawTimer = state.timers[i];
      if (!rawTimer || rawTimer <= 0) continue;

      const remainingSeconds = Math.max(0, rawTimer - elapsed);
      const fromLevel = state.levels[i] ?? 0;
      const toLevel = Math.min(maxLevel, fromLevel + 1);
      const finishTimestampMs =
        (typeof exportTs === 'number' && exportTs > 0
          ? exportTs + rawTimer
          : nowSeconds + remainingSeconds) * 1000;

      entries.push({
        entity,
        instanceIndex: i,
        totalInstances: maxCount,
        fromLevel,
        toLevel,
        remainingSeconds,
        finishTimestampMs,
        queue,
      });
    }
  }

  return entries.sort((a, b) => a.remainingSeconds - b.remainingSeconds);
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
