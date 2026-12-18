import { HelpersState } from '../types/game';
import rawExtrasData from './officialExtrasData.json';

export const BUILDER_APPRENTICE_ID = 93000000;
export const LAB_ASSISTANT_ID = 93000001;
export const ALCHEMIST_ID = 93000002;

export type HelperKey = keyof HelpersState;

export interface HelperDefinition {
  id: number;
  key: HelperKey;
  slug: string;
  name: string;
  nameEn: string;
  unlockTh: number;
  maxLevel: number;
  levels: Array<{
    level: number;
    minTh: number;
    gemsCost: number;
    boostHoursPerDay: number;
  }>;
}

const EXTRAS = rawExtrasData as unknown as {
  helpers: Record<string, { levels: Array<[number, number, number, number]> }>;
};

function buildHelper(
  id: number,
  key: HelperKey,
  slug: string,
  name: string,
  nameEn: string
): HelperDefinition {
  const entry = EXTRAS.helpers[String(id)];
  const levels = (entry?.levels ?? []).map(
    ([level, minTh, gemsCost, boostHoursPerDay]) => ({
      level,
      minTh,
      gemsCost,
      boostHoursPerDay,
    })
  );
  return {
    id,
    key,
    slug,
    name,
    nameEn,
    unlockTh: levels[0]?.minTh ?? 10,
    maxLevel: levels[levels.length - 1]?.level ?? 0,
    levels,
  };
}

export const HELPERS_CATALOG: HelperDefinition[] = [
  buildHelper(
    BUILDER_APPRENTICE_ID,
    'builderApprentice',
    'builders_apprentice',
    'Aprendiz de Construtor',
    "Builder's Apprentice"
  ),
  buildHelper(
    LAB_ASSISTANT_ID,
    'labAssistant',
    'lab_assistant',
    'Assistente de Laboratório',
    'Lab Assistant'
  ),
  buildHelper(
    ALCHEMIST_ID,
    'alchemist',
    'alchemist',
    'Alquimista',
    'Alchemist'
  ),
];

export const DEFAULT_HELPERS: HelpersState = {
  builderApprentice: 0,
  labAssistant: 0,
  alchemist: 0,
};

export function getMaxHelperLevelForTh(
  helper: HelperDefinition,
  townHallLevel: number
): number {
  let max = 0;
  for (const lvl of helper.levels) {
    if (lvl.minTh <= townHallLevel && lvl.level > max) {
      max = lvl.level;
    }
  }
  return max;
}
