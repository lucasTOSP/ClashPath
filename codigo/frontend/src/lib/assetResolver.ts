import { Category } from '../types/game';

/**
 * Returns the ordered list of sprite URL candidates for a given entity and level.
 * Home Village: /assets/<category>/<slug>/lvl_<level>.png
 * Builder Base: /assets/builder_base/<category>/<slug>/lvl_<level>.png
 */
export function getSpriteCandidates(
  category: Category,
  slug: string,
  level: number
): string[] {
  const safeLevel = Math.max(0, Math.floor(level));
  const candidates: string[] = [];

  const isBuilderBase = category.startsWith('bb_');
  const folderPath = isBuilderBase
    ? `/assets/builder_base/${category.replace(/^bb_/, '')}/${slug}`
    : `/assets/${category}/${slug}`;

  if (safeLevel > 0) {
    candidates.push(`${folderPath}/lvl_${safeLevel}.png`);
  }
  candidates.push(`${folderPath}/default.png`);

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

/**
 * Returns the sprite path for Builder Hall emblems (optional Fan Kit asset).
 */
export function getBuilderHallSpriteCandidates(bhLevel: number): string[] {
  return [
    `/assets/builder_base/builder_hall/lvl_${bhLevel}.png`,
    `/assets/builder_base/builder_hall/default.png`,
  ];
}
