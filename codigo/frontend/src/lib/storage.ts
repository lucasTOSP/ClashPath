import {
  BUILDER_CATALOG,
  MAX_BH,
  MIN_BH,
  getMaxCountForBh,
} from '../data/builderCatalog';
import {
  CATALOG,
  MAX_TH,
  MIN_TH,
  getMaxCountForTh,
} from '../data/catalog';
import { DEFAULT_HELPERS } from '../data/helpersCatalog';
import {
  AppPreferences,
  AppStorageState,
  BuilderBaseBuilderCount,
  GoldPassDiscount,
  HelpersState,
  HomeBuilderCount,
  Language,
  PlannedUpgradeItem,
  PlannerLane,
  ProgressMetricMode,
  ProgressSnapshot,
  ThemeMode,
  VillageItemState,
  VillageProfile,
} from '../types/game';
import { calculateVillageProgress } from './progressCalculator';

export const STORAGE_KEY = 'clashpath_state_v1';
const LEGACY_STORAGE_KEY = 'clash_tracker_state_v1';
const STORAGE_VERSION = 1;

export const DEFAULT_PREFERENCES: AppPreferences = {
  theme: 'dark',
  language: 'pt-BR',
  progressMetric: 'time',
};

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

function createEmptyItemsForTh(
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

function createEmptyItemsForBh(
  builderHallLevel: number
): Record<number, VillageItemState> {
  const items: Record<number, VillageItemState> = {};
  for (const entity of BUILDER_CATALOG) {
    const count = getMaxCountForBh(entity, builderHallLevel);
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
 * Updates the active Town Hall level WITHOUT destructively clamping or deleting
 * existing item levels/instances (e.g. when browsing lower THs or higher THs with merged defenses).
 */
export function resizeVillageForTh(
  village: VillageProfile,
  newTh: number
): VillageProfile {
  const clampedTh = Math.max(MIN_TH, Math.min(MAX_TH, Math.floor(newTh)));

  return {
    ...village,
    townHallLevel: clampedTh,
    updatedAt: new Date().toISOString(),
  };
}

/**
 * Updates the active Builder Hall level WITHOUT destructively clamping or deleting
 * existing Builder Base item levels/instances.
 */
export function resizeVillageForBh(
  village: VillageProfile,
  newBh: number
): VillageProfile {
  const clampedBh = Math.max(MIN_BH, Math.min(MAX_BH, Math.floor(newBh)));

  return {
    ...village,
    builderHallLevel: clampedBh,
    updatedAt: new Date().toISOString(),
  };
}

export function createVillageProfile(
  name = 'Minha Vila Principal',
  townHallLevel = 9,
  builderHallLevel = 5
): VillageProfile {
  const clampedTh = Math.max(MIN_TH, Math.min(MAX_TH, townHallLevel));
  const clampedBh = Math.max(MIN_BH, Math.min(MAX_BH, builderHallLevel));
  return {
    id: generateId(),
    name,
    townHallLevel: clampedTh,
    builderHallLevel: clampedBh,
    homeBuilders: 5,
    builderBaseBuilders: clampedBh >= 6 ? 2 : 1,
    gearUpsCompleted: 0,
    goldPassDiscount: 0,
    helpers: { ...DEFAULT_HELPERS },
    items: createEmptyItemsForTh(clampedTh),
    builderItems: createEmptyItemsForBh(clampedBh),
    updatedAt: new Date().toISOString(),
  };
}

export function createDefaultAppState(): AppStorageState {
  const firstVillage = createVillageProfile('Minha Vila Principal', 9, 5);
  return {
    version: STORAGE_VERSION,
    activeVillageId: firstVillage.id,
    villages: [firstVillage],
    preferences: { ...DEFAULT_PREFERENCES },
  };
}

function isValidDiscount(val: unknown): val is GoldPassDiscount {
  return val === 0 || val === 10 || val === 15 || val === 20;
}

function isValidHomeBuilders(val: unknown): val is HomeBuilderCount {
  return val === 2 || val === 3 || val === 4 || val === 5 || val === 6;
}

function isValidBuilderBaseBuilders(val: unknown): val is BuilderBaseBuilderCount {
  return val === 1 || val === 2 || val === 3;
}

function isValidTheme(val: unknown): val is ThemeMode {
  return val === 'dark' || val === 'light';
}

function isValidLanguage(val: unknown): val is Language {
  return val === 'pt-BR' || val === 'en';
}

function isValidProgressMetric(val: unknown): val is ProgressMetricMode {
  return val === 'time' || val === 'levels';
}

function sanitizeHelpers(raw: unknown): HelpersState {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) {
    return { ...DEFAULT_HELPERS };
  }
  const h = raw as Partial<HelpersState>;
  return {
    builderApprentice:
      typeof h.builderApprentice === 'number'
        ? Math.max(0, Math.min(8, Math.floor(h.builderApprentice)))
        : 0,
    labAssistant:
      typeof h.labAssistant === 'number'
        ? Math.max(0, Math.min(12, Math.floor(h.labAssistant)))
        : 0,
    alchemist:
      typeof h.alchemist === 'number'
        ? Math.max(0, Math.min(7, Math.floor(h.alchemist)))
        : 0,
  };
}

function isValidLane(val: unknown): val is PlannerLane {
  return val === 'builder' || val === 'laboratory' || val === 'pet_house';
}

function sanitizePlannedList(raw: unknown): PlannedUpgradeItem[] {
  if (!Array.isArray(raw)) return [];
  const list: PlannedUpgradeItem[] = [];
  for (const item of raw) {
    if (!item || typeof item !== 'object') continue;
    const c = item as Partial<PlannedUpgradeItem>;
    if (
      typeof c.entityId !== 'number' ||
      typeof c.instanceIndex !== 'number' ||
      typeof c.targetLevel !== 'number' ||
      !isValidLane(c.lane)
    ) {
      continue;
    }
    list.push({
      id: typeof c.id === 'string' && c.id ? c.id : generateId(),
      entityId: Math.floor(c.entityId),
      instanceIndex: Math.max(0, Math.floor(c.instanceIndex)),
      targetLevel: Math.max(1, Math.floor(c.targetLevel)),
      lane: c.lane,
      builderSlot:
        typeof c.builderSlot === 'number' && c.builderSlot >= 0
          ? Math.floor(c.builderSlot)
          : undefined,
    });
  }
  return list;
}

function sanitizePlannedUpgrades(
  raw: unknown
): { home: PlannedUpgradeItem[]; builder: PlannedUpgradeItem[] } {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) {
    return { home: [], builder: [] };
  }
  const obj = raw as { home?: unknown; builder?: unknown };
  return {
    home: sanitizePlannedList(obj.home),
    builder: sanitizePlannedList(obj.builder),
  };
}

function sanitizeHistory(raw: unknown): ProgressSnapshot[] {
  if (!Array.isArray(raw)) return [];
  const list: ProgressSnapshot[] = [];
  for (const entry of raw) {
    if (!entry || typeof entry !== 'object') continue;
    const e = entry as Partial<ProgressSnapshot>;
    if (typeof e.date !== 'string' || typeof e.homePercent !== 'number') {
      continue;
    }
    list.push({
      date: e.date,
      timestamp:
        typeof e.timestamp === 'number' && e.timestamp > 0
          ? e.timestamp
          : Date.now(),
      townHallLevel:
        typeof e.townHallLevel === 'number'
          ? Math.max(MIN_TH, Math.min(MAX_TH, Math.floor(e.townHallLevel)))
          : 9,
      builderHallLevel:
        typeof e.builderHallLevel === 'number'
          ? Math.max(MIN_BH, Math.min(MAX_BH, Math.floor(e.builderHallLevel)))
          : 5,
      homePercent: Math.max(0, Math.min(100, e.homePercent)),
      builderPercent:
        typeof e.builderPercent === 'number'
          ? Math.max(0, Math.min(100, e.builderPercent))
          : 0,
      homeCompletedLevels:
        typeof e.homeCompletedLevels === 'number'
          ? Math.max(0, Math.floor(e.homeCompletedLevels))
          : 0,
      homeTotalLevels:
        typeof e.homeTotalLevels === 'number'
          ? Math.max(0, Math.floor(e.homeTotalLevels))
          : 0,
      categories:
        e.categories && typeof e.categories === 'object' && !Array.isArray(e.categories)
          ? (e.categories as Record<string, number>)
          : {},
    });
  }
  return list.slice(-365);
}

function sanitizePreferences(raw: unknown): AppPreferences {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) {
    return { ...DEFAULT_PREFERENCES };
  }
  const prefs = raw as Partial<AppPreferences>;
  return {
    theme: isValidTheme(prefs.theme) ? prefs.theme : DEFAULT_PREFERENCES.theme,
    language: isValidLanguage(prefs.language)
      ? prefs.language
      : DEFAULT_PREFERENCES.language,
    progressMetric: isValidProgressMetric(prefs.progressMetric)
      ? prefs.progressMetric
      : DEFAULT_PREFERENCES.progressMetric,
  };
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
    const bh =
      typeof v.builderHallLevel === 'number'
        ? Math.max(MIN_BH, Math.min(MAX_BH, Math.floor(v.builderHallLevel)))
        : 5;
    const discount: GoldPassDiscount = isValidDiscount(v.goldPassDiscount)
      ? v.goldPassDiscount
      : 0;
    const homeBuilders: HomeBuilderCount = isValidHomeBuilders(v.homeBuilders)
      ? v.homeBuilders
      : 5;
    const builderBaseBuilders: BuilderBaseBuilderCount =
      isValidBuilderBaseBuilders(v.builderBaseBuilders)
        ? v.builderBaseBuilders
        : bh >= 6
        ? 2
        : 1;
    const gearUpsCompleted =
      typeof v.gearUpsCompleted === 'number'
        ? Math.max(0, Math.min(3, Math.floor(v.gearUpsCompleted)))
        : 0;
    const items =
      v.items && typeof v.items === 'object' && !Array.isArray(v.items)
        ? v.items
        : createEmptyItemsForTh(th);
    const builderItems =
      v.builderItems &&
      typeof v.builderItems === 'object' &&
      !Array.isArray(v.builderItems)
        ? v.builderItems
        : createEmptyItemsForBh(bh);

    validVillages.push({
      id,
      name,
      tag: typeof v.tag === 'string' ? v.tag : undefined,
      townHallLevel: th,
      builderHallLevel: bh,
      homeBuilders,
      builderBaseBuilders,
      gearUpsCompleted,
      goldPassDiscount: discount,
      exportTimestamp:
        typeof v.exportTimestamp === 'number' && v.exportTimestamp > 0
          ? Math.floor(v.exportTimestamp)
          : undefined,
      helpers: sanitizeHelpers(v.helpers),
      items,
      builderItems,
      plannedUpgrades: sanitizePlannedUpgrades(v.plannedUpgrades),
      history: sanitizeHistory(v.history),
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
    preferences: sanitizePreferences(candidate.preferences),
  };
}

export function loadAppState(
  storage: StorageLike | null = getDefaultStorage()
): AppStorageState {
  if (!storage) return createDefaultAppState();

  try {
    const serialized =
      storage.getItem(STORAGE_KEY) ?? storage.getItem(LEGACY_STORAGE_KEY);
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

function toDateKey(nowMs: number): string {
  const d = new Date(nowMs);
  const yyyy = d.getFullYear();
  const mm = String(d.getMonth() + 1).padStart(2, '0');
  const dd = String(d.getDate()).padStart(2, '0');
  return `${yyyy}-${mm}-${dd}`;
}

/**
 * Builds a ProgressSnapshot from the village's current Home Village and Builder Base state.
 */
export function createProgressSnapshot(
  village: VillageProfile,
  nowMs = Date.now(),
  metricMode: ProgressMetricMode = 'time'
): ProgressSnapshot {
  const homeSummary = calculateVillageProgress(
    village,
    'home',
    undefined,
    metricMode
  );
  const builderSummary = calculateVillageProgress(
    village,
    'builder',
    undefined,
    metricMode
  );
  const categories: Record<string, number> = {};

  for (const [cat, stats] of Object.entries(homeSummary.categories)) {
    categories[cat] = Number(stats.percent.toFixed(1));
  }
  for (const [cat, stats] of Object.entries(builderSummary.categories)) {
    categories[cat] = Number(stats.percent.toFixed(1));
  }

  return {
    date: toDateKey(nowMs),
    timestamp: nowMs,
    townHallLevel: village.townHallLevel,
    builderHallLevel: village.builderHallLevel,
    homePercent: Number(homeSummary.overallPercent.toFixed(2)),
    builderPercent: Number(builderSummary.overallPercent.toFixed(2)),
    homeCompletedLevels: homeSummary.completedLevels,
    homeTotalLevels: homeSummary.totalLevels,
    categories,
  };
}

/**
 * Records or updates today's progress snapshot on the village profile (1 snapshot per calendar day,
 * capped at 365 days). Skips recording if the village has 0 completed levels in both modes.
 */
export function recordProgressSnapshot(
  village: VillageProfile,
  nowMs = Date.now(),
  metricMode: ProgressMetricMode = 'time'
): ProgressSnapshot[] {
  const snapshot = createProgressSnapshot(village, nowMs, metricMode);
  const existing = village.history ?? [];

  if (snapshot.homeCompletedLevels === 0 && snapshot.builderPercent === 0) {
    return existing;
  }

  const next = existing.filter((entry) => entry.date !== snapshot.date);
  next.push(snapshot);
  next.sort((a, b) => a.date.localeCompare(b.date));
  return next.slice(-365);
}
