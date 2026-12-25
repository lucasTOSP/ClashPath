import { describe, expect, it } from 'vitest';
import { createFreshSampleExport } from '../../data/sampleExport';
import { parseOfficialGameExport } from '../jsonImportParser';
import {
  autoFillPlannerByPriority,
  buildPlannerSchedule,
  enqueueUpgradeStep,
  getGroupedPendingPlannerItems,
  pruneCompletedPlannedItems,
} from '../plannerEngine';
import { createVillageProfile } from '../storage';
import { getEntityPriorityTier, getPrioritySortWeight } from '../upgradePriority';
import { BUILDER_CATALOG_BY_ID } from '../../data/builderCatalog';
import { CATALOG_BY_ID } from '../../data/catalog';

describe('plannerEngine & upgradePriority', () => {
  it('follows item-by-item competitive meta across Home Village and Builder Base (Pre/Post B.O.B.)', () => {
    // Home Village: Offense P1 > Storages P2 > Key/Splash Defenses P3 > Standard Defenses & Mines/Collectors P4
    expect(getEntityPriorityTier(CATALOG_BY_ID[1000007])).toBe(1); // Laboratory
    expect(getEntityPriorityTier(CATALOG_BY_ID[1000000])).toBe(1); // Army Camp
    expect(getEntityPriorityTier(CATALOG_BY_ID[1000005])).toBe(2); // Gold Storage
    expect(getEntityPriorityTier(CATALOG_BY_ID[1000004])).toBe(4); // Gold Mine below Key Defenses
    expect(getEntityPriorityTier(CATALOG_BY_ID[1000027])).toBe(3); // Inferno Tower
    expect(getEntityPriorityTier(CATALOG_BY_ID[1000015])).toBe(3); // Armed Builder's Hut
    expect(getEntityPriorityTier(CATALOG_BY_ID[1000028])).toBe(3); // Air Sweeper
    expect(getEntityPriorityTier(CATALOG_BY_ID[1000011])).toBe(3); // Wizard Tower
    expect(getEntityPriorityTier(CATALOG_BY_ID[1000032])).toBe(3); // Bomb Tower
    expect(getEntityPriorityTier(CATALOG_BY_ID[1000008])).toBe(4); // Cannon

    // Fine item-by-item order checks
    expect(getPrioritySortWeight(CATALOG_BY_ID[1000007])).toBeLessThan(
      getPrioritySortWeight(CATALOG_BY_ID[1000014])
    ); // Lab before Clan Castle
    expect(getPrioritySortWeight(CATALOG_BY_ID[1000027])).toBeLessThan(
      getPrioritySortWeight(CATALOG_BY_ID[1000004])
    ); // Inferno Tower before Gold Mine

    // Builder Base: Pre-B.O.B. prioritizes Multi-Mortar (P1); Post-B.O.B. promotes Gem Mine & Clock Tower (P1)
    expect(
      getEntityPriorityTier(BUILDER_CATALOG_BY_ID[1000045], { bobUnlocked: false })
    ).toBe(1); // Multi-Mortar P1 pre-B.O.B.
    expect(
      getEntityPriorityTier(BUILDER_CATALOG_BY_ID[1000045], { bobUnlocked: true })
    ).toBe(3); // Multi-Mortar P3 post-B.O.B.
    expect(
      getEntityPriorityTier(BUILDER_CATALOG_BY_ID[1000058], { bobUnlocked: false })
    ).toBe(2); // Gem Mine P2 pre-B.O.B.
    expect(
      getEntityPriorityTier(BUILDER_CATALOG_BY_ID[1000058], { bobUnlocked: true })
    ).toBe(1); // Gem Mine P1 post-B.O.B.
    expect(
      getEntityPriorityTier(BUILDER_CATALOG_BY_ID[1000039], { bobUnlocked: true })
    ).toBe(1); // Clock Tower P1 post-B.O.B.
    expect(
      getEntityPriorityTier(BUILDER_CATALOG_BY_ID[1000037], { bobUnlocked: true })
    ).toBe(4); // BB Gold Mine P4
  });

  it('seeds live JSON timers first and schedules auto-filled priority items across parallel builder lanes', () => {
    const parsed = parseOfficialGameExport(createFreshSampleExport(), 'pt-BR');
    const village = {
      ...createVillageProfile('Planner Test', parsed.townHallLevel, parsed.builderHallLevel),
      exportTimestamp: parsed.exportTimestamp,
      items: parsed.items,
      builderItems: parsed.builderItems,
      helpers: parsed.helpers,
      homeBuilders: 5 as const,
    };

    const filled = autoFillPlannerByPriority(village, 'home', [], 8, 2, 0);
    expect(filled.length).toBeGreaterThan(0);

    const villageWithPlan = {
      ...village,
      plannedUpgrades: { home: filled, builder: [] },
    };

    const nowMs = parsed.exportTimestamp * 1000;
    const schedule = buildPlannerSchedule(villageWithPlan, 'home', nowMs);

    expect(schedule.lanes.filter((l) => l.lane === 'builder')).toHaveLength(5);
    expect(schedule.totalPlannedCount).toBe(filled.length);
    expect(schedule.totalEndMs).toBeGreaterThan(nowMs);

    // At least one live active block should exist from the sample export
    const liveBlocks = schedule.lanes.flatMap((l) =>
      l.blocks.filter((b) => b.isLiveActive)
    );
    expect(liveBlocks.length).toBeGreaterThan(0);
  });

  it('prunes already-completed items after a village updates', () => {
    const village = createVillageProfile('Prune Test', 10, 5);
    village.items[1000008] = { entityId: 1000008, levels: [13, 12, 12, 12, 12] };

    const pruned = pruneCompletedPlannedItems(village, 'home', [
      { id: 'done', entityId: 1000008, instanceIndex: 0, targetLevel: 13, lane: 'builder' },
      { id: 'pending', entityId: 1000008, instanceIndex: 1, targetLevel: 13, lane: 'builder' },
    ]);

    expect(pruned).toHaveLength(1);
    expect(pruned[0].id).toBe('pending');
  });

  it('groups ONLY identical buildings at the SAME level with a reactive counter and separates higher levels', () => {
    const v = createVillageProfile('Grouped Picker Test', 10, 5);
    // TH10 has 6 Cannons (max Lv 13): 1 at Lv 11 (2 levels left: 12 & 13) and 5 at Lv 12 (1 level left: 13)
    v.items[1000008] = {
      entityId: 1000008,
      levels: [11, 12, 12, 12, 12, 12],
    };

    const groupsBefore = getGroupedPendingPlannerItems(v, 'home', []);
    const cannonGroups = groupsBefore.filter((g) => g.entity.id === 1000008);
    expect(cannonGroups).toHaveLength(2);

    // Group 1: 1x Cannon Lv 11 -> 12 (+1 higher level: 12 -> 13)
    expect(cannonGroups[0].primaryStep.fromLevel).toBe(11);
    expect(cannonGroups[0].primaryStep.targetLevel).toBe(12);
    expect(cannonGroups[0].primaryStep.count).toBe(1);
    expect(cannonGroups[0].higherSteps).toHaveLength(1);
    expect(cannonGroups[0].higherSteps[0].targetLevel).toBe(13);
    expect(cannonGroups[0].higherSteps[0].count).toBe(1);

    // Group 2: 5x Cannon Lv 12 -> 13 (no higher levels)
    expect(cannonGroups[1].primaryStep.fromLevel).toBe(12);
    expect(cannonGroups[1].primaryStep.targetLevel).toBe(13);
    expect(cannonGroups[1].primaryStep.count).toBe(5);
    expect(cannonGroups[1].higherSteps).toHaveLength(0);

    // Enqueue Lv 11->12 for instance 0: merges into Lv 12->13 group (now 6x total!)
    const afterStep1 = enqueueUpgradeStep(v, 'home', [], 1000008, 0, 12, 'builder');
    expect(afterStep1).toHaveLength(1);
    const groupsAfter1 = getGroupedPendingPlannerItems(v, 'home', afterStep1);
    const cannonAfter1 = groupsAfter1.filter((g) => g.entity.id === 1000008);
    expect(cannonAfter1).toHaveLength(1);
    expect(cannonAfter1[0].primaryStep.targetLevel).toBe(13);
    expect(cannonAfter1[0].primaryStep.count).toBe(6);
    expect(cannonAfter1[0].higherSteps).toHaveLength(0);

    // Enqueue all 6 remaining Lv 12->13 upgrades: Cannon disappears completely from pending
    let planned = afterStep1;
    for (let idx = 0; idx < 6; idx++) {
      planned = enqueueUpgradeStep(v, 'home', planned, 1000008, idx, 13, 'builder');
    }
    const groupsAfterAll = getGroupedPendingPlannerItems(v, 'home', planned);
    expect(groupsAfterAll.find((g) => g.entity.id === 1000008)).toBeUndefined();
    // Main tracker items remain untouched
    expect(v.items[1000008].levels).toEqual([11, 12, 12, 12, 12, 12]);
  });
});
