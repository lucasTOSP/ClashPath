import { describe, expect, it } from 'vitest';
import { CATALOG, getMaxCountForTh, getMaxLevelForTh } from '../../data/catalog';
import { analyzeRushStatus } from '../rushAnalyzer';
import { createVillageProfile } from '../storage';
import { VillageItemState } from '../../types/game';

describe('rushAnalyzer', () => {
  it('returns not applicable for TH 1 / BH 1', () => {
    const v = createVillageProfile('Fresh', 1, 1);
    expect(analyzeRushStatus(v, 'home').applicable).toBe(false);
    expect(analyzeRushStatus(v, 'builder').applicable).toBe(false);
  });

  it('flags an empty TH 12 village as rushed with lagging items', () => {
    const v = createVillageProfile('Rushed TH12', 12, 6);
    const rush = analyzeRushStatus(v, 'home');

    expect(rush.applicable).toBe(true);
    expect(rush.prevHallLevel).toBe(11);
    expect(rush.status).toBe('rushed');
    expect(rush.overallPrevHallPercent).toBe(0);
    expect(rush.laggingItems.length).toBeGreaterThan(0);
  });

  it('classifies a TH 12 with all TH 11 non-equipment items maxed as maxed_or_balanced even if equipment is level 0', () => {
    const v = createVillageProfile('Balanced TH12', 12, 6);
    const items: Record<number, VillageItemState> = {};

    for (const entity of CATALOG) {
      if (entity.category === 'equipment') continue;
      const countAt12 = getMaxCountForTh(entity, 12);
      const maxAt11 = getMaxLevelForTh(entity, 11);
      if (countAt12 > 0) {
        items[entity.id] = {
          entityId: entity.id,
          levels: Array(countAt12).fill(maxAt11),
        };
      }
    }
    v.items = items;

    const rush = analyzeRushStatus(v, 'home');
    expect(rush.applicable).toBe(true);
    expect(rush.status).toBe('maxed_or_balanced');
    expect(rush.overallPrevHallPercent).toBe(100);
    expect(rush.laggingItems).toHaveLength(0);
  });
});
