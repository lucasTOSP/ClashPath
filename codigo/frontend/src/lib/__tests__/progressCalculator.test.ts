import { describe, expect, it } from 'vitest';
import { CATALOG, getMaxCountForTh, getMaxLevelForTh } from '../../data/catalog';
import { SAMPLE_TH11_EXPORT } from '../../data/sampleExport';
import { parseOfficialGameExport } from '../jsonImportParser';
import {
  applyGoldPassDiscount,
  calculateVillageProgress,
  getNextUpgradeInfo,
} from '../progressCalculator';
import { createVillageProfile } from '../storage';
import { VillageItemState, VillageProfile } from '../../types/game';

describe('progressCalculator', () => {
  it('returns 0% for an empty village', () => {
    const empty = createVillageProfile('Vila Vazia', 7);
    const summary = calculateVillageProgress(empty);

    expect(summary.overallPercent).toBe(0);
    expect(summary.completedLevels).toBe(0);
    expect(summary.totalLevels).toBeGreaterThan(0);
    expect(summary.remainingTimeSeconds).toBeGreaterThan(0);
    expect(summary.remainingCost.gold).toBeGreaterThan(0);
  });

  it('returns 100% and zero remaining costs/time for a fully maxed TH village', () => {
    const th = 8;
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
      id: 'max-th8',
      name: 'Max TH8',
      townHallLevel: th,
      goldPassDiscount: 0,
      items: maxedItems,
      updatedAt: new Date().toISOString(),
    };

    const summary = calculateVillageProgress(maxedVillage);
    expect(summary.overallPercent).toBe(100);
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
      goldPassDiscount: 0,
      items: parsed.items,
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
    // Allow tiny rounding variance across summed levels
    expect(sum20.remainingCost.gold / sum0.remainingCost.gold).toBeCloseTo(0.8, 3);
  });

  it('returns null next upgrade info when already maxed for current TH', () => {
    const cannon = CATALOG.find((e) => e.id === 1000008)!;
    const maxTh5 = getMaxLevelForTh(cannon, 5);

    expect(getNextUpgradeInfo(cannon, maxTh5, 5, 0)).toBeNull();
    const next = getNextUpgradeInfo(cannon, maxTh5 - 1, 5, 20);
    expect(next).not.toBeNull();
    expect(next?.nextLevel).toBe(maxTh5);
  });
});
