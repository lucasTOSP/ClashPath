import { ResourceType, UpgradeLevel } from '../types/game';

export const TOWN_HALL_ID = 1000001;
export const MIN_TH = 1;
export const MAX_TH = 19;

export const MINUTE = 60;
export const HOUR = 3600;
export const DAY = 86400;

/**
 * Expands concise [th, count] milestones into a full Record<number, number> for TH1..TH19.
 */
export function countsByTh(milestones: Array<[number, number]>): Record<number, number> {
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
 * Builds UpgradeLevel entries concisely from tuples:
 * [level, minTh, cost, buildTimeSeconds]
 */
export function buildLevels(
  resource: ResourceType,
  specs: Array<[number, number, number, number]>
): UpgradeLevel[] {
  return specs.map(([level, minTh, cost, buildTimeSeconds]) => ({
    level,
    minTh,
    cost,
    resource,
    buildTimeSeconds,
  }));
}

/**
 * Generates level progression from [th, maxLevelAtTh] cap milestones,
 * scaling costs and upgrade times smoothly across the level range.
 */
export function buildMilestoneLevels(
  resource: ResourceType,
  maxLevelByTh: Array<[number, number]>,
  baseCost: number,
  maxCost: number,
  baseTimeHours: number,
  maxTimeHours: number,
  levelOneIsFree = false
): UpgradeLevel[] {
  const levels: UpgradeLevel[] = [];
  const totalMax = maxLevelByTh[maxLevelByTh.length - 1][1];
  let milestoneIdx = 0;

  for (let lvl = 1; lvl <= totalMax; lvl++) {
    while (
      milestoneIdx < maxLevelByTh.length - 1 &&
      lvl > maxLevelByTh[milestoneIdx][1]
    ) {
      milestoneIdx++;
    }
    const minTh = maxLevelByTh[milestoneIdx][0];
    const ratio = totalMax > 1 ? (lvl - 1) / (totalMax - 1) : 1;
    // Slight quadratic curve matches CoC upgrade scaling well
    const curved = Math.pow(ratio, 1.35);

    const rawCost = baseCost + curved * (maxCost - baseCost);
    const roundStep = rawCost >= 1_000_000 ? 100_000 : rawCost >= 100_000 ? 10_000 : 500;
    const cost =
      levelOneIsFree && lvl === 1
        ? 0
        : Math.max(roundStep, Math.round(rawCost / roundStep) * roundStep);

    const timeHours =
      levelOneIsFree && lvl === 1
        ? 0
        : Math.max(1, Math.round(baseTimeHours + ratio * (maxTimeHours - baseTimeHours)));

    levels.push({
      level: lvl,
      minTh,
      cost,
      resource,
      buildTimeSeconds: timeHours * HOUR,
    });
  }
  return levels;
}
