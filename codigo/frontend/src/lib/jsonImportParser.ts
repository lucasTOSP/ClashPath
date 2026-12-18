import {
  BUILDER_CATALOG_BY_ID,
  BUILDER_HALL_ID,
  MAX_BH,
  MIN_BH,
  getMaxCountForBh,
} from '../data/builderCatalog';
import {
  CATALOG_BY_ID,
  MAX_TH,
  MIN_TH,
  TOWN_HALL_ID,
  getMaxCountForTh,
  getMaxLevelForTh,
} from '../data/catalog';
import {
  ALCHEMIST_ID,
  BUILDER_APPRENTICE_ID,
  DEFAULT_HELPERS,
  LAB_ASSISTANT_ID,
} from '../data/helpersCatalog';
import {
  EntityDefinition,
  HelpersState,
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

function parseEntryGroup(
  entries: OfficialExportEntry[],
  hallId: number,
  hallLevel: number,
  maxHall: number,
  catalogById: Record<number, EntityDefinition>,
  getMaxCount: (entity: EntityDefinition, hall: number) => number,
  ignoredIdSet: Set<number>
) {
  const grouped = new Map<number, RawInstance[]>();
  let recognizedCount = 0;
  let ignoredCount = 0;
  let activeTimersCount = 0;

  for (const entry of entries) {
    if (!entry || typeof entry.data !== 'number' || typeof entry.lvl !== 'number') {
      continue;
    }

    const count =
      typeof entry.cnt === 'number' && entry.cnt > 0 ? Math.floor(entry.cnt) : 1;

    if (entry.data === hallId) {
      recognizedCount += count;
      continue;
    }

    const entity = catalogById[entry.data];
    if (!entity) {
      ignoredCount += count;
      ignoredIdSet.add(entry.data);
      continue;
    }

    const maxLevel = getMaxLevelForTh(entity, maxHall);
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

  const items: Record<number, VillageItemState> = {};

  for (const [entityId, instances] of grouped.entries()) {
    const entity = catalogById[entityId];
    const maxCount = getMaxCount(entity, hallLevel);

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

  return { items, recognizedCount, ignoredCount, activeTimersCount };
}

/**
 * Parses and validates the official Clash of Clans Export JSON string or object
 * for both Home Village and Builder Base.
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
  const hasHome =
    Array.isArray(data.buildings) ||
    Array.isArray(data.traps) ||
    Array.isArray(data.heroes) ||
    Array.isArray(data.units) ||
    Array.isArray(data.spells) ||
    Array.isArray(data.siege_machines) ||
    Array.isArray(data.pets) ||
    Array.isArray(data.equipment) ||
    Array.isArray(data.hero_equipment) ||
    Array.isArray(data.helpers);

  const hasBuilderBase =
    Array.isArray(data.buildings2) ||
    Array.isArray(data.traps2) ||
    Array.isArray(data.heroes2) ||
    Array.isArray(data.units2);

  if (!hasHome && !hasBuilderBase) {
    throw new JsonImportError(
      isEn
        ? 'Unrecognized Clash of Clans export JSON (missing buildings, traps, heroes, units, spells, or buildings2).'
        : 'JSON não reconhecido como exportação do Clash of Clans (faltam os campos buildings, traps, heroes, units, spells ou buildings2).'
    );
  }

  // 1. Detect Town Hall & Builder Hall levels
  let townHallLevel = 1;
  if (Array.isArray(data.buildings)) {
    const thEntry = data.buildings.find((entry) => entry?.data === TOWN_HALL_ID);
    if (thEntry && typeof thEntry.lvl === 'number') {
      townHallLevel = Math.max(MIN_TH, Math.min(MAX_TH, Math.floor(thEntry.lvl)));
    }
  }

  let builderHallLevel = 1;
  if (Array.isArray(data.buildings2)) {
    const bhEntry = data.buildings2.find((entry) => entry?.data === BUILDER_HALL_ID);
    if (bhEntry && typeof bhEntry.lvl === 'number') {
      builderHallLevel = Math.max(MIN_BH, Math.min(MAX_BH, Math.floor(bhEntry.lvl)));
    }
  }

  const ignoredIdSet = new Set<number>();

  // 2. Parse Home Village entries (including Hero Equipment)
  const equipmentEntries: OfficialExportEntry[] = [
    ...(Array.isArray(data.equipment) ? data.equipment : []),
    ...(Array.isArray(data.hero_equipment) ? data.hero_equipment : []),
  ];

  const homeEntries: OfficialExportEntry[] = [
    ...(Array.isArray(data.buildings) ? data.buildings : []),
    ...(Array.isArray(data.traps) ? data.traps : []),
    ...(Array.isArray(data.heroes) ? data.heroes : []),
    ...(Array.isArray(data.units) ? data.units : []),
    ...(Array.isArray(data.spells) ? data.spells : []),
    ...(Array.isArray(data.siege_machines) ? data.siege_machines : []),
    ...(Array.isArray(data.pets) ? data.pets : []),
    ...equipmentEntries,
  ];

  const homeParsed = parseEntryGroup(
    homeEntries,
    TOWN_HALL_ID,
    townHallLevel,
    MAX_TH,
    CATALOG_BY_ID,
    getMaxCountForTh,
    ignoredIdSet
  );

  // 3. Parse Builder Base entries
  const builderEntries: OfficialExportEntry[] = [
    ...(Array.isArray(data.buildings2) ? data.buildings2 : []),
    ...(Array.isArray(data.traps2) ? data.traps2 : []),
    ...(Array.isArray(data.heroes2) ? data.heroes2 : []),
    ...(Array.isArray(data.units2) ? data.units2 : []),
  ];

  const builderParsed = parseEntryGroup(
    builderEntries,
    BUILDER_HALL_ID,
    builderHallLevel,
    MAX_BH,
    BUILDER_CATALOG_BY_ID,
    getMaxCountForBh,
    ignoredIdSet
  );

  // 4. Auto-detect Home Village Gear-Ups (gear_up: 1 / true on Cannon, Archer Tower, Mortar,
  // or Multi-Gear Tower ID 1000079 which proves Cannon + Archer Tower gear-ups were completed)
  const homeBuildings = Array.isArray(data.buildings) ? data.buildings : [];
  const isGearedUp = (entry: OfficialExportEntry | undefined) =>
    entry?.gear_up === 1 || entry?.gear_up === true;

  const hasMultiGearTower = homeBuildings.some((b) => b?.data === 1000079);
  const hasCannonGearUp =
    hasMultiGearTower ||
    homeBuildings.some((b) => b?.data === 1000008 && isGearedUp(b));
  const hasArcherTowerGearUp =
    hasMultiGearTower ||
    homeBuildings.some((b) => b?.data === 1000009 && isGearedUp(b));
  const hasMortarGearUp = homeBuildings.some(
    (b) => b?.data === 1000013 && isGearedUp(b)
  );

  const distinctNamedGearUps =
    (hasCannonGearUp ? 1 : 0) +
    (hasArcherTowerGearUp ? 1 : 0) +
    (hasMortarGearUp ? 1 : 0);

  const rawFlagCount = homeBuildings.reduce(
    (acc, b) => acc + (isGearedUp(b) ? 1 : 0),
    0
  );

  const gearUpsCompleted = Math.min(
    3,
    Math.max(distinctNamedGearUps, rawFlagCount)
  );

  // 5. Parse Village Helpers (Builder's Apprentice, Lab Assistant, Alchemist)
  const helpers: HelpersState = { ...DEFAULT_HELPERS };
  let helperRecognized = 0;
  if (Array.isArray(data.helpers)) {
    for (const h of data.helpers) {
      if (!h || typeof h.data !== 'number' || typeof h.lvl !== 'number') continue;
      const lvl = Math.max(0, Math.floor(h.lvl));
      if (h.data === BUILDER_APPRENTICE_ID) {
        helpers.builderApprentice = Math.min(8, lvl);
        helperRecognized++;
      } else if (h.data === LAB_ASSISTANT_ID) {
        helpers.labAssistant = Math.min(12, lvl);
        helperRecognized++;
      } else if (h.data === ALCHEMIST_ID) {
        helpers.alchemist = Math.min(7, lvl);
        helperRecognized++;
      }
    }
  }

  const exportTimestamp =
    typeof data.timestamp === 'number' && data.timestamp > 0
      ? Math.floor(data.timestamp)
      : Math.floor(Date.now() / 1000);

  return {
    tag: typeof data.tag === 'string' && data.tag.trim() ? data.tag.trim() : undefined,
    exportTimestamp,
    townHallLevel,
    builderHallLevel,
    hasBuilderBase,
    gearUpsCompleted,
    helpers,
    items: homeParsed.items,
    builderItems: builderParsed.items,
    recognizedCount:
      homeParsed.recognizedCount + builderParsed.recognizedCount + helperRecognized,
    ignoredCount: homeParsed.ignoredCount + builderParsed.ignoredCount,
    ignoredIds: Array.from(ignoredIdSet),
    activeTimersCount:
      homeParsed.activeTimersCount + builderParsed.activeTimersCount,
  };
}
