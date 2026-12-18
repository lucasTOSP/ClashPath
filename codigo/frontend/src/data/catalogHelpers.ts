import { ResourceType, UpgradeLevel } from '../types/game';
import rawOfficialData from './officialGameData.json';

export const TOWN_HALL_ID = 1000001;
export const MIN_TH = 1;
export const MAX_TH = 19;

interface OfficialEntityEntry {
  resource: ResourceType;
  levels: Array<[number, number, number, number]>;
}

const OFFICIAL_DATA = rawOfficialData as unknown as Record<
  string,
  OfficialEntityEntry
>;

/**
 * Expands concise [th, count] milestones into a full Record<number, number> for TH1..TH19.
 */
export function countsByTh(
  milestones: Array<[number, number]>
): Record<number, number> {
  const result: Record<number, number> = {};
  let current = 0;
  const map = new Map(milestones);
  for (let th = MIN_TH; th <= MAX_TH; th++) {
    if (map.has(th)) {
      current = map.get(th)!;
    }
    result[th] = current;
  }
  return result;
}

/**
 * Returns official Clash of Clans upgrade levels (cost, build time, resource, min TH/BH)
 * hydrated from `officialGameData.json` (synced via `npm run sync:data`).
 */
export function getOfficialLevels(entityId: number): UpgradeLevel[] {
  const entry = OFFICIAL_DATA[String(entityId)];
  if (!entry) {
    throw new Error(`Missing official game data for entity ID ${entityId}`);
  }
  return entry.levels.map(([level, minTh, cost, buildTimeSeconds]) => ({
    level,
    minTh,
    cost,
    resource: entry.resource,
    buildTimeSeconds,
  }));
}
