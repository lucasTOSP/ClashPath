import { CATALOG, MAX_TH, MIN_TH, getMaxCountForTh, getMaxLevelForTh } from '../data/catalog';
import {
  AppStorageState,
  GoldPassDiscount,
  VillageItemState,
  VillageProfile,
} from '../types/game';

export const STORAGE_KEY = 'clash_tracker_state_v1';
export const STORAGE_VERSION = 1;

export interface StorageLike {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
}

function getDefaultStorage(): StorageLike | null {
  if (typeof window !== 'undefined' && window.localStorage) {
    return window.localStorage;
  }
  return null;
}

function generateId(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return `village_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`;
}

export function createEmptyItemsForTh(
  townHallLevel: number
): Record<number, VillageItemState> {
  const items: Record<number, VillageItemState> = {};
  for (const entity of CATALOG) {
    const count = getMaxCountForTh(entity, townHallLevel);
    if (count > 0) {
      items[entity.id] = {
        entityId: entity.id,
        levels: Array(count).fill(0),
        timers: Array(count).fill(null),
      };
    }
  }
  return items;
}

/**
 * Adjusts item arrays when the user changes Town Hall level,
 * preserving existing levels while expanding or clamping to the new TH limits.
 */
export function resizeVillageForTh(
  village: VillageProfile,
  newTh: number
): VillageProfile {
  const clampedTh = Math.max(MIN_TH, Math.min(MAX_TH, Math.floor(newTh)));
  const updatedItems: Record<number, VillageItemState> = {};

  for (const entity of CATALOG) {
    const maxCount = getMaxCountForTh(entity, clampedTh);
    const maxLevel = getMaxLevelForTh(entity, clampedTh);
    if (maxCount === 0) continue;

    const existing = village.items[entity.id];
    const levels: number[] = [];
    const timers: (number | null)[] = [];

    for (let i = 0; i < maxCount; i++) {
      const prevLvl = existing?.levels[i] ?? 0;
      levels.push(Math.max(0, Math.min(maxLevel, prevLvl)));
      timers.push(existing?.timers?.[i] ?? null);
    }

    updatedItems[entity.id] = {
      entityId: entity.id,
      levels,
      timers,
    };
  }

  return {
    ...village,
    townHallLevel: clampedTh,
    items: updatedItems,
    updatedAt: new Date().toISOString(),
  };
}

export function createVillageProfile(
  name = 'Minha Vila Principal',
  townHallLevel = 9
): VillageProfile {
  const clampedTh = Math.max(MIN_TH, Math.min(MAX_TH, townHallLevel));
  return {
    id: generateId(),
    name,
    townHallLevel: clampedTh,
    goldPassDiscount: 0,
    items: createEmptyItemsForTh(clampedTh),
    updatedAt: new Date().toISOString(),
  };
}

export function createDefaultAppState(): AppStorageState {
  const firstVillage = createVillageProfile('Minha Vila Principal', 9);
  return {
    version: STORAGE_VERSION,
    activeVillageId: firstVillage.id,
    villages: [firstVillage],
  };
}

function isValidDiscount(val: unknown): val is GoldPassDiscount {
  return val === 0 || val === 10 || val === 15 || val === 20;
}

function sanitizeAppState(raw: unknown): AppStorageState | null {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return null;
  const candidate = raw as Partial<AppStorageState>;
  if (!Array.isArray(candidate.villages) || candidate.villages.length === 0) {
    return null;
  }

  const validVillages: VillageProfile[] = [];
  for (const v of candidate.villages) {
    if (!v || typeof v !== 'object') continue;
    const id = typeof v.id === 'string' && v.id.trim() ? v.id : generateId();
    const name =
      typeof v.name === 'string' && v.name.trim() ? v.name.trim() : 'Vila';
    const th =
      typeof v.townHallLevel === 'number'
        ? Math.max(MIN_TH, Math.min(MAX_TH, Math.floor(v.townHallLevel)))
        : 9;
    const discount: GoldPassDiscount = isValidDiscount(v.goldPassDiscount)
      ? v.goldPassDiscount
      : 0;
    const items =
      v.items && typeof v.items === 'object' && !Array.isArray(v.items)
        ? v.items
        : createEmptyItemsForTh(th);

    validVillages.push({
      id,
      name,
      tag: typeof v.tag === 'string' ? v.tag : undefined,
      townHallLevel: th,
      goldPassDiscount: discount,
      items,
      updatedAt:
        typeof v.updatedAt === 'string' ? v.updatedAt : new Date().toISOString(),
    });
  }

  if (validVillages.length === 0) return null;

  const activeExists = validVillages.some(
    (v) => v.id === candidate.activeVillageId
  );

  return {
    version: STORAGE_VERSION,
    activeVillageId: activeExists
      ? candidate.activeVillageId!
      : validVillages[0].id,
    villages: validVillages,
  };
}

export function loadAppState(storage: StorageLike | null = getDefaultStorage()): AppStorageState {
  if (!storage) return createDefaultAppState();

  try {
    const serialized = storage.getItem(STORAGE_KEY);
    if (!serialized) return createDefaultAppState();
    const parsed = JSON.parse(serialized);
    return sanitizeAppState(parsed) ?? createDefaultAppState();
  } catch {
    return createDefaultAppState();
  }
}

export function saveAppState(
  state: AppStorageState,
  storage: StorageLike | null = getDefaultStorage()
): void {
  if (!storage) return;
  try {
    storage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore quota errors gracefully
  }
}

export function exportBackupJson(state: AppStorageState): string {
  return JSON.stringify(
    {
      exportedAt: new Date().toISOString(),
      app: 'clash-of-clans-tracker',
      ...state,
    },
    null,
    2
  );
}

export function parseBackupJson(jsonText: string): AppStorageState {
  let parsed: unknown;
  try {
    parsed = JSON.parse(jsonText);
  } catch {
    throw new Error('Arquivo de backup inválido: não é um JSON bem formado.');
  }

  const sanitized = sanitizeAppState(parsed);
  if (!sanitized) {
    throw new Error(
      'Arquivo de backup não contém vilas válidas do Clash Tracker.'
    );
  }

  return sanitized;
}
