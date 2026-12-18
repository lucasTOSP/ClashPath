import { Category } from '../types/game';

/**
 * Returns the ordered list of sprite URL candidates for a given entity and level.
 * 1. Exact level sprite: /assets/<category>/<slug>/lvl_<level>.png
 * 2. Default entity sprite: /assets/<category>/<slug>/default.png
 *
 * If all image candidates fail to load, the UI falls back to a styled SVG emblem + level badge.
 */
export function getSpriteCandidates(
  category: Category,
  slug: string,
  level: number
): string[] {
  const safeLevel = Math.max(0, Math.floor(level));
  const candidates: string[] = [];

  if (safeLevel > 0) {
    candidates.push(`/assets/${category}/${slug}/lvl_${safeLevel}.png`);
  }
  candidates.push(`/assets/${category}/${slug}/default.png`);

  return candidates;
}

/**
 * Returns the sprite path for Town Hall emblems (optional Fan Kit asset).
 */
export function getTownHallSpriteCandidates(thLevel: number): string[] {
  return [
    `/assets/town_hall/lvl_${thLevel}.png`,
    `/assets/town_hall/default.png`,
  ];
}
