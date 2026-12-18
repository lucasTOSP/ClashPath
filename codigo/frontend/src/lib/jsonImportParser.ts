import {
  CATALOG_BY_ID,
  MAX_TH,
  MIN_TH,
  TOWN_HALL_ID,
  getMaxCountForTh,
  getMaxLevelForTh,
} from '../data/catalog';
import {
  Language,
  OfficialExportEntry,
  OfficialGameExport,
  ParsedImportResult,
  VillageItemState,
} from '../types/game';

interface RawInstance {
  level: number;
  timer: number | null;
}

export class JsonImportError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'JsonImportError';
  }
}

/**
 * Parses and validates the official Clash of Clans Export JSON string or object
 * including buildings, traps, heroes, units (troops), spells, siege_machines, and pets.
 */
export function parseOfficialGameExport(
  input: string | OfficialGameExport,
  language: Language = 'pt-BR'
): ParsedImportResult {
  const isEn = language === 'en';
  let raw: unknown;

  if (typeof input === 'string') {
    const trimmed = input.trim();
    if (!trimmed) {
      throw new JsonImportError(
        isEn ? 'JSON input is empty.' : 'O campo de JSON está vazio.'
      );
    }
    try {
      raw = JSON.parse(trimmed);
    } catch {
      throw new JsonImportError(
        isEn
          ? 'Invalid JSON. Make sure you copied the full export from the game.'
          : 'JSON inválido. Verifique se você copiou o conteúdo completo exportado pelo jogo.'
      );
    }
  } else {
    raw = input;
  }

  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) {
    throw new JsonImportError(
      isEn
        ? 'Invalid format: input must be a JSON object.'
        : 'Formato inválido: o arquivo deve ser um objeto JSON.'
    );
  }

  const data = raw as OfficialGameExport;
  const hasAnySection =
    Array.isArray(data.buildings) ||
    Array.isArray(data.traps) ||
    Array.isArray(data.heroes) ||
    Array.isArray(data.units) ||
    Array.isArray(data.spells) ||
    Array.isArray(data.siege_machines) ||
    Array.isArray(data.pets);

  if (!hasAnySection) {
    throw new JsonImportError(
      isEn
        ? 'Unrecognized Clash of Clans export JSON (missing buildings, traps, heroes, units, or spells).'
        : 'JSON não reconhecido como exportação do Clash of Clans (faltam os campos buildings, traps, heroes, units ou spells).'
    );
  }

  // 1. Detect Town Hall level
  let townHallLevel = 1;
  if (Array.isArray(data.buildings)) {
    const thEntry = data.buildings.find((entry) => entry?.data === TOWN_HALL_ID);
    if (thEntry && typeof thEntry.lvl === 'number') {
      townHallLevel = Math.max(MIN_TH, Math.min(MAX_TH, Math.floor(thEntry.lvl)));
    }
  }

  // 2. Collect all entries from every supported section
  const allEntries: OfficialExportEntry[] = [
    ...(Array.isArray(data.buildings) ? data.buildings : []),
    ...(Array.isArray(data.traps) ? data.traps : []),
    ...(Array.isArray(data.heroes) ? data.heroes : []),
    ...(Array.isArray(data.units) ? data.units : []),
    ...(Array.isArray(data.spells) ? data.spells : []),
    ...(Array.isArray(data.siege_machines) ? data.siege_machines : []),
    ...(Array.isArray(data.pets) ? data.pets : []),
  ];

  const grouped = new Map<number, RawInstance[]>();
  const ignoredIdSet = new Set<number>();
  let recognizedCount = 0;
  let ignoredCount = 0;
  let activeTimersCount = 0;

  for (const entry of allEntries) {
    if (!entry || typeof entry.data !== 'number' || typeof entry.lvl !== 'number') {
      continue;
    }

    const count =
      typeof entry.cnt === 'number' && entry.cnt > 0 ? Math.floor(entry.cnt) : 1;

    // Town Hall is tracked as village.townHallLevel, not an upgradeable item card
    if (entry.data === TOWN_HALL_ID) {
      recognizedCount += count;
      continue;
    }

    const entity = CATALOG_BY_ID[entry.data];
    if (!entity) {
      ignoredCount += count;
      ignoredIdSet.add(entry.data);
      continue;
    }

    const maxLevel = getMaxLevelForTh(entity, MAX_TH);
    const level = Math.max(0, Math.min(maxLevel, Math.floor(entry.lvl)));
    const timer =
      typeof entry.timer === 'number' && entry.timer > 0
        ? Math.floor(entry.timer)
        : null;

    if (!grouped.has(entity.id)) {
      grouped.set(entity.id, []);
    }

    const list = grouped.get(entity.id)!;
    for (let i = 0; i < count; i++) {
      list.push({ level, timer });
      recognizedCount++;
      if (timer !== null) {
        activeTimersCount++;
      }
    }
  }

  // 3. Build normalized VillageItemState map
  const items: Record<number, VillageItemState> = {};

  for (const [entityId, instances] of grouped.entries()) {
    const entity = CATALOG_BY_ID[entityId];
    const maxCount = getMaxCountForTh(entity, townHallLevel);

    // Sort highest level first; tie-break by active timer first
    instances.sort((a, b) => {
      if (b.level !== a.level) return b.level - a.level;
      return (b.timer ? 1 : 0) - (a.timer ? 1 : 0);
    });

    const targetLen = Math.max(maxCount, instances.length);
    const levels: number[] = [];
    const timers: (number | null)[] = [];

    for (let i = 0; i < targetLen; i++) {
      const inst = instances[i];
      levels.push(inst ? inst.level : 0);
      timers.push(inst ? inst.timer : null);
    }

    items[entityId] = {
      entityId,
      levels,
      timers,
    };
  }

  return {
    tag: typeof data.tag === 'string' && data.tag.trim() ? data.tag.trim() : undefined,
    townHallLevel,
    items,
    recognizedCount,
    ignoredCount,
    ignoredIds: Array.from(ignoredIdSet),
    activeTimersCount,
  };
}
