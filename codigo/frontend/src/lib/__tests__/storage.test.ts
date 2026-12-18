import { describe, expect, it } from 'vitest';
import {
  STORAGE_KEY,
  StorageLike,
  createDefaultAppState,
  createVillageProfile,
  exportBackupJson,
  loadAppState,
  parseBackupJson,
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
  it('creates default state when storage is empty or corrupted', () => {
    const mem = new MemoryStorage();
    const initial = loadAppState(mem);
    expect(initial.villages).toHaveLength(1);
    expect(initial.activeVillageId).toBe(initial.villages[0].id);

    mem.setItem(STORAGE_KEY, '{not valid json');
    const recovered = loadAppState(mem);
    expect(recovered.villages).toHaveLength(1);
  });

  it('persists and reloads multiple villages accurately', () => {
    const mem = new MemoryStorage();
    const state = createDefaultAppState();
    const second = createVillageProfile('Conta Secundária', 12);
    state.villages.push(second);
    state.activeVillageId = second.id;

    saveAppState(state, mem);
    const loaded = loadAppState(mem);

    expect(loaded.villages).toHaveLength(2);
    expect(loaded.activeVillageId).toBe(second.id);
    expect(loaded.villages[1].name).toBe('Conta Secundária');
    expect(loaded.villages[1].townHallLevel).toBe(12);
  });

  it('exports and restores backup JSON cleanly', () => {
    const state = createDefaultAppState();
    state.villages[0].name = 'Vila Backup Teste';
    state.villages[0].goldPassDiscount = 15;

    const backupStr = exportBackupJson(state);
    const restored = parseBackupJson(backupStr);

    expect(restored.villages[0].name).toBe('Vila Backup Teste');
    expect(restored.villages[0].goldPassDiscount).toBe(15);

    expect(() => parseBackupJson('not json')).toThrow();
    expect(() => parseBackupJson('{"villages":[]}')).toThrow();
  });

  it('resizes village items properly when changing Town Hall level', () => {
    const village = createVillageProfile('Teste TH', 5);
    village.items[1000008] = { entityId: 1000008, levels: [6, 5, 4] };

    // Upgrade TH5 -> TH11 (Cannons expand from 3 to 7)
    const upgraded = resizeVillageForTh(village, 11);
    expect(upgraded.townHallLevel).toBe(11);
    expect(upgraded.items[1000008].levels).toEqual([6, 5, 4, 0, 0, 0, 0]);

    // Downgrade TH11 -> TH1 (Cannons shrink to 2 and clamp to TH1 max level 2)
    const downgraded = resizeVillageForTh(upgraded, 1);
    expect(downgraded.townHallLevel).toBe(1);
    expect(downgraded.items[1000008].levels).toEqual([2, 2]);
  });
});
