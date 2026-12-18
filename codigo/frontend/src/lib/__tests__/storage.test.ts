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

  it('persists and reloads multiple villages and theme/language preferences accurately', () => {
    const mem = new MemoryStorage();
    const state = createDefaultAppState();
    const second = createVillageProfile('TH19 Account', 19);
    state.villages.push(second);
    state.activeVillageId = second.id;
    state.preferences = { theme: 'light', language: 'en' };

    saveAppState(state, mem);
    const loaded = loadAppState(mem);

    expect(loaded.villages).toHaveLength(2);
    expect(loaded.activeVillageId).toBe(second.id);
    expect(loaded.villages[1].name).toBe('TH19 Account');
    expect(loaded.villages[1].townHallLevel).toBe(19);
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

  it('resizes village items properly when changing Town Hall level up to TH19', () => {
    const village = createVillageProfile('Teste TH', 5);
    village.items[1000008] = { entityId: 1000008, levels: [6, 5, 4] };

    // Upgrade TH5 -> TH19 (Air Defense expands to 5, Walls expand to 350)
    const upgraded = resizeVillageForTh(village, 19);
    expect(upgraded.townHallLevel).toBe(19);
    expect(upgraded.items[1000012].levels).toHaveLength(5);
    expect(upgraded.items[1000010].levels).toHaveLength(350);

    // Downgrade TH19 -> TH1 (Cannons shrink to 2 and clamp to TH1 max level 2)
    const downgraded = resizeVillageForTh(upgraded, 1);
    expect(downgraded.townHallLevel).toBe(1);
    expect(downgraded.items[1000008].levels).toEqual([2, 2]);
  });

  it('resizes Builder Base items properly when changing Builder Hall level (BH1 to BH10)', () => {
    const village = createVillageProfile('Teste BH', 11, 4);
    village.builderItems[1000044] = { entityId: 1000044, levels: [4, 3] };

    const upgraded = resizeVillageForBh(village, 10);
    expect(upgraded.builderHallLevel).toBe(10);
    expect(upgraded.builderItems[1000044].levels).toEqual([4, 3, 0]); // 3 cannons at BH10
    expect(upgraded.builderItems[1000033].levels).toHaveLength(180); // 180 walls at BH10

    const downgraded = resizeVillageForBh(upgraded, 1);
    expect(downgraded.builderHallLevel).toBe(1);
    expect(downgraded.builderItems[1000044].levels).toEqual([1]);
  });
});
