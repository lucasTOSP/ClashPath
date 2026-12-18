import { describe, expect, it } from 'vitest';
import {
  STORAGE_KEY,
  StorageLike,
  createDefaultAppState,
  createVillageProfile,
  exportBackupJson,
  loadAppState,
  parseBackupJson,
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
    expect(initial.preferences).toEqual({ theme: 'dark', language: 'pt-BR' });

    mem.setItem(STORAGE_KEY, '{not valid json');
    const recovered = loadAppState(mem);
    expect(recovered.villages).toHaveLength(1);
    expect(recovered.preferences).toEqual({ theme: 'dark', language: 'pt-BR' });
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
    state.preferences = { theme: 'light', language: 'en' };

    saveAppState(state, mem);
    const loaded = loadAppState(mem);

    expect(loaded.villages).toHaveLength(2);
    expect(loaded.activeVillageId).toBe(second.id);
    expect(loaded.villages[1].name).toBe('TH19 Account');
    expect(loaded.villages[1].townHallLevel).toBe(19);
    expect(loaded.villages[1].homeBuilders).toBe(6);
    expect(loaded.villages[1].builderBaseBuilders).toBe(3);
    expect(loaded.villages[1].gearUpsCompleted).toBe(3);
    expect(loaded.preferences).toEqual({ theme: 'light', language: 'en' });
  });

  it('exports and restores backup JSON cleanly including preferences', () => {
    const state = createDefaultAppState();
    state.villages[0].name = 'Vila Backup Teste';
    state.villages[0].goldPassDiscount = 15;
    state.preferences = { theme: 'light', language: 'en' };

    const backupStr = exportBackupJson(state);
    const restored = parseBackupJson(backupStr, 'en');

    expect(restored.villages[0].name).toBe('Vila Backup Teste');
    expect(restored.villages[0].goldPassDiscount).toBe(15);
    expect(restored.preferences).toEqual({ theme: 'light', language: 'en' });

    expect(() => parseBackupJson('not json', 'en')).toThrow(
      'Invalid backup file: not a valid JSON file.'
    );
    expect(() => parseBackupJson('{"villages":[]}')).toThrow();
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
    village.builderItems[1000079] = { entityId: 1000079, levels: [5] }; // BH10 X-Bow

    const downToBh4 = resizeVillageForBh(village, 4);
    expect(downToBh4.builderHallLevel).toBe(4);
    const backToBh10 = resizeVillageForBh(downToBh4, 10);
    expect(backToBh10.builderHallLevel).toBe(10);
    expect(backToBh10.builderItems[1000044].levels).toEqual([10, 10, 9]);
    expect(backToBh10.builderItems[1000079].levels).toEqual([5]);
  });
});
