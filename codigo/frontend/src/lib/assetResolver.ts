import { Category } from '../types/game';

/**
 * Categories whose visual icon is shared across all levels (heroes, troops, spells,
 * siege machines, squads, pets, and hero equipment).
 */
const SINGLE_SPRITE_CATEGORIES = new Set<Category>([
  'heroes',
  'laboratory',
  'pets',
  'equipment',
  'bb_heroes',
  'bb_laboratory',
]);

/**
 * Entities that have a dedicated "broken / ruined" sprite at level 0
 * before being rebuilt in-game (Builder Base Gem Mine and Clock Tower).
 */
const BROKEN_LEVEL_ZERO_ENTITIES = new Set<string>([
  'bb_resources:gem_mine',
  'bb_resources:clock_tower',
]);

export function hasBrokenLevelZeroSprite(
  category: Category,
  slug: string
): boolean {
  return BROKEN_LEVEL_ZERO_ENTITIES.has(`${category}:${slug}`);
}

/**
 * Returns the ordered list of sprite URL candidates for a given entity and level.
 * Home Village: /assets/<category>/<slug>/lvl_<level>.webp (or default.webp)
 * Builder Base: /assets/builder_base/<category>/<slug>/lvl_<level>.webp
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

  if (SINGLE_SPRITE_CATEGORIES.has(category)) {
    candidates.push(`${folderPath}/default.webp`);
    candidates.push(`${folderPath}/default.png`);
    return candidates;
  }

  if (safeLevel === 0 && hasBrokenLevelZeroSprite(category, slug)) {
    candidates.push(`${folderPath}/lvl_0.webp`);
    candidates.push(`${folderPath}/lvl_0.png`);
  }

  const targetLevel = safeLevel > 0 ? safeLevel : 1;
  candidates.push(`${folderPath}/lvl_${targetLevel}.webp`);
  candidates.push(`${folderPath}/lvl_${targetLevel}.png`);
  candidates.push(`${folderPath}/default.webp`);
  candidates.push(`${folderPath}/default.png`);

  return candidates;
}

/**
 * Returns the sprite path candidates for Town Hall emblems (TH 1-19).
 */
export function getTownHallSpriteCandidates(thLevel: number): string[] {
  const safeLevel = Math.max(1, Math.floor(thLevel));
  return [
    `/assets/town_hall/lvl_${safeLevel}.webp`,
    `/assets/town_hall/lvl_${safeLevel}.png`,
    `/assets/town_hall/default.webp`,
    `/assets/town_hall/default.png`,
  ];
}

/**
 * Returns the sprite path candidates for Builder Hall emblems (BH 1-10).
 */
export function getBuilderHallSpriteCandidates(bhLevel: number): string[] {
  const safeLevel = Math.max(1, Math.floor(bhLevel));
  return [
    `/assets/builder_base/builder_hall/lvl_${safeLevel}.webp`,
    `/assets/builder_base/builder_hall/lvl_${safeLevel}.png`,
    `/assets/builder_base/builder_hall/default.webp`,
    `/assets/builder_base/builder_hall/default.png`,
  ];
}

/**
 * Returns the sprite path candidates for Village Helpers.
 */
export function getHelperSpriteCandidates(
  helperSlug: 'builder_apprentice' | 'lab_assistant' | 'alchemist'
): string[] {
  return [
    `/assets/helpers/${helperSlug}/default.webp`,
    `/assets/helpers/${helperSlug}/default.png`,
  ];
}
