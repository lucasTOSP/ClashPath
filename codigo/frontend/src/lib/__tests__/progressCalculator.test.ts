import { describe, expect, it } from 'vitest';
import {
  BUILDER_CATALOG,
  BUILDER_CATALOG_BY_ID,
  MAX_BH,
  getMaxCountForBh,
} from '../../data/builderCatalog';
import {
  CATALOG,
  CATALOG_BY_ID,
  MAX_TH,
  getMaxCountForTh,
  getMaxLevelForTh,
} from '../../data/catalog';
import { SAMPLE_TH11_EXPORT } from '../../data/sampleExport';
import { formatEstimatedDate } from '../formatters';
import { parseOfficialGameExport } from '../jsonImportParser';
import {
  applyGoldPassDiscount,
  calculateBobProgress,
  calculateEntityRemaining,
  calculateVillageProgress,
  estimateEffectiveBuilderTimeSeconds,
  estimateEffectiveLabTimeSeconds,
  getActiveUpgrades,
  getNextUpgradeInfo,
} from '../progressCalculator';
import { createVillageProfile } from '../storage';
import { VillageItemState, VillageProfile } from '../../types/game';

describe('progressCalculator', () => {
  it('supports up to TH19 with accurate hero, wall, lab, and pet caps', () => {
    expect(MAX_TH).toBe(19);
    // Barbarian King & Archer Queen max 115 at TH19
    expect(getMaxLevelForTh(CATALOG_BY_ID[28000000], 19)).toBe(115);
    expect(getMaxLevelForTh(CATALOG_BY_ID[28000001], 19)).toBe(115);
    // Minion Prince unlocks TH9 (10) -> TH19 (100)
    expect(getMaxCountForTh(CATALOG_BY_ID[28000006], 8)).toBe(0);
    expect(getMaxLevelForTh(CATALOG_BY_ID[28000006], 9)).toBe(10);
    expect(getMaxLevelForTh(CATALOG_BY_ID[28000006], 19)).toBe(100);
    // Dragon Duke unlocks TH15 (10) -> TH19 (30)
    expect(getMaxCountForTh(CATALOG_BY_ID[28000007], 14)).toBe(0);
    expect(getMaxLevelForTh(CATALOG_BY_ID[28000007], 15)).toBe(10);
    expect(getMaxLevelForTh(CATALOG_BY_ID[28000007], 19)).toBe(30);
    // Walls: 350 segments & Lv 20 at TH19
    expect(getMaxCountForTh(CATALOG_BY_ID[1000010], 19)).toBe(350);
    expect(getMaxLevelForTh(CATALOG_BY_ID[1000010], 19)).toBe(20);
    // Laboratory Lv 17, Hero Hall Lv 13, Clan Castle Lv 15 at TH19
    expect(getMaxLevelForTh(CATALOG_BY_ID[1000007], 19)).toBe(17);
    expect(getMaxLevelForTh(CATALOG_BY_ID[1000071], 19)).toBe(13);
    expect(getMaxLevelForTh(CATALOG_BY_ID[1000014], 19)).toBe(15);
  });

  it('returns 0% for an empty village', () => {
    const empty = createVillageProfile('Vila Vazia', 7);
    const summary = calculateVillageProgress(empty);

    expect(summary.overallPercent).toBe(0);
    expect(summary.completedLevels).toBe(0);
    expect(summary.totalLevels).toBeGreaterThan(0);
    expect(summary.remainingTimeSeconds).toBeGreaterThan(0);
    expect(summary.remainingCost.gold).toBeGreaterThan(0);
  });

  it('returns 100% and zero remaining costs/time for a fully maxed TH19 village', () => {
    const th = 19;
    const maxedItems: Record<number, VillageItemState> = {};

    for (const entity of CATALOG) {
      const count = getMaxCountForTh(entity, th);
      const maxLvl = getMaxLevelForTh(entity, th);
      if (count > 0) {
        maxedItems[entity.id] = {
          entityId: entity.id,
          levels: Array(count).fill(maxLvl),
        };
      }
    }

    const maxedVillage: VillageProfile = {
      id: 'max-th19',
      name: 'Max TH19',
      townHallLevel: th,
      builderHallLevel: 10,
      homeBuilders: 6,
      builderBaseBuilders: 3,
      gearUpsCompleted: 3,
      goldPassDiscount: 0,
      items: maxedItems,
      builderItems: {},
      updatedAt: new Date().toISOString(),
    };

    const summary = calculateVillageProgress(maxedVillage);
    expect(summary.overallPercent).toBe(100);
    expect(summary.categories.laboratory.percent).toBe(100);
    expect(summary.categories.pets.percent).toBe(100);
    expect(summary.remainingTimeSeconds).toBe(0);
    expect(summary.remainingCost).toEqual({ gold: 0, elixir: 0, dark_elixir: 0 });
  });

  it('applies Gold Pass discounts (10%, 15%, 20%) accurately to costs and times', () => {
    expect(applyGoldPassDiscount(1000, 0)).toBe(1000);
    expect(applyGoldPassDiscount(1000, 10)).toBe(900);
    expect(applyGoldPassDiscount(1000, 15)).toBe(850);
    expect(applyGoldPassDiscount(1000, 20)).toBe(800);

    const parsed = parseOfficialGameExport(SAMPLE_TH11_EXPORT);
    const baseVillage: VillageProfile = {
      id: 'sample',
      name: 'Sample TH11',
      townHallLevel: parsed.townHallLevel,
      builderHallLevel: parsed.builderHallLevel,
      homeBuilders: 5,
      builderBaseBuilders: 2,
      gearUpsCompleted: 1,
      goldPassDiscount: 0,
      items: parsed.items,
      builderItems: parsed.builderItems,
      updatedAt: new Date().toISOString(),
    };

    const sum0 = calculateVillageProgress(baseVillage);
    const sum20 = calculateVillageProgress({
      ...baseVillage,
      goldPassDiscount: 20,
    });

    expect(sum0.overallPercent).toBeCloseTo(sum20.overallPercent, 5);
    expect(sum20.remainingTimeSeconds).toBeLessThan(sum0.remainingTimeSeconds);
    expect(sum20.remainingCost.gold).toBeLessThan(sum0.remainingCost.gold);
    expect(sum20.remainingCost.gold / sum0.remainingCost.gold).toBeCloseTo(0.8, 3);

    // Gold Pass discount must NOT affect Builder Base costs or build times
    const bb0 = calculateVillageProgress(baseVillage, 'builder');
    const bb20 = calculateVillageProgress(
      { ...baseVillage, goldPassDiscount: 20 },
      'builder'
    );
    expect(bb20.remainingTimeSeconds).toBe(bb0.remainingTimeSeconds);
    expect(bb20.remainingCost).toEqual(bb0.remainingCost);
  });

  it('returns null next upgrade info when already maxed for current TH', () => {
    const cannon = CATALOG.find((e) => e.id === 1000008)!;
    const maxTh5 = getMaxLevelForTh(cannon, 5);

    expect(getNextUpgradeInfo(cannon, maxTh5, 5, 0)).toBeNull();
    const next = getNextUpgradeInfo(cannon, maxTh5 - 1, 5, 20);
    expect(next).not.toBeNull();
    expect(next?.nextLevel).toBe(maxTh5);
  });

  it('uses exact official Supercell costs and build times (e.g. Wizard Tower Lv 13 -> 14)', () => {
    const wizardTower = CATALOG_BY_ID[1000011];
    const upgrade14 = getNextUpgradeInfo(wizardTower, 13, 14, 0);
    expect(upgrade14).toEqual({
      nextLevel: 14,
      cost: 3_800_000,
      resource: 'gold',
      buildTimeSeconds: 216_000, // 2d 12h
    });

    const upgrade14Gp20 = getNextUpgradeInfo(wizardTower, 13, 14, 20);
    expect(upgrade14Gp20).toEqual({
      nextLevel: 14,
      cost: 3_040_000,
      resource: 'gold',
      buildTimeSeconds: 172_800, // 2d
    });

    // Ensure every single entity across both villages has hydrated official levels
    for (const entity of [...CATALOG, ...BUILDER_CATALOG]) {
      expect(entity.levels.length).toBeGreaterThan(0);
    }
  });

  it('calculates Builder Base BH10 max progress, heroes Lv35, Star Lab Lv20, and X-Bow Lv5 accurately', () => {
    expect(MAX_BH).toBe(10);
    expect(getMaxLevelForTh(BUILDER_CATALOG_BY_ID[28000003], 10)).toBe(35); // Battle Machine
    expect(getMaxLevelForTh(BUILDER_CATALOG_BY_ID[28000005], 10)).toBe(35); // Battle Copter
    expect(getMaxCountForBh(BUILDER_CATALOG_BY_ID[28000005], 7)).toBe(0);
    expect(getMaxLevelForTh(BUILDER_CATALOG_BY_ID[4000106], 10)).toBe(20); // Electrofire Wizard
    expect(getMaxLevelForTh(BUILDER_CATALOG_BY_ID[1000081], 10)).toBe(5); // BB X-Bow

    const maxedBb: Record<number, VillageItemState> = {};
    for (const entity of BUILDER_CATALOG) {
      const count = getMaxCountForBh(entity, 10);
      const maxLvl = getMaxLevelForTh(entity, 10);
      if (count > 0) {
        maxedBb[entity.id] = { entityId: entity.id, levels: Array(count).fill(maxLvl) };
      }
    }

    const village = createVillageProfile('Max BH10', 19, 10);
    village.builderItems = maxedBb;
    const summary = calculateVillageProgress(village, 'builder');

    expect(summary.overallPercent).toBe(100);
    expect(summary.remainingTimeSeconds).toBe(0);
    expect(summary.remainingCost).toEqual({ gold: 0, elixir: 0, dark_elixir: 0 });
  });

  it('tracks B.O.B. (6th Builder) unlock requirements accurately from Builder Base state', () => {
    const v = createVillageProfile('B.O.B. Test', 12, 9);
    expect(calculateBobProgress(v).isUnlocked).toBe(false);
    expect(calculateBobProgress(v).completedTasks).toBe(0);

    // Complete all 4 tasks: 3 Gear-Ups, 1 Troop Lv18, 1 Defense Lv9, Combined Heroes 45
    v.gearUpsCompleted = 3;
    v.builderItems[4000041] = { entityId: 4000041, levels: [18] }; // Baby Dragon Lv18
    v.builderItems[1000045] = { entityId: 1000045, levels: [9] }; // Multi Mortar Lv9
    v.builderItems[28000003] = { entityId: 28000003, levels: [23] }; // Battle Machine 23
    v.builderItems[28000005] = { entityId: 28000005, levels: [22] }; // Battle Copter 22

    const bob = calculateBobProgress(v);
    expect(bob.builderHallReady).toBe(true);
    expect(bob.gearUpsReady).toBe(true);
    expect(bob.troopReady).toBe(true);
    expect(bob.defenseReady).toBe(true);
    expect(bob.heroesReady).toBe(true);
    expect(bob.combinedHeroLevels).toBe(45);
    expect(bob.completedTasks).toBe(4);
    expect(bob.isUnlocked).toBe(true);
  });

  it('separates Wall costs from Building costs, calculates Equipment Ores, Helpers speed, and live timers', () => {
    const parsed = parseOfficialGameExport(SAMPLE_TH11_EXPORT);
    const village: VillageProfile = {
      id: 'sample-features',
      name: 'Sample TH11',
      townHallLevel: parsed.townHallLevel,
      builderHallLevel: parsed.builderHallLevel,
      homeBuilders: 5,
      builderBaseBuilders: 2,
      gearUpsCompleted: parsed.gearUpsCompleted,
      goldPassDiscount: 20,
      exportTimestamp: parsed.exportTimestamp,
      helpers: parsed.helpers,
      items: parsed.items,
      builderItems: parsed.builderItems,
      updatedAt: new Date().toISOString(),
    };

    const summary = calculateVillageProgress(village, 'home');

    // Buildings cost + Walls cost = Total Gold/Elixir
    expect(summary.wallsRemainingCost).toBeGreaterThan(0);
    expect(summary.buildingsRemainingCost.gold + summary.wallsRemainingCost).toBe(
      summary.remainingCost.gold
    );

    // Equipment progress is tracked in its own category and excluded from overall completion
    const eqCategory = summary.categories.equipment;
    expect(eqCategory.totalLevels).toBeGreaterThan(0);
    const villageWithoutEq = {
      ...village,
      items: Object.fromEntries(
        Object.entries(village.items).filter(([id]) => Number(id) < 90000000)
      ),
    };
    const summaryWithoutEq = calculateVillageProgress(villageWithoutEq, 'home');
    expect(summary.overallPercent).toBe(summaryWithoutEq.overallPercent);
    expect(summary.completedLevels).toBe(summaryWithoutEq.completedLevels);
    expect(summary.totalLevels).toBe(summaryWithoutEq.totalLevels);
    expect(summaryWithoutEq.categories.equipment.percent).toBe(0);

    // Hero Equipment Ore costs (owned vs all) and never discounted by Gold Pass
    expect(summary.remainingOreOwned.shiny).toBeGreaterThan(0);
    expect(summary.remainingOreAll.shiny).toBeGreaterThanOrEqual(
      summary.remainingOreOwned.shiny
    );
    const gauntlet = CATALOG_BY_ID[90000010];
    const next0 = getNextUpgradeInfo(gauntlet, 15, 16, 0);
    const next20 = getNextUpgradeInfo(gauntlet, 15, 16, 20);
    expect(next0?.oreCost).toEqual(next20?.oreCost);

    // Builder's Apprentice & Lab Assistant reduce effective calendar duration
    const baseBuilder = estimateEffectiveBuilderTimeSeconds(86400 * 5, 5, 0);
    const boostedBuilder = estimateEffectiveBuilderTimeSeconds(86400 * 5, 5, 8);
    expect(baseBuilder).toBe(86400);
    expect(boostedBuilder).toBeLessThan(baseBuilder);

    const baseLab = estimateEffectiveLabTimeSeconds(86400, 0);
    const boostedLab = estimateEffectiveLabTimeSeconds(86400, 12);
    expect(baseLab).toBe(86400);
    expect(boostedLab).toBe(57600); // 24h / (24 + 12) = 16h

    // Live active upgrades subtract elapsed seconds since exportTimestamp
    const activeAtExport = getActiveUpgrades(
      village,
      'home',
      parsed.exportTimestamp
    );
    const activeOneHourLater = getActiveUpgrades(
      village,
      'home',
      parsed.exportTimestamp + 3600
    );
    expect(activeAtExport.length).toBe(4); // 3 buildings + 1 hero in sample TH11
    expect(activeOneHourLater[0].remainingSeconds).toBe(
      activeAtExport[0].remainingSeconds - 3600
    );
  });

  it('tracks all 44 Hero Equipment including Legendary Blizzard Axe (Lv 1-33, exact Ore totals)', () => {
    const equipmentItems = CATALOG.filter((e) => e.category === 'equipment');
    expect(equipmentItems).toHaveLength(44);

    const blizzardAxe = CATALOG_BY_ID[90000063];
    expect(blizzardAxe).toBeDefined();
    expect(blizzardAxe.rarity).toBe('Legendary');
    expect(getMaxLevelForTh(blizzardAxe, 16)).toBe(30);
    expect(getMaxLevelForTh(blizzardAxe, 18)).toBe(33);

    const fromLv1 = calculateEntityRemaining(blizzardAxe, 19, 0, {
      entityId: 90000063,
      levels: [1],
    });
    expect(fromLv1.remainingOre).toEqual({
      shiny: 79760,
      glowy: 5100,
      starry: 705,
    });
  });

  it('tracks Squad Barracks (TH8-19) and all 12 Squads with Lab upgrades (Lv 2-3) unlocked only at TH19', () => {
    const squadBarracks = CATALOG_BY_ID[1000106];
    expect(squadBarracks).toBeDefined();
    expect(getMaxCountForTh(squadBarracks, 7)).toBe(0);
    expect(getMaxLevelForTh(squadBarracks, 8)).toBe(1);
    expect(getMaxLevelForTh(squadBarracks, 19)).toBe(12);

    const squads = CATALOG.filter((e) => e.subGroup === 'squad');
    expect(squads).toHaveLength(12);

    // Before TH19, unlocked squads cap at Lv 1 (no Lab upgrade yet); at TH19 they cap at Lv 3
    const barchSquad = CATALOG_BY_ID[4000195];
    expect(getMaxLevelForTh(barchSquad, 14)).toBe(1);
    expect(getMaxLevelForTh(barchSquad, 18)).toBe(1);
    expect(getMaxLevelForTh(barchSquad, 19)).toBe(3);

    for (const squad of squads) {
      expect(getMaxLevelForTh(squad, 19)).toBe(3);
    }
  });

  it('calculates Full Max (TH 19 / BH 10) target progress and calendar dates accurately', () => {
    const v = createVillageProfile('TH11 Full Max Check', 11, 7);
    const currentSummary = calculateVillageProgress(v, 'home');
    const fullMaxSummary = calculateVillageProgress(v, 'home', 19);

    expect(fullMaxSummary.totalLevels).toBeGreaterThan(currentSummary.totalLevels);
    expect(fullMaxSummary.builderTimeSeconds).toBeGreaterThan(
      currentSummary.builderTimeSeconds
    );

    const fixedNow = new Date('2026-12-25T12:00:00Z').getTime();
    expect(formatEstimatedDate(0, 'pt-BR', fixedNow)).toBe('Hoje');
    expect(formatEstimatedDate(0, 'en', fixedNow)).toBe('Today');
    expect(formatEstimatedDate(86400, 'pt-BR', fixedNow)).toBe('Amanhã');
    expect(formatEstimatedDate(86400 * 40, 'en', fixedNow)).toContain('2027');
  });

  it('supports both Time/Cost weighted % (Clash Ninja style) and Level-count % accurately', () => {
    const v = createVillageProfile('Metric Compare TH14', 14, 7);
    // Max out all 325 Walls to Lv 15, leave all timed buildings at Lv 0
    v.items[1000010] = { entityId: 1000010, levels: Array(325).fill(15) };

    const byTime = calculateVillageProgress(v, 'home', undefined, 'time');
    const byLevels = calculateVillageProgress(v, 'home', undefined, 'levels');

    // In Time mode, Walls are tracked by Cost (100%) and do NOT inflate the timed overall % (0%)
    expect(byTime.categories.walls.percent).toBe(100);
    expect(byTime.overallPercent).toBe(0);
    expect(byTime.completedTimeSeconds).toBe(0);
    expect(byTime.totalTimeSeconds).toBeGreaterThan(0);

    // In Levels mode, 325 x 15 = 4,875 levels heavily move overall %
    expect(byLevels.overallPercent).toBeGreaterThan(50);

    // For a single half-level building (e.g. Cannon Lv 10/20 at TH14), early levels take much less time than late levels
    const cannon = CATALOG_BY_ID[1000008];
    const halfByTime = calculateEntityRemaining(
      cannon,
      14,
      0,
      { entityId: 1000008, levels: Array(7).fill(10) },
      'time'
    );
    const halfByLevels = calculateEntityRemaining(
      cannon,
      14,
      0,
      { entityId: 1000008, levels: Array(7).fill(10) },
      'levels'
    );
    expect(halfByLevels.percent).toBeCloseTo(50, 1);
    expect(halfByTime.percent).toBeLessThan(halfByLevels.percent);
  });
});
