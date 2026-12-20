import { useMemo, useState } from 'react';
import {
  BrickWall,
  Coins,
  Crown,
  Flame,
  FlaskConical,
  Gem,
  PawPrint,
  Shield,
  Swords,
} from 'lucide-react';
import {
  getSpriteCandidates,
  hasBrokenLevelZeroSprite,
} from '../lib/assetResolver';
import { Category, HomeCategory, Language } from '../types/game';

interface BuildingSpriteProps {
  category: Category;
  slug: string;
  name: string;
  level: number;
  language?: Language;
  size?: 'sm' | 'md' | 'lg';
}

const BASE_STYLES: Record<
  HomeCategory,
  { bg: string; border: string; iconColor: string }
> = {
  defenses: {
    bg: 'from-amber-500/20 to-orange-200/60 dark:from-amber-500/20 dark:to-orange-950/50',
    border: 'border-amber-400/50 dark:border-amber-500/30',
    iconColor: 'text-amber-600 dark:text-amber-400',
  },
  resources: {
    bg: 'from-emerald-500/20 to-teal-200/60 dark:from-emerald-500/20 dark:to-teal-950/50',
    border: 'border-emerald-400/50 dark:border-emerald-500/30',
    iconColor: 'text-emerald-600 dark:text-emerald-400',
  },
  army: {
    bg: 'from-fuchsia-500/20 to-purple-200/60 dark:from-fuchsia-500/20 dark:to-purple-950/50',
    border: 'border-fuchsia-400/50 dark:border-fuchsia-500/30',
    iconColor: 'text-fuchsia-600 dark:text-fuchsia-400',
  },
  traps: {
    bg: 'from-orange-500/20 to-red-200/60 dark:from-orange-500/20 dark:to-red-950/50',
    border: 'border-orange-400/50 dark:border-orange-500/30',
    iconColor: 'text-orange-600 dark:text-orange-400',
  },
  heroes: {
    bg: 'from-violet-500/20 to-indigo-200/60 dark:from-violet-500/20 dark:to-indigo-950/50',
    border: 'border-violet-400/50 dark:border-violet-500/30',
    iconColor: 'text-violet-600 dark:text-violet-300',
  },
  laboratory: {
    bg: 'from-cyan-500/20 to-sky-200/60 dark:from-cyan-500/20 dark:to-sky-950/50',
    border: 'border-cyan-400/50 dark:border-cyan-500/30',
    iconColor: 'text-cyan-600 dark:text-cyan-400',
  },
  pets: {
    bg: 'from-pink-500/20 to-rose-200/60 dark:from-pink-500/20 dark:to-rose-950/50',
    border: 'border-pink-400/50 dark:border-pink-500/30',
    iconColor: 'text-pink-600 dark:text-pink-400',
  },
  equipment: {
    bg: 'from-indigo-500/20 to-violet-200/60 dark:from-indigo-500/20 dark:to-violet-950/50',
    border: 'border-indigo-400/50 dark:border-indigo-500/30',
    iconColor: 'text-indigo-600 dark:text-indigo-300',
  },
  walls: {
    bg: 'from-sky-500/20 to-slate-200/70 dark:from-sky-500/20 dark:to-slate-900/60',
    border: 'border-sky-400/50 dark:border-sky-500/30',
    iconColor: 'text-sky-600 dark:text-sky-400',
  },
};

function toBaseCategory(category: Category): HomeCategory {
  return category.replace(/^bb_/, '') as HomeCategory;
}

function CategoryIcon({
  category,
  className,
}: {
  category: HomeCategory;
  className: string;
}) {
  switch (category) {
    case 'defenses':
      return <Shield className={className} />;
    case 'resources':
      return <Coins className={className} />;
    case 'army':
      return <Swords className={className} />;
    case 'traps':
      return <Flame className={className} />;
    case 'heroes':
      return <Crown className={className} />;
    case 'laboratory':
      return <FlaskConical className={className} />;
    case 'pets':
      return <PawPrint className={className} />;
    case 'equipment':
      return <Gem className={className} />;
    case 'walls':
      return <BrickWall className={className} />;
  }
}

export function BuildingSprite({
  category,
  slug,
  name,
  level,
  language = 'pt-BR',
  size = 'md',
}: BuildingSpriteProps) {
  const candidates = useMemo(
    () => getSpriteCandidates(category, slug, level),
    [category, slug, level]
  );

  // Track candidate index scoped to the current (category, slug, level) key
  // so changing level immediately displays the matching level sprite on the same render.
  const spriteKey = `${category}:${slug}:${level}`;
  const [fallbackState, setFallbackState] = useState<{
    key: string;
    idx: number;
  }>({ key: spriteKey, idx: 0 });

  const candidateIdx = fallbackState.key === spriteKey ? fallbackState.idx : 0;
  const currentSrc = candidates[candidateIdx];
  const baseCat = toBaseCategory(category);
  const style = BASE_STYLES[baseCat];

  const boxSize =
    size === 'sm' ? 'h-11 w-11' : size === 'lg' ? 'h-16 w-16' : 'h-14 w-14';
  const iconSize =
    size === 'sm' ? 'h-4 w-4' : size === 'lg' ? 'h-7 w-7' : 'h-5 w-5';
  const lvlWord = language === 'en' ? 'Level' : 'Nível';
  const lvlAbbr = language === 'en' ? 'Lv.' : 'Nv.';

  return (
    <div
      className={`relative flex shrink-0 items-center justify-center rounded-xl border bg-gradient-to-br ${style.bg} ${style.border} ${boxSize} overflow-hidden shadow-inner`}
      title={`${name} — ${lvlWord} ${level}`}
    >
      {currentSrc ? (
        <img
          key={currentSrc}
          src={currentSrc}
          alt={`${name} ${lvlAbbr} ${level}`}
          loading="lazy"
          decoding="async"
          className={`h-full w-full object-contain p-0.5 transition-opacity ${
            level === 0 && !hasBrokenLevelZeroSprite(category, slug)
              ? 'opacity-45 grayscale-[45%]'
              : ''
          }`}
          onError={() =>
            setFallbackState((prev) => ({
              key: spriteKey,
              idx: prev.key === spriteKey ? prev.idx + 1 : 1,
            }))
          }
        />
      ) : (
        <CategoryIcon
          category={baseCat}
          className={`${iconSize} ${style.iconColor}`}
        />
      )}

      <span className="absolute right-0.5 bottom-0.5 rounded bg-slate-900/90 dark:bg-slate-950/90 px-1 py-0.5 text-[10px] font-bold leading-none text-amber-300 ring-1 ring-slate-700/80">
        {level}
      </span>
    </div>
  );
}
