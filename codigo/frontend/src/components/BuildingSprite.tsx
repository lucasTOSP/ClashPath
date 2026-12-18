import { useEffect, useMemo, useState } from 'react';
import {
  BrickWall,
  Coins,
  Crown,
  Flame,
  Shield,
  Swords,
} from 'lucide-react';
import { getSpriteCandidates } from '../lib/assetResolver';
import { Category } from '../types/game';

interface BuildingSpriteProps {
  category: Category;
  slug: string;
  name: string;
  level: number;
  size?: 'sm' | 'md' | 'lg';
}

const CATEGORY_STYLES: Record<
  Category,
  { bg: string; border: string; iconColor: string }
> = {
  defenses: {
    bg: 'from-amber-500/20 to-orange-950/50',
    border: 'border-amber-500/30',
    iconColor: 'text-amber-400',
  },
  resources: {
    bg: 'from-emerald-500/20 to-teal-950/50',
    border: 'border-emerald-500/30',
    iconColor: 'text-emerald-400',
  },
  army: {
    bg: 'from-fuchsia-500/20 to-purple-950/50',
    border: 'border-fuchsia-500/30',
    iconColor: 'text-fuchsia-400',
  },
  traps: {
    bg: 'from-orange-500/20 to-red-950/50',
    border: 'border-orange-500/30',
    iconColor: 'text-orange-400',
  },
  heroes: {
    bg: 'from-violet-500/20 to-indigo-950/50',
    border: 'border-violet-500/30',
    iconColor: 'text-violet-300',
  },
  walls: {
    bg: 'from-sky-500/20 to-slate-900/60',
    border: 'border-sky-500/30',
    iconColor: 'text-sky-400',
  },
};

function CategoryIcon({
  category,
  className,
}: {
  category: Category;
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
    case 'walls':
      return <BrickWall className={className} />;
  }
}

export function BuildingSprite({
  category,
  slug,
  name,
  level,
  size = 'md',
}: BuildingSpriteProps) {
  const candidates = useMemo(
    () => getSpriteCandidates(category, slug, level),
    [category, slug, level]
  );
  const [candidateIdx, setCandidateIdx] = useState(0);

  useEffect(() => {
    setCandidateIdx(0);
  }, [category, slug, level]);

  const currentSrc = candidates[candidateIdx];
  const style = CATEGORY_STYLES[category];

  const boxSize =
    size === 'sm' ? 'h-10 w-10' : size === 'lg' ? 'h-16 w-16' : 'h-13 w-13';
  const iconSize =
    size === 'sm' ? 'h-4 w-4' : size === 'lg' ? 'h-7 w-7' : 'h-5 w-5';

  return (
    <div
      className={`relative flex shrink-0 items-center justify-center rounded-xl border bg-gradient-to-br ${style.bg} ${style.border} ${boxSize} overflow-hidden shadow-inner`}
      title={`${name} — Nível ${level}`}
    >
      {currentSrc ? (
        <img
          src={currentSrc}
          alt={`${name} Nv. ${level}`}
          className="h-full w-full object-contain p-1"
          onError={() => setCandidateIdx((prev) => prev + 1)}
        />
      ) : (
        <CategoryIcon category={category} className={`${iconSize} ${style.iconColor}`} />
      )}

      <span className="absolute right-0.5 bottom-0.5 rounded bg-slate-950/90 px-1 py-0.5 text-[10px] font-bold leading-none text-amber-300 ring-1 ring-slate-700/80">
        {level}
      </span>
    </div>
  );
}
