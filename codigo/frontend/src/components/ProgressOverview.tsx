import { useMemo, useState } from 'react';
import {
  BrickWall,
  Castle,
  Clock,
  Coins,
  Droplet,
  Flame,
  Hammer,
  TrendingUp,
} from 'lucide-react';
import { CATEGORY_META } from '../data/catalog';
import {
  getBuilderHallSpriteCandidates,
  getTownHallSpriteCandidates,
} from '../lib/assetResolver';
import { formatDuration, formatPercent, formatResource } from '../lib/formatters';
import { TRANSLATIONS } from '../lib/i18n';
import { estimateEffectiveBuilderTimeSeconds } from '../lib/progressCalculator';
import { Category, Language, VillageMode, VillageProgressSummary } from '../types/game';

interface ProgressOverviewProps {
  summary: VillageProgressSummary;
  villageMode: VillageMode;
  hallLevel: number;
  builderCount: number;
  builderApprenticeLevel?: number;
  goldPassDiscount: number;
  categoriesOrder: Category[];
  activeCategory: Category;
  language: Language;
  onSelectCategory: (cat: Category) => void;
}

export function ProgressOverview({
  summary,
  villageMode,
  hallLevel,
  builderCount,
  builderApprenticeLevel = 0,
  goldPassDiscount,
  categoriesOrder,
  activeCategory,
  language,
  onSelectCategory,
}: ProgressOverviewProps) {
  const t = TRANSLATIONS[language];
  const locale = language === 'en' ? 'en-US' : 'pt-BR';
  const isBuilder = villageMode === 'builder';
  const hallLabel = isBuilder ? t.bhShort : t.thShort;
  const effectiveApprentice = isBuilder ? 0 : builderApprenticeLevel;
  const estimatedParallel = estimateEffectiveBuilderTimeSeconds(
    summary.builderTimeSeconds,
    builderCount,
    effectiveApprentice
  );

  const hallCandidates = useMemo(
    () =>
      isBuilder
        ? getBuilderHallSpriteCandidates(hallLevel)
        : getTownHallSpriteCandidates(hallLevel),
    [isBuilder, hallLevel]
  );
  const hallSpriteKey = `${isBuilder ? 'bh' : 'th'}:${hallLevel}`;
  const [hallFallback, setHallFallback] = useState<{ key: string; idx: number }>(
    { key: hallSpriteKey, idx: 0 }
  );
  const hallSpriteIdx =
    hallFallback.key === hallSpriteKey ? hallFallback.idx : 0;
  const hallSpriteSrc = hallCandidates[hallSpriteIdx];

  return (
    <section className="space-y-4">
      {/* Top 3 Hero Metric Cards */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {/* Overall Progress */}
        <div className="flex items-center gap-4 rounded-2xl border border-slate-200 dark:border-slate-800/90 bg-white dark:bg-gradient-to-br dark:from-slate-900 dark:to-slate-950 p-5 shadow-sm dark:shadow-lg">
          <div
            className={`relative flex h-18 w-18 shrink-0 items-center justify-center overflow-hidden rounded-2xl border bg-gradient-to-br shadow-inner ${
              isBuilder
                ? 'from-sky-500/20 to-indigo-200/60 dark:from-sky-500/20 dark:to-indigo-950/60 border-sky-400/50 dark:border-sky-500/35'
                : 'from-amber-500/20 to-orange-200/60 dark:from-amber-500/20 dark:to-orange-950/60 border-amber-400/50 dark:border-amber-500/35'
            }`}
            title={`${hallLabel} ${hallLevel}`}
          >
            {hallSpriteSrc ? (
              <img
                key={hallSpriteSrc}
                src={hallSpriteSrc}
                alt={`${hallLabel} ${hallLevel}`}
                className="h-full w-full object-contain p-1"
                onError={() =>
                  setHallFallback((prev) => ({
                    key: hallSpriteKey,
                    idx: prev.key === hallSpriteKey ? prev.idx + 1 : 1,
                  }))
                }
              />
            ) : isBuilder ? (
              <Hammer className="h-7 w-7 text-sky-600 dark:text-sky-400" />
            ) : (
              <Castle className="h-7 w-7 text-amber-600 dark:text-amber-400" />
            )}
            <span className="absolute right-1 bottom-1 rounded bg-slate-900/90 dark:bg-slate-950/90 px-1.5 py-0.5 text-[10px] font-extrabold leading-none text-amber-300 ring-1 ring-slate-700/80">
              {hallLabel} {hallLevel}
            </span>
          </div>

          <div className="min-w-0 flex-1">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 truncate text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                <TrendingUp
                  className={`h-4 w-4 shrink-0 ${
                    isBuilder
                      ? 'text-sky-500 dark:text-sky-400'
                      : 'text-amber-500 dark:text-amber-400'
                  }`}
                />
                <span className="truncate">
                  {t.overallProgress(hallLabel, hallLevel)}
                </span>
              </span>
              <span
                className={`shrink-0 text-2xl font-extrabold ${
                  isBuilder
                    ? 'text-sky-600 dark:text-sky-400'
                    : 'text-amber-600 dark:text-amber-400'
                }`}
              >
                {formatPercent(summary.overallPercent, language)}
              </span>
            </div>

            <div className="mt-3 h-3 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
              <div
                className={`h-full rounded-full transition-all duration-500 ${
                  isBuilder
                    ? 'bg-gradient-to-r from-sky-500 via-cyan-400 to-emerald-400'
                    : 'bg-gradient-to-r from-amber-500 via-yellow-400 to-emerald-500'
                }`}
                style={{ width: `${Math.min(100, summary.overallPercent)}%` }}
              />
            </div>

            <div className="mt-3 flex flex-wrap items-center justify-between gap-1 text-xs text-slate-500 dark:text-slate-400">
              <span>
                {t.levelsCompleted(
                  summary.completedLevels.toLocaleString(locale),
                  summary.totalLevels.toLocaleString(locale)
                )}
              </span>
              {goldPassDiscount > 0 && (
                <span className="rounded bg-amber-500/15 px-1.5 py-0.5 font-semibold text-amber-700 dark:text-amber-300">
                  {t.discountActive(goldPassDiscount)}
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Remaining Builder Time (shown only based on selected builder count) */}
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800/90 bg-white dark:bg-gradient-to-br dark:from-slate-900 dark:to-slate-950 p-5 shadow-sm dark:shadow-lg">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              <Clock className="h-4 w-4 text-sky-600 dark:text-sky-400" />
              {t.remainingTimeTitle}
            </span>
            <div className="flex items-center gap-1.5">
              {effectiveApprentice > 0 && (
                <span className="rounded-full bg-violet-500/15 px-2 py-0.5 text-[10px] font-semibold text-violet-700 dark:text-violet-300">
                  {t.apprenticeActiveBadge(effectiveApprentice)}
                </span>
              )}
              <span className="rounded-full bg-sky-500/10 px-2 py-0.5 text-[11px] font-semibold text-sky-700 dark:text-sky-300">
                {builderCount}x
              </span>
            </div>
          </div>

          <div className="mt-2.5 flex items-baseline gap-2">
            <span className="text-2xl font-extrabold text-slate-900 dark:text-white">
              {summary.builderTimeSeconds > 0
                ? formatDuration(estimatedParallel, language)
                : t.completedLabel}
            </span>
          </div>

          <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
            {summary.builderTimeSeconds > 0
              ? t.basedOnBuilders(builderCount, villageMode)
              : t.allMaxedForHall(hallLabel)}
          </p>
        </div>

        {/* Remaining Resources (Buildings separated from Walls) */}
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800/90 bg-white dark:bg-gradient-to-br dark:from-slate-900 dark:to-slate-950 p-5 shadow-sm dark:shadow-lg">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              {t.buildingsResourcesLabel}
            </span>
          </div>

          <div
            className={`mt-2.5 grid gap-2 ${
              isBuilder ? 'grid-cols-2' : 'grid-cols-3'
            }`}
          >
            <div className="rounded-xl border border-amber-300/60 dark:border-amber-500/20 bg-amber-50 dark:bg-amber-500/5 p-2">
              <div className="flex items-center gap-1 text-[11px] font-medium text-amber-700 dark:text-amber-300">
                <Coins className="h-3.5 w-3.5" />
                {isBuilder ? t.builderGoldLabel : t.goldLabel}
              </div>
              <div className="mt-0.5 text-sm font-bold text-amber-800 dark:text-amber-200">
                {formatResource(summary.buildingsRemainingCost.gold, language)}
              </div>
            </div>

            <div className="rounded-xl border border-fuchsia-300/60 dark:border-fuchsia-500/20 bg-fuchsia-50 dark:bg-fuchsia-500/5 p-2">
              <div className="flex items-center gap-1 text-[11px] font-medium text-fuchsia-700 dark:text-fuchsia-300">
                <Droplet className="h-3.5 w-3.5" />
                {isBuilder ? t.builderElixirLabel : t.elixirLabel}
              </div>
              <div className="mt-0.5 text-sm font-bold text-fuchsia-800 dark:text-fuchsia-200">
                {formatResource(summary.buildingsRemainingCost.elixir, language)}
              </div>
            </div>

            {!isBuilder && (
              <div className="rounded-xl border border-violet-300/60 dark:border-violet-500/20 bg-violet-50 dark:bg-violet-500/5 p-2">
                <div className="flex items-center gap-1 text-[11px] font-medium text-violet-700 dark:text-violet-300">
                  <Flame className="h-3.5 w-3.5" />
                  {t.darkElixirLabel}
                </div>
                <div className="mt-0.5 text-sm font-bold text-violet-800 dark:text-violet-200">
                  {formatResource(
                    summary.buildingsRemainingCost.dark_elixir,
                    language
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Dedicated Walls Cost Strip */}
          <div className="mt-2.5 flex items-center justify-between gap-2 rounded-xl border border-sky-300/50 dark:border-sky-500/20 bg-sky-50/70 dark:bg-sky-500/5 px-3 py-1.5 text-xs">
            <span className="inline-flex items-center gap-1.5 font-medium text-sky-700 dark:text-sky-300">
              <BrickWall className="h-3.5 w-3.5" />
              {t.wallsResourcesLabel}
            </span>
            <div className="flex items-center gap-1.5">
              <span className="font-bold text-sky-800 dark:text-sky-200">
                {formatResource(summary.wallsRemainingCost, language)}
              </span>
              {summary.wallsRemainingCost > 0 && (
                <span className="hidden text-[10px] text-slate-500 dark:text-slate-400 xl:inline">
                  • {t.wallsResourceHint}
                </span>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Category Progress Mini Cards */}
      <div
        className={`grid grid-cols-2 gap-2.5 sm:grid-cols-3 md:grid-cols-5 ${
          isBuilder ? 'lg:grid-cols-7' : 'lg:grid-cols-9'
        }`}
      >
        {categoriesOrder.map((cat) => {
          const stats = summary.categories[cat];
          if (!stats) return null;
          const meta = CATEGORY_META[cat];
          const isSelected = activeCategory === cat;
          const isMaxed = stats.totalLevels > 0 && stats.percent >= 100;

          return (
            <button
              key={cat}
              type="button"
              onClick={() => onSelectCategory(cat)}
              className={`group rounded-xl border p-3 text-left transition cursor-pointer ${
                isSelected
                  ? isBuilder
                    ? 'border-sky-500/70 bg-white dark:bg-slate-900 shadow-md shadow-sky-500/10 ring-1 ring-sky-500/30'
                    : 'border-amber-500/70 bg-white dark:bg-slate-900 shadow-md shadow-amber-500/10 ring-1 ring-amber-500/30'
                  : 'border-slate-200 dark:border-slate-800/80 bg-white/80 dark:bg-slate-900/50 hover:border-slate-300 dark:hover:border-slate-700 hover:bg-white dark:hover:bg-slate-900/80'
              }`}
            >
              <div className="flex items-center justify-between gap-1">
                <span className={`truncate text-xs font-semibold ${meta.accent}`}>
                  {t.categories[cat]}
                </span>
                <span
                  className={`shrink-0 text-xs font-bold ${
                    isMaxed
                      ? 'text-emerald-600 dark:text-emerald-400'
                      : 'text-slate-700 dark:text-slate-200'
                  }`}
                >
                  {stats.totalInstances === 0
                    ? '—'
                    : formatPercent(stats.percent, language)}
                </span>
              </div>

              <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
                <div
                  className={`h-full rounded-full transition-all duration-300 ${
                    isMaxed
                      ? 'bg-emerald-500 dark:bg-emerald-400'
                      : isBuilder
                      ? 'bg-gradient-to-r from-sky-500 to-cyan-400'
                      : 'bg-gradient-to-r from-amber-500 to-orange-400'
                  }`}
                  style={{
                    width: `${
                      stats.totalInstances === 0 ? 0 : Math.min(100, stats.percent)
                    }%`,
                  }}
                />
              </div>

              <div className="mt-1.5 truncate text-[11px] text-slate-500 dark:text-slate-400">
                {stats.totalInstances === 0
                  ? t.unlocksLater
                  : t.maxedCount(stats.maxedInstances, stats.totalInstances)}
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}
