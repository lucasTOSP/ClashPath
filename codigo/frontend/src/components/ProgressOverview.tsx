import { useMemo, useState } from 'react';
import {
  BrickWall,
  Calendar,
  Castle,
  Clock,
  Coins,
  Droplet,
  Flame,
  FlaskConical,
  Hammer,
  PawPrint,
  Share2,
  TrendingUp,
} from 'lucide-react';
import { MAX_BH } from '../data/builderCatalog';
import { CATEGORY_META, MAX_TH } from '../data/catalog';
import {
  getBuilderHallSpriteCandidates,
  getTownHallSpriteCandidates,
} from '../lib/assetResolver';
import {
  formatDuration,
  formatEstimatedDate,
  formatPercent,
  formatResource,
} from '../lib/formatters';
import { TRANSLATIONS } from '../lib/i18n';
import {
  estimateEffectiveBuilderTimeSeconds,
  estimateEffectiveLabTimeSeconds,
} from '../lib/progressCalculator';
import {
  Category,
  Language,
  ProgressMetricMode,
  ProgressTargetMode,
  VillageMode,
  VillageProgressSummary,
} from '../types/game';

interface ProgressOverviewProps {
  summary: VillageProgressSummary;
  villageMode: VillageMode;
  hallLevel: number;
  targetMode: ProgressTargetMode;
  onChangeTargetMode: (mode: ProgressTargetMode) => void;
  progressMetric: ProgressMetricMode;
  onChangeProgressMetric: (metric: ProgressMetricMode) => void;
  builderCount: number;
  builderApprenticeLevel?: number;
  labAssistantLevel?: number;
  goldPassDiscount: number;
  categoriesOrder: Category[];
  activeCategory: Category;
  language: Language;
  onSelectCategory: (cat: Category) => void;
  onOpenShareModal: () => void;
}

export function ProgressOverview({
  summary,
  villageMode,
  hallLevel,
  targetMode,
  onChangeTargetMode,
  progressMetric,
  onChangeProgressMetric,
  builderCount,
  builderApprenticeLevel = 0,
  labAssistantLevel = 0,
  goldPassDiscount,
  categoriesOrder,
  activeCategory,
  language,
  onSelectCategory,
  onOpenShareModal,
}: ProgressOverviewProps) {
  const t = TRANSLATIONS[language];
  const locale = language === 'en' ? 'en-US' : 'pt-BR';
  const isBuilder = villageMode === 'builder';
  const hallLabel = isBuilder ? t.bhShort : t.thShort;
  const maxGameHall = isBuilder ? MAX_BH : MAX_TH;
  const isFullMax = targetMode === 'full_max' && hallLevel < maxGameHall;
  const displayTargetHall = isFullMax ? maxGameHall : hallLevel;
  const effectiveApprentice = isBuilder ? 0 : builderApprenticeLevel;
  const effectiveLabAssistant = isBuilder ? 0 : labAssistantLevel;
  const estimatedParallel = estimateEffectiveBuilderTimeSeconds(
    summary.builderTimeSeconds,
    builderCount,
    effectiveApprentice
  );
  const estimatedLabSeconds =
    summary.labTimeSeconds > 0
      ? estimateEffectiveLabTimeSeconds(
          summary.labTimeSeconds,
          effectiveLabAssistant
        )
      : 0;
  const hasLabCategory =
    (summary.categories[isBuilder ? 'bb_laboratory' : 'laboratory']
      ?.totalInstances ?? 0) > 0;
  const hasPetsCategory =
    !isBuilder && (summary.categories.pets?.totalInstances ?? 0) > 0;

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
                  {t.overallProgress(hallLabel, displayTargetHall)}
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

            <div className="mt-2 flex flex-wrap items-center gap-1.5">
              {hallLevel < maxGameHall && (
                <div className="inline-flex rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-100/80 dark:bg-slate-950/70 p-0.5 text-[11px]">
                  <button
                    type="button"
                    onClick={() => onChangeTargetMode('current_hall')}
                    className={`rounded-md px-2 py-0.5 font-semibold transition cursor-pointer ${
                      !isFullMax
                        ? isBuilder
                          ? 'bg-sky-500 text-white shadow-sm'
                          : 'bg-amber-500 text-slate-950 shadow-sm'
                        : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                    }`}
                  >
                    {t.targetCurrentHall(hallLabel, hallLevel)}
                  </button>
                  <button
                    type="button"
                    onClick={() => onChangeTargetMode('full_max')}
                    className={`rounded-md px-2 py-0.5 font-semibold transition cursor-pointer ${
                      isFullMax
                        ? isBuilder
                          ? 'bg-sky-500 text-white shadow-sm'
                          : 'bg-amber-500 text-slate-950 shadow-sm'
                        : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                    }`}
                  >
                    {t.targetFullMax(hallLabel, maxGameHall)}
                  </button>
                </div>
              )}

              <div className="inline-flex rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-100/80 dark:bg-slate-950/70 p-0.5 text-[11px]">
                <button
                  type="button"
                  onClick={() => onChangeProgressMetric('time')}
                  title={t.metricByTimeTooltip}
                  className={`rounded-md px-2 py-0.5 font-semibold transition cursor-pointer ${
                    progressMetric === 'time'
                      ? 'bg-emerald-500 text-slate-950 shadow-sm'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  {t.metricByTimeLabel}
                </button>
                <button
                  type="button"
                  onClick={() => onChangeProgressMetric('levels')}
                  title={t.metricByLevelsTooltip}
                  className={`rounded-md px-2 py-0.5 font-semibold transition cursor-pointer ${
                    progressMetric === 'levels'
                      ? 'bg-emerald-500 text-slate-950 shadow-sm'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  {t.metricByLevelsLabel}
                </button>
              </div>
            </div>

            <div className="mt-2.5 h-3 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
              <div
                className={`h-full rounded-full transition-all duration-500 ${
                  isBuilder
                    ? 'bg-gradient-to-r from-sky-500 via-cyan-400 to-emerald-400'
                    : 'bg-gradient-to-r from-amber-500 via-yellow-400 to-emerald-500'
                }`}
                style={{ width: `${Math.min(100, summary.overallPercent)}%` }}
              />
            </div>

            <div className="mt-3 flex flex-wrap items-center justify-between gap-1.5 text-xs text-slate-500 dark:text-slate-400">
              <span
                title={
                  progressMetric === 'time'
                    ? t.metricByTimeTooltip
                    : t.metricByLevelsTooltip
                }
              >
                {progressMetric === 'time' && summary.totalTimeSeconds > 0
                  ? t.timeCompleted(
                      formatDuration(summary.completedTimeSeconds, language),
                      formatDuration(summary.totalTimeSeconds, language)
                    )
                  : t.levelsCompleted(
                      summary.completedLevels.toLocaleString(locale),
                      summary.totalLevels.toLocaleString(locale)
                    )}
              </span>
              <div className="flex items-center gap-1.5">
                {goldPassDiscount > 0 && (
                  <span className="rounded bg-amber-500/15 px-1.5 py-0.5 font-semibold text-amber-700 dark:text-amber-300">
                    {t.discountActive(goldPassDiscount)}
                  </span>
                )}
                <button
                  type="button"
                  onClick={onOpenShareModal}
                  className="inline-flex items-center gap-1 rounded-md border border-slate-200 dark:border-slate-700/80 bg-slate-50 dark:bg-slate-900 px-2 py-0.5 text-[11px] font-semibold text-slate-600 dark:text-slate-300 transition hover:border-amber-500/50 hover:text-amber-700 dark:hover:text-amber-300 cursor-pointer"
                  title={t.shareModalTitle}
                >
                  <Share2 className="h-3 w-3" />
                  {t.shareProgressButton}
                </button>
              </div>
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

          <div className="mt-2.5 flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
            <span className="text-2xl font-extrabold text-slate-900 dark:text-white">
              {summary.builderTimeSeconds > 0
                ? formatDuration(estimatedParallel, language)
                : t.completedLabel}
            </span>
            {summary.builderTimeSeconds > 0 && (
              <span className="inline-flex items-center gap-1 rounded-md bg-slate-100 dark:bg-slate-800/80 px-2 py-0.5 text-[11px] font-semibold text-slate-600 dark:text-slate-300">
                <Calendar className="h-3 w-3 text-sky-500 dark:text-sky-400" />
                {t.estimatedDatePrefix(
                  formatEstimatedDate(estimatedParallel, language)
                )}
              </span>
            )}
          </div>

          <p className="mt-1.5 text-xs text-slate-500 dark:text-slate-400">
            {summary.builderTimeSeconds > 0
              ? t.basedOnBuilders(builderCount, villageMode)
              : t.allMaxedForHall(hallLabel)}
          </p>

          {(hasLabCategory || hasPetsCategory) && (
            <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-slate-200/80 dark:border-slate-800/80 pt-2.5 text-[11px]">
              {hasLabCategory && (
                <span
                  className="inline-flex items-center gap-1 rounded-lg border border-cyan-300/50 dark:border-cyan-500/25 bg-cyan-50/70 dark:bg-cyan-500/10 px-2 py-1 font-semibold text-cyan-800 dark:text-cyan-300"
                  title={
                    estimatedLabSeconds > 0
                      ? t.estimatedDatePrefix(
                          formatEstimatedDate(estimatedLabSeconds, language)
                        )
                      : undefined
                  }
                >
                  <FlaskConical className="h-3 w-3 shrink-0" />
                  <span>
                    {isBuilder ? t.starLabQueueLabel : t.labQueueLabel}:
                  </span>
                  <span>
                    {estimatedLabSeconds > 0
                      ? `${formatDuration(
                          estimatedLabSeconds,
                          language
                        )} · ${formatEstimatedDate(
                          estimatedLabSeconds,
                          language
                        )}`
                      : t.completedLabel}
                  </span>
                </span>
              )}

              {hasPetsCategory && (
                <span
                  className="inline-flex items-center gap-1 rounded-lg border border-pink-300/50 dark:border-pink-500/25 bg-pink-50/70 dark:bg-pink-500/10 px-2 py-1 font-semibold text-pink-800 dark:text-pink-300"
                  title={
                    summary.petTimeSeconds > 0
                      ? t.estimatedDatePrefix(
                          formatEstimatedDate(summary.petTimeSeconds, language)
                        )
                      : undefined
                  }
                >
                  <PawPrint className="h-3 w-3 shrink-0" />
                  <span>{t.petsQueueLabel}:</span>
                  <span>
                    {summary.petTimeSeconds > 0
                      ? `${formatDuration(
                          summary.petTimeSeconds,
                          language
                        )} · ${formatEstimatedDate(
                          summary.petTimeSeconds,
                          language
                        )}`
                      : t.completedLabel}
                  </span>
                </span>
              )}
            </div>
          )}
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
