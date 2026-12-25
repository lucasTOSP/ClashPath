import { describe, expect, it } from 'vitest';
import {
  STORAGE_KEY,
  StorageLike,
  createDefaultAppState,
  createVillageProfile,
  loadAppState,
  recordProgressSnapshot,
  resizeVillageForBh,
  resizeVillageForTh,
  saveAppState,
} from '../storage';

class MemoryStorage implements StorageLike {
  private map = new Map<string, string>();
  getItem(key: string): string | null {
    return this.map.get(key) ?? null;
  }
  setItem(key: string, value: string): void {
    this.map.set(key, value);
  }
}

describe('storage', () => {
  it('creates default state with default theme and language when storage is empty or corrupted', () => {
    const mem = new MemoryStorage();
    const initial = loadAppState(mem);
    expect(initial.villages).toHaveLength(1);
    expect(initial.activeVillageId).toBe(initial.villages[0].id);
    expect(initial.preferences).toEqual({
      theme: 'dark',
      language: 'pt-BR',
      progressMetric: 'time',
    });

    mem.setItem(STORAGE_KEY, '{not valid json');
    const recovered = loadAppState(mem);
    expect(recovered.villages).toHaveLength(1);
    expect(recovered.preferences).toEqual({
      theme: 'dark',
      language: 'pt-BR',
      progressMetric: 'time',
    });
  });

  it('persists and reloads multiple villages, builder counts (6 Home / 3 BB), and preferences accurately', () => {
    const mem = new MemoryStorage();
    const state = createDefaultAppState();
    const second = createVillageProfile('TH19 Account', 19, 10);
    second.homeBuilders = 6;
    second.builderBaseBuilders = 3;
    second.gearUpsCompleted = 3;
    state.villages.push(second);
    state.activeVillageId = second.id;
    state.preferences = { theme: 'light', language: 'en', progressMetric: 'levels' };

    saveAppState(state, mem);
    const loaded = loadAppState(mem);

    expect(loaded.villages).toHaveLength(2);
    expect(loaded.activeVillageId).toBe(second.id);
    expect(loaded.villages[1].name).toBe('TH19 Account');
    expect(loaded.villages[1].townHallLevel).toBe(19);
    expect(loaded.villages[1].homeBuilders).toBe(6);
    expect(loaded.villages[1].builderBaseBuilders).toBe(3);
    expect(loaded.villages[1].gearUpsCompleted).toBe(3);
    expect(loaded.preferences).toEqual({
      theme: 'light',
      language: 'en',
      progressMetric: 'levels',
    });
  });

  it('preserves all levels and merged buildings non-destructively when switching TH down or up', () => {
    const village = createVillageProfile('TH14 Imported', 14, 7);
    village.items[1000008] = {
      entityId: 1000008,
      levels: [19, 19, 19, 19, 19, 19, 19],
    }; // 7x Cannon Lv 19
    village.items[1000031] = { entityId: 1000031, levels: [5] }; // Eagle Artillery Lv 5
    village.items[1000067] = { entityId: 1000067, levels: [3, 3] }; // 2x Scattershot Lv 3

    // Scenario 1: Downgrade TH14 -> TH10 -> back to TH14 (Cannon Lv 19 must NOT be clamped to 13)
    const downToTh10 = resizeVillageForTh(village, 10);
    expect(downToTh10.townHallLevel).toBe(10);
    const backFromTh10 = resizeVillageForTh(downToTh10, 14);
    expect(backFromTh10.townHallLevel).toBe(14);
    expect(backFromTh10.items[1000008].levels).toEqual([19, 19, 19, 19, 19, 19, 19]);
    expect(backFromTh10.items[1000031].levels).toEqual([5]);

    // Scenario 2: Upgrade TH14 -> TH19 (merges hide Eagle/Scattershot & reduce Cannons) -> back to TH14
    const upToTh19 = resizeVillageForTh(backFromTh10, 19);
    expect(upToTh19.townHallLevel).toBe(19);
    const backFromTh19 = resizeVillageForTh(upToTh19, 14);
    expect(backFromTh19.townHallLevel).toBe(14);
    expect(backFromTh19.items[1000008].levels).toEqual([19, 19, 19, 19, 19, 19, 19]);
    expect(backFromTh19.items[1000031].levels).toEqual([5]);
    expect(backFromTh19.items[1000067].levels).toEqual([3, 3]);
  });

  it('preserves Builder Base levels non-destructively when switching BH levels', () => {
    const village = createVillageProfile('Teste BH', 11, 10);
    village.builderItems[1000044] = { entityId: 1000044, levels: [10, 10, 9] };
    village.builderItems[1000081] = { entityId: 1000081, levels: [5] }; // BH10 X-Bow

    const downToBh4 = resizeVillageForBh(village, 4);
    expect(downToBh4.builderHallLevel).toBe(4);
    const backToBh10 = resizeVillageForBh(downToBh4, 10);
    expect(backToBh10.builderHallLevel).toBe(10);
    expect(backToBh10.builderItems[1000044].levels).toEqual([10, 10, 9]);
    expect(backToBh10.builderItems[1000081].levels).toEqual([5]);
  });

  it('records and deduplicates daily progress snapshots cleanly', () => {
    const v = createVillageProfile('History Test', 10, 5);
    v.items[1000008] = { entityId: 1000008, levels: [10, 10, 10, 10, 10] };

    const day1 = new Date('2026-12-20T10:00:00Z').getTime();
    const day1Later = new Date('2026-12-20T20:00:00Z').getTime();
    const day2 = new Date('2026-12-21T10:00:00Z').getTime();

    v.history = recordProgressSnapshot(v, day1);
    expect(v.history).toHaveLength(1);

    // Same calendar day should update in place (no duplicate date entries)
    v.items[1000008] = { entityId: 1000008, levels: [12, 12, 12, 12, 12] };
    v.history = recordProgressSnapshot(v, day1Later);
    expect(v.history).toHaveLength(1);

    // Next day appends a second chronological point
    v.history = recordProgressSnapshot(v, day2);
    expect(v.history).toHaveLength(2);
    expect(v.history[0].date).toBe('2026-12-20');
    expect(v.history[1].date).toBe('2026-12-21');
  });
});
