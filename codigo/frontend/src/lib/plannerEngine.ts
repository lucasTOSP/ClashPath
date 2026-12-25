import {
  BUILDER_CATALOG,
  BUILDER_CATALOG_BY_ID,
  getMaxCountForBh,
} from '../data/builderCatalog';
import {
  CATALOG,
  CATALOG_BY_ID,
  getMaxCountForTh,
  getMaxLevelForTh,
} from '../data/catalog';
import {
  EntityDefinition,
  PlannedUpgradeItem,
  PlannerLane,
  ResourceType,
  UpgradePriorityTier,
  VillageMode,
  VillageProfile,
} from '../types/game';
import {
  applyGoldPassDiscount,
  calculateBobProgress,
  getActiveUpgrades,
  getNormalizedInstanceLevels,
} from './progressCalculator';
import {
  getEntityPlannerLane,
  getEntityPriorityTier,
  getPrioritySortWeight,
  getRecommendedNextUpgrades,
} from './upgradePriority';

export interface ScheduledBlock {
  id: string;
  entity: EntityDefinition;
  instanceIndex: number;
  fromLevel: number;
  toLevel: number;
  lane: PlannerLane;
  /** 0..N-1 for builder lane, 0 for lab & pet_house */
  slotIndex: number;
  startMs: number;
  endMs: number;
  durationSeconds: number;
  cost: number;
  resource: ResourceType;
  isLiveActive: boolean;
  plannedItemId?: string;
}

export interface TimelineLaneRow {
  key: string;
  lane: PlannerLane;
  slotIndex: number;
  blocks: ScheduledBlock[];
  endMs: number;
}

export interface PlannerSchedule {
  nowMs: number;
  totalEndMs: number;
  lanes: TimelineLaneRow[];
  totalPlannedCount: number;
  totalPlannedCost: Record<ResourceType, number>;
  /** Dates (YYYY-MM-DD) where 2+ upgrades start on the same day with high combined cost */
  busyStartDays: Array<{ dateKey: string; count: number }>;
}

export interface PendingLevelStep {
  fromLevel: number;
  targetLevel: number;
  /** Instance indices still needing targetLevel (not live-active and not queued), ordered with ready-now instances first */
  availableInstanceIndices: number[];
  count: number;
  buildTimeSeconds: number;
  cost: number;
  resource: ResourceType;
}

export interface GroupedPendingEntity {
  /** Unique key combining entityId and current effective level (e.g. "12000005:8") */
  key: string;
  entity: EntityDefinition;
  lane: PlannerLane;
  tier: UpgradePriorityTier;
  primaryStep: PendingLevelStep;
  higherSteps: PendingLevelStep[];
  /** Total remaining unqueued upgrade steps for the instances in this level group */
  totalRemainingUpgrades: number;
}

function getEntityById(
  entityId: number,
  mode: VillageMode
): EntityDefinition | undefined {
  return mode === 'builder'
    ? BUILDER_CATALOG_BY_ID[entityId]
    : CATALOG_BY_ID[entityId];
}

function getUpgradeSpec(
  entity: EntityDefinition,
  targetLevel: number,
  mode: VillageMode,
  village: VillageProfile
): { durationSeconds: number; cost: number; resource: ResourceType } | null {
  const spec = entity.levels.find((l) => l.level === targetLevel);
  if (!spec || spec.buildTimeSeconds <= 0) return null;

  const discount = mode === 'builder' ? 0 : village.goldPassDiscount;
  let durationSeconds = applyGoldPassDiscount(spec.buildTimeSeconds, discount);

  // Reflect daily helper boost on planned durations (Builder's Apprentice / Lab Assistant)
  if (mode === 'home') {
    const lane: PlannerLane =
      entity.category === 'laboratory'
        ? 'laboratory'
        : entity.category === 'pets'
        ? 'pet_house'
        : 'builder';
    if (lane === 'laboratory' && (village.helpers?.labAssistant ?? 0) > 0) {
      const bonus = village.helpers!.labAssistant;
      durationSeconds = Math.ceil((durationSeconds * 24) / (24 + bonus));
    }
  }

  return {
    durationSeconds,
    cost: applyGoldPassDiscount(spec.cost, discount),
    resource: spec.resource,
  };
}

/**
 * Removes planned items that are already completed or invalid for the current TH/BH.
 */
export function pruneCompletedPlannedItems(
  village: VillageProfile,
  mode: VillageMode,
  planned: PlannedUpgradeItem[]
): PlannedUpgradeItem[] {
  const isBuilder = mode === 'builder';
  const hallLevel = isBuilder ? village.builderHallLevel : village.townHallLevel;
  const itemsMap = isBuilder ? village.builderItems ?? {} : village.items ?? {};

  return planned.filter((item) => {
    const entity = getEntityById(item.entityId, mode);
    if (!entity) return false;
    const maxLevel = getMaxLevelForTh(entity, hallLevel);
    if (maxLevel === 0 || item.targetLevel > maxLevel) return false;
    const levels = getNormalizedInstanceLevels(
      entity,
      hallLevel,
      itemsMap[entity.id]
    );
    if (item.instanceIndex >= levels.length) return false;
    return levels[item.instanceIndex] < item.targetLevel;
  });
}

/**
 * Computes the complete visual Gantt timeline for Builders, Laboratory, and Pet House,
 * anchored on live active JSON timers and scheduling planned upgrades sequentially.
 */
export function buildPlannerSchedule(
  village: VillageProfile,
  mode: VillageMode,
  nowMs = Date.now()
): PlannerSchedule {
  const isBuilder = mode === 'builder';
  const builderCount = isBuilder
    ? village.builderBaseBuilders
    : village.homeBuilders;
  const hallLevel = isBuilder ? village.builderHallLevel : village.townHallLevel;
  const itemsMap = isBuilder ? village.builderItems ?? {} : village.items ?? {};
  const nowSeconds = Math.floor(nowMs / 1000);

  // Initialize lanes
  const lanes: TimelineLaneRow[] = [];
  for (let i = 0; i < builderCount; i++) {
    lanes.push({
      key: `builder-${i}`,
      lane: 'builder',
      slotIndex: i,
      blocks: [],
      endMs: nowMs,
    });
  }

  const labLane: TimelineLaneRow = {
    key: 'laboratory-0',
    lane: 'laboratory',
    slotIndex: 0,
    blocks: [],
    endMs: nowMs,
  };
  lanes.push(labLane);

  const hasPets = !isBuilder && hallLevel >= 14;
  const petLane: TimelineLaneRow | null = hasPets
    ? {
        key: 'pet_house-0',
        lane: 'pet_house',
        slotIndex: 0,
        blocks: [],
        endMs: nowMs,
      }
    : null;
  if (petLane) lanes.push(petLane);

  // 1. Seed live active timers from imported JSON
  const activeUpgrades = getActiveUpgrades(village, mode, nowSeconds).filter(
    (u) => u.remainingSeconds > 0
  );
  const liveKeys = new Set<string>();
  const instanceReadyAtMs = new Map<string, number>();
  const simulatedLevel = new Map<string, number>();
  let nextBuilderSlot = 0;

  for (const active of activeUpgrades) {
    const key = `${active.entity.id}:${active.instanceIndex}:${active.toLevel}`;
    liveKeys.add(key);

    let targetLane: TimelineLaneRow | null = null;
    if (active.queue === 'laboratory') {
      targetLane = labLane;
    } else if (active.queue === 'pet_house') {
      targetLane = petLane;
    } else {
      const slot = Math.min(nextBuilderSlot, builderCount - 1);
      targetLane = lanes[slot];
      nextBuilderSlot++;
    }

    if (!targetLane) continue;
    const startMs = Math.max(nowMs, targetLane.endMs);
    const endMs = startMs + active.remainingSeconds * 1000;

    targetLane.blocks.push({
      id: `live-${active.entity.id}-${active.instanceIndex}`,
      entity: active.entity,
      instanceIndex: active.instanceIndex,
      fromLevel: active.fromLevel,
      toLevel: active.toLevel,
      lane: active.queue,
      slotIndex: targetLane.slotIndex,
      startMs,
      endMs,
      durationSeconds: active.remainingSeconds,
      cost: 0,
      resource: 'gold',
      isLiveActive: true,
    });
    targetLane.endMs = endMs;

    const instKey = `${active.entity.id}:${active.instanceIndex}`;
    instanceReadyAtMs.set(instKey, endMs);
    simulatedLevel.set(instKey, active.toLevel);
  }

  // 2. Schedule user-planned upgrades
  const rawPlanned = isBuilder
    ? village.plannedUpgrades?.builder ?? []
    : village.plannedUpgrades?.home ?? [];
  const validPlanned = pruneCompletedPlannedItems(village, mode, rawPlanned);

  const totalPlannedCost: Record<ResourceType, number> = {
    gold: 0,
    elixir: 0,
    dark_elixir: 0,
  };
  let totalPlannedCount = 0;
  const startsPerDay = new Map<string, number>();

  for (const item of validPlanned) {
    const entity = getEntityById(item.entityId, mode);
    if (!entity) continue;

    const liveKey = `${item.entityId}:${item.instanceIndex}:${item.targetLevel}`;
    if (liveKeys.has(liveKey)) continue;

    const spec = getUpgradeSpec(entity, item.targetLevel, mode, village);
    if (!spec) continue;

    const instKey = `${item.entityId}:${item.instanceIndex}`;
    const baseLevels = getNormalizedInstanceLevels(
      entity,
      hallLevel,
      itemsMap[entity.id]
    );
    const currentSimLvl =
      simulatedLevel.get(instKey) ?? baseLevels[item.instanceIndex] ?? 0;

    // Ensure sequential level if the same instance is queued multiple times
    const effectiveToLevel = Math.max(item.targetLevel, currentSimLvl + 1);
    const maxLevel = getMaxLevelForTh(entity, hallLevel);
    if (effectiveToLevel > maxLevel) continue;

    const effectiveSpec =
      effectiveToLevel === item.targetLevel
        ? spec
        : getUpgradeSpec(entity, effectiveToLevel, mode, village);
    if (!effectiveSpec) continue;

    const minInstanceStart = instanceReadyAtMs.get(instKey) ?? nowMs;

    let targetLane: TimelineLaneRow | null = null;
    if (item.lane === 'laboratory') {
      targetLane = labLane;
    } else if (item.lane === 'pet_house') {
      targetLane = petLane;
    } else {
      // Pick explicit builder slot or earliest-free builder lane respecting instance readiness
      if (
        typeof item.builderSlot === 'number' &&
        item.builderSlot >= 0 &&
        item.builderSlot < builderCount
      ) {
        targetLane = lanes[item.builderSlot];
      } else {
        let best = lanes[0];
        for (let i = 1; i < builderCount; i++) {
          const bestStart = Math.max(best.endMs, minInstanceStart);
          const candStart = Math.max(lanes[i].endMs, minInstanceStart);
          if (candStart < bestStart) best = lanes[i];
        }
        targetLane = best;
      }
    }

    if (!targetLane) continue;

    const startMs = Math.max(nowMs, targetLane.endMs, minInstanceStart);
    const endMs = startMs + effectiveSpec.durationSeconds * 1000;

    targetLane.blocks.push({
      id: `plan-${item.id}`,
      entity,
      instanceIndex: item.instanceIndex,
      fromLevel: effectiveToLevel - 1,
      toLevel: effectiveToLevel,
      lane: item.lane,
      slotIndex: targetLane.slotIndex,
      startMs,
      endMs,
      durationSeconds: effectiveSpec.durationSeconds,
      cost: effectiveSpec.cost,
      resource: effectiveSpec.resource,
      isLiveActive: false,
      plannedItemId: item.id,
    });
    targetLane.endMs = endMs;
    instanceReadyAtMs.set(instKey, endMs);
    simulatedLevel.set(instKey, effectiveToLevel);

    totalPlannedCount++;
    totalPlannedCost[effectiveSpec.resource] += effectiveSpec.cost;

    const d = new Date(startMs);
    const dayKey = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(
      2,
      '0'
    )}-${String(d.getDate()).padStart(2, '0')}`;
    startsPerDay.set(dayKey, (startsPerDay.get(dayKey) ?? 0) + 1);
  }

  let totalEndMs = nowMs;
  for (const lane of lanes) {
    if (lane.endMs > totalEndMs) totalEndMs = lane.endMs;
  }

  const busyStartDays = Array.from(startsPerDay.entries())
    .filter(([, count]) => count >= 2)
    .map(([dateKey, count]) => ({ dateKey, count }));

  return {
    nowMs,
    totalEndMs,
    lanes,
    totalPlannedCount,
    totalPlannedCost,
    busyStartDays,
  };
}

/**
 * Auto-fills the planner queue with the highest-priority pending upgrades
 * across Builders, Laboratory, and Pets without duplicating active or existing entries.
 */
export function autoFillPlannerByPriority(
  village: VillageProfile,
  mode: VillageMode,
  existingPlanned: PlannedUpgradeItem[],
  maxBuilderItems = 10,
  maxLabItems = 3,
  maxPetItems = 2
): PlannedUpgradeItem[] {
  const cleaned = pruneCompletedPlannedItems(village, mode, existingPlanned);
  const existingKeys = new Set(
    cleaned.map((p) => `${p.entityId}:${p.instanceIndex}:${p.targetLevel}`)
  );

  const active = getActiveUpgrades(village, mode).filter(
    (u) => u.remainingSeconds > 0
  );
  for (const u of active) {
    existingKeys.add(`${u.entity.id}:${u.instanceIndex}:${u.toLevel}`);
  }

  const candidates = getRecommendedNextUpgrades(village, mode, 120);
  const added: PlannedUpgradeItem[] = [];
  let builderAdded = 0;
  let labAdded = 0;
  let petAdded = 0;

  for (const c of candidates) {
    const key = `${c.entity.id}:${c.instanceIndex}:${c.targetLevel}`;
    if (existingKeys.has(key)) continue;

    if (c.lane === 'builder') {
      if (builderAdded >= maxBuilderItems) continue;
      builderAdded++;
    } else if (c.lane === 'laboratory') {
      if (labAdded >= maxLabItems) continue;
      labAdded++;
    } else if (c.lane === 'pet_house') {
      if (petAdded >= maxPetItems) continue;
      petAdded++;
    }

    existingKeys.add(key);
    added.push({
      id: `auto_${c.entity.id}_${c.instanceIndex}_${c.targetLevel}_${Date.now()}_${added.length}`,
      entityId: c.entity.id,
      instanceIndex: c.instanceIndex,
      targetLevel: c.targetLevel,
      lane: c.lane,
    });
  }

  return [...cleaned, ...added];
}

/**
 * Computes grouped pending upgrades for the Planner picker, reactively excluding
 * upgrades that are already live-upgrading or queued.
 *
 * - Groups ONLY identical buildings/items that share the EXACT SAME current effective level
 *   (e.g. 1x Air Bomb Lv. 3 and 6x Air Bomb Lv. 8 appear as two separate cards with 1x and 6x).
 * - When a group has multiple levels left before TH/BH max, `higherSteps` contains those
 *   higher levels so the UI highlights the card and offers a toggle to reveal/queue them.
 */
export function getGroupedPendingPlannerItems(
  village: VillageProfile,
  mode: VillageMode,
  existingPlanned: PlannedUpgradeItem[],
  nowSeconds = Math.floor(Date.now() / 1000)
): GroupedPendingEntity[] {
  const isBuilder = mode === 'builder';
  const catalog = isBuilder ? BUILDER_CATALOG : CATALOG;
  const hallLevel = isBuilder ? village.builderHallLevel : village.townHallLevel;
  const itemsMap = isBuilder ? village.builderItems ?? {} : village.items ?? {};
  const priorityOptions = {
    bobUnlocked: isBuilder ? calculateBobProgress(village).isUnlocked : false,
  };

  const cleanedPlanned = pruneCompletedPlannedItems(
    village,
    mode,
    existingPlanned
  );

  // Track highest scheduled level (live active OR queued in planner) per instance
  const maxScheduledLevelPerInstance = new Map<string, number>();

  const registerScheduled = (
    entityId: number,
    instanceIndex: number,
    targetLevel: number
  ) => {
    const instKey = `${entityId}:${instanceIndex}`;
    const prev = maxScheduledLevelPerInstance.get(instKey) ?? 0;
    if (targetLevel > prev) maxScheduledLevelPerInstance.set(instKey, targetLevel);
  };

  for (const active of getActiveUpgrades(village, mode, nowSeconds)) {
    if (active.remainingSeconds > 0) {
      registerScheduled(active.entity.id, active.instanceIndex, active.toLevel);
    }
  }
  for (const p of cleanedPlanned) {
    registerScheduled(p.entityId, p.instanceIndex, p.targetLevel);
  }

  const groups: GroupedPendingEntity[] = [];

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

    // Group instances of this entity strictly by their current effective level
    const instancesByEffectiveLevel = new Map<number, number[]>();
    for (let idx = 0; idx < levels.length; idx++) {
      const curLvl = levels[idx];
      const scheduledLvl =
        maxScheduledLevelPerInstance.get(`${entity.id}:${idx}`) ?? 0;
      const effectiveLvl = Math.max(curLvl, scheduledLvl);
      if (effectiveLvl >= maxLevel) continue;

      const list = instancesByEffectiveLevel.get(effectiveLvl) ?? [];
      list.push(idx);
      instancesByEffectiveLevel.set(effectiveLvl, list);
    }

    const sortedEffectiveLevels = Array.from(
      instancesByEffectiveLevel.keys()
    ).sort((a, b) => a - b);

    for (const effectiveLvl of sortedEffectiveLevels) {
      const instanceIndices = instancesByEffectiveLevel.get(effectiveLvl)!;
      const steps: PendingLevelStep[] = [];

      for (let targetLevel = effectiveLvl + 1; targetLevel <= maxLevel; targetLevel++) {
        const spec = getUpgradeSpec(entity, targetLevel, mode, village);
        if (!spec) continue;
        steps.push({
          fromLevel: targetLevel - 1,
          targetLevel,
          availableInstanceIndices: instanceIndices,
          count: instanceIndices.length,
          buildTimeSeconds: spec.durationSeconds,
          cost: spec.cost,
          resource: spec.resource,
        });
      }

      if (steps.length === 0) continue;

      groups.push({
        key: `${entity.id}:${effectiveLvl}`,
        entity,
        lane,
        tier,
        primaryStep: steps[0],
        higherSteps: steps.slice(1),
        totalRemainingUpgrades: steps.length * instanceIndices.length,
      });
    }
  }

  groups.sort((a, b) => {
    const wa = getPrioritySortWeight(a.entity, priorityOptions);
    const wb = getPrioritySortWeight(b.entity, priorityOptions);
    if (wa !== wb) return wa - wb;
    if (a.entity.id === b.entity.id) {
      return a.primaryStep.fromLevel - b.primaryStep.fromLevel;
    }
    if (a.primaryStep.fromLevel !== b.primaryStep.fromLevel) {
      return a.primaryStep.fromLevel - b.primaryStep.fromLevel;
    }
    return a.primaryStep.buildTimeSeconds - b.primaryStep.buildTimeSeconds;
  });

  return groups;
}

/**
 * Builds the PlannedUpgradeItem(s) needed to enqueue `targetLevel` for `instanceIndex`,
 * automatically including any missing intermediate prerequisite levels so the Gantt chain
 * remains valid in-game.
 */
export function enqueueUpgradeStep(
  village: VillageProfile,
  mode: VillageMode,
  existingPlanned: PlannedUpgradeItem[],
  entityId: number,
  instanceIndex: number,
  targetLevel: number,
  lane: PlannerLane,
  nowSeconds = Math.floor(Date.now() / 1000)
): PlannedUpgradeItem[] {
  const isBuilder = mode === 'builder';
  const hallLevel = isBuilder ? village.builderHallLevel : village.townHallLevel;
  const itemsMap = isBuilder ? village.builderItems ?? {} : village.items ?? {};
  const entity = getEntityById(entityId, mode);
  if (!entity) return existingPlanned;

  const levels = getNormalizedInstanceLevels(
    entity,
    hallLevel,
    itemsMap[entityId]
  );
  const currentLvl = levels[instanceIndex] ?? 0;
  if (currentLvl >= targetLevel) return existingPlanned;

  const alreadyScheduled = new Set<number>();
  for (const active of getActiveUpgrades(village, mode, nowSeconds)) {
    if (
      active.remainingSeconds > 0 &&
      active.entity.id === entityId &&
      active.instanceIndex === instanceIndex
    ) {
      alreadyScheduled.add(active.toLevel);
    }
  }
  for (const p of existingPlanned) {
    if (p.entityId === entityId && p.instanceIndex === instanceIndex) {
      alreadyScheduled.add(p.targetLevel);
    }
  }

  const toAdd: PlannedUpgradeItem[] = [];
  for (let lvl = currentLvl + 1; lvl <= targetLevel; lvl++) {
    if (alreadyScheduled.has(lvl)) continue;
    toAdd.push({
      id: `plan_${entityId}_${instanceIndex}_${lvl}_${Date.now()}_${toAdd.length}`,
      entityId,
      instanceIndex,
      targetLevel: lvl,
      lane,
    });
  }

  return toAdd.length > 0 ? [...existingPlanned, ...toAdd] : existingPlanned;
}
