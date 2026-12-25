import {
  CheckCircle2,
  Clock,
  Coins,
  Droplet,
  Flame,
  Gem,
  Hammer,
  Minus,
  Plus,
  Sparkles,
  Star,
  Zap,
} from 'lucide-react';
import { getMaxCountForBh } from '../data/builderCatalog';
import { getMaxCountForTh, getMaxLevelForTh } from '../data/catalog';
import { formatDuration, formatPercent, formatResource } from '../lib/formatters';
import { getEntityName, TRANSLATIONS } from '../lib/i18n';
import {
  calculateEntityRemaining,
  getNextUpgradeInfo,
  getNormalizedInstanceLevels,
} from '../lib/progressCalculator';
import { getEntityPriorityTier } from '../lib/upgradePriority';
import {
  EntityDefinition,
  GoldPassDiscount,
  Language,
  OreCost,
  ProgressMetricMode,
  ResourceType,
  VillageItemState,
  VillageMode,
} from '../types/game';
import { BuildingSprite } from './BuildingSprite';

interface BuildingCardProps {
  entity: EntityDefinition;
  villageMode: VillageMode;
  hallLevel: number;
  goldPassDiscount: GoldPassDiscount;
  progressMetric: ProgressMetricMode;
  bobUnlocked?: boolean;
  itemState?: VillageItemState;
  onlyPending: boolean;
  manualEditEnabled: boolean;
  language: Language;
  onUpdateLevels: (
    entityId: number,
    newLevels: number[],
    newTimers?: (number | null)[]
  ) => void;
}

function ResourceBadge({
  resource,
  amount,
  language,
}: {
  resource: ResourceType;
  amount: number;
  language: Language;
}) {
  if (resource === 'gold') {
    return (
      <span className="inline-flex items-center gap-1 text-amber-700 dark:text-amber-300">
        <Coins className="h-3 w-3" />
        {formatResource(amount, language)}
      </span>
    );
  }
  if (resource === 'elixir') {
    return (
      <span className="inline-flex items-center gap-1 text-fuchsia-700 dark:text-fuchsia-300">
        <Droplet className="h-3 w-3" />
        {formatResource(amount, language)}
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1 text-violet-700 dark:text-violet-300">
      <Flame className="h-3 w-3" />
      {formatResource(amount, language)}
    </span>
  );
}

function OreCostBadges({
  oreCost,
  language,
}: {
  oreCost: OreCost;
  language: Language;
}) {
  if (oreCost.shiny === 0 && oreCost.glowy === 0 && oreCost.starry === 0) {
    return null;
  }
  return (
    <span className="inline-flex flex-wrap items-center gap-2">
      {oreCost.shiny > 0 && (
        <span className="inline-flex items-center gap-0.5 font-semibold text-sky-600 dark:text-sky-300">
          <Gem className="h-3 w-3" />
          {formatResource(oreCost.shiny, language)}
        </span>
      )}
      {oreCost.glowy > 0 && (
        <span className="inline-flex items-center gap-0.5 font-semibold text-fuchsia-600 dark:text-fuchsia-300">
          <Sparkles className="h-3 w-3" />
          {formatResource(oreCost.glowy, language)}
        </span>
      )}
      {oreCost.starry > 0 && (
        <span className="inline-flex items-center gap-0.5 font-semibold text-amber-600 dark:text-amber-300">
          <Star className="h-3 w-3" />
          {formatResource(oreCost.starry, language)}
        </span>
      )}
    </span>
  );
}

export function BuildingCard({
  entity,
  villageMode,
  hallLevel,
  goldPassDiscount,
  progressMetric,
  bobUnlocked = false,
  itemState,
  onlyPending,
  manualEditEnabled,
  language,
  onUpdateLevels,
}: BuildingCardProps) {
  const t = TRANSLATIONS[language];
  const isBuilder = villageMode === 'builder';
  const hallLabel = isBuilder ? t.bhShort : t.thShort;
  const displayName = getEntityName(entity, language);
  const maxCount = isBuilder
    ? getMaxCountForBh(entity, hallLevel)
    : getMaxCountForTh(entity, hallLevel);
  const maxLevel = getMaxLevelForTh(entity, hallLevel);

  if (maxCount === 0 || maxLevel === 0) return null;

  const levels = getNormalizedInstanceLevels(entity, hallLevel, itemState);
  const timers = levels.map((_, idx) => itemState?.timers?.[idx] ?? null);
  const stats = calculateEntityRemaining(
    entity,
    hallLevel,
    goldPassDiscount,
    itemState,
    progressMetric
  );
  const isAllMaxed = stats.maxedInstances === stats.totalInstances;

  if (onlyPending && isAllMaxed) return null;

  const representativeLevel = Math.max(...levels, 0);
  const priorityTier = getEntityPriorityTier(entity, { bobUnlocked });
  const priorityBadgeStyle =
    priorityTier === 1
      ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 ring-emerald-500/30'
      : priorityTier === 2
      ? 'bg-sky-500/15 text-sky-700 dark:text-sky-300 ring-sky-500/30'
      : priorityTier === 3
      ? 'bg-amber-500/15 text-amber-700 dark:text-amber-300 ring-amber-500/30'
      : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 ring-slate-200 dark:ring-slate-700';

  const handleSetSingleLevel = (index: number, nextLevel: number) => {
    const clamped = Math.max(0, Math.min(maxLevel, nextLevel));
    const updated = [...levels];
    updated[index] = clamped;
    const updatedTimers = [...timers];
    updatedTimers[index] = null;
    onUpdateLevels(entity.id, updated, updatedTimers);
  };

  const handleMaxAll = () => {
    onUpdateLevels(
      entity.id,
      Array(maxCount).fill(maxLevel),
      Array(maxCount).fill(null)
    );
  };

  const handleUpgradeWallBatch = (fromLevel: number, delta: number, amount: number) => {
    const updated = [...levels];
    let changed = 0;
    for (let i = 0; i < updated.length && changed < amount; i++) {
      if (updated[i] === fromLevel) {
        const target = Math.max(0, Math.min(maxLevel, fromLevel + delta));
        if (target !== updated[i]) {
          updated[i] = target;
          changed++;
        }
      }
    }
    if (changed > 0) {
      updated.sort((a, b) => b - a);
      onUpdateLevels(entity.id, updated, Array(maxCount).fill(null));
    }
  };

  return (
    <article className="flex flex-col rounded-2xl border border-slate-200 dark:border-slate-800/90 bg-white dark:bg-slate-900/75 p-4 shadow-sm dark:shadow-lg transition hover:border-slate-300 dark:hover:border-slate-700/90">
      {/* Card Header */}
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <BuildingSprite
            category={entity.category}
            slug={entity.slug}
            name={displayName}
            level={representativeLevel}
            language={language}
            size="md"
          />
          <div>
            <div className="flex flex-wrap items-center gap-1.5">
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                {displayName}
              </h3>
              {entity.subGroup && (
                <span
                  className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ring-1 ${
                    entity.subGroup === 'legendary_equipment'
                      ? 'bg-gradient-to-r from-amber-500/20 to-yellow-400/20 text-amber-700 dark:text-amber-300 ring-amber-500/50'
                      : entity.subGroup === 'epic_equipment'
                      ? 'bg-fuchsia-500/15 text-fuchsia-700 dark:text-fuchsia-300 ring-fuchsia-500/35'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 ring-slate-200 dark:ring-slate-700'
                  }`}
                >
                  {t.subGroups[entity.subGroup]}
                </span>
              )}
              {entity.heroOwner && (
                <span className="rounded-full bg-indigo-500/10 px-2 py-0.5 text-[10px] font-semibold text-indigo-700 dark:text-indigo-300 ring-1 ring-indigo-500/25">
                  {t.heroNames[entity.heroOwner]}
                </span>
              )}
              {isAllMaxed ? (
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-2 py-0.5 text-[11px] font-semibold text-emerald-700 dark:text-emerald-300 ring-1 ring-emerald-500/30">
                  <CheckCircle2 className="h-3 w-3" />
                  {t.maxForHallBadge(hallLabel, hallLevel)}
                </span>
              ) : (
                <>
                  <span className="rounded-full bg-slate-100 dark:bg-slate-800 px-2 py-0.5 text-[11px] font-semibold text-slate-600 dark:text-slate-300">
                    {t.maxedCount(stats.maxedInstances, stats.totalInstances)}
                  </span>
                  {entity.category !== 'equipment' && (
                    <span
                      className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ring-1 ${priorityBadgeStyle}`}
                    >
                      {t.priorityLabels[priorityTier]}
                    </span>
                  )}
                </>
              )}
            </div>

            <div className="mt-1 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-slate-500 dark:text-slate-400">
              <span>{t.maxLevelForHall(hallLabel, hallLevel, maxLevel)}</span>
              <span>•</span>
              <span className="font-semibold text-amber-600 dark:text-amber-300">
                {formatPercent(stats.percent, language)}
              </span>
              {stats.remainingTimeSeconds > 0 && (
                <>
                  <span>•</span>
                  <span className="inline-flex items-center gap-1 text-sky-600 dark:text-sky-300">
                    <Clock className="h-3 w-3" />
                    {formatDuration(stats.remainingTimeSeconds, language)}
                  </span>
                </>
              )}
            </div>
          </div>
        </div>

        {manualEditEnabled && !isAllMaxed && (
          <button
            type="button"
            onClick={handleMaxAll}
            className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-amber-500/40 bg-amber-500/10 px-2.5 py-1 text-xs font-semibold text-amber-700 dark:text-amber-300 transition hover:bg-amber-500/20 cursor-pointer"
            title={t.maxAllTitle(displayName, maxLevel)}
          >
            <Zap className="h-3 w-3" />
            {t.maxAllButton}
          </button>
        )}
      </div>

      {/* Card Progress Bar */}
      <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
        <div
          className={`h-full rounded-full transition-all duration-300 ${
            isAllMaxed
              ? 'bg-emerald-500 dark:bg-emerald-400'
              : isBuilder
              ? 'bg-gradient-to-r from-sky-500 to-cyan-400'
              : 'bg-gradient-to-r from-amber-500 to-orange-400'
          }`}
          style={{ width: `${Math.min(100, stats.percent)}%` }}
        />
      </div>

      {/* Grouped View (Walls) */}
      {entity.isGrouped ? (
        <div className="mt-4 space-y-2.5">
          {(() => {
            const countsByLevel = new Map<number, number>();
            for (const lvl of levels) {
              countsByLevel.set(lvl, (countsByLevel.get(lvl) ?? 0) + 1);
            }
            const sortedLevels = Array.from(countsByLevel.entries()).sort(
              (a, b) => b[0] - a[0]
            );

            return sortedLevels.map(([lvl, count]) => {
              const nextInfo = getNextUpgradeInfo(
                entity,
                lvl,
                hallLevel,
                goldPassDiscount
              );
              const isRowMax = lvl >= maxLevel;

              return (
                <div
                  key={lvl}
                  className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-200 dark:border-slate-800/80 bg-slate-50 dark:bg-slate-950/60 px-3 py-2"
                >
                  <div className="flex items-center gap-2.5">
                    <BuildingSprite
                      category={entity.category}
                      slug={entity.slug}
                      name={displayName}
                      level={lvl}
                      language={language}
                      size="sm"
                    />
                    <div>
                      <div className="flex items-center gap-2 text-sm font-semibold text-slate-900 dark:text-white">
                        <span>{lvl === 0 ? t.notBuilt : t.levelLabel(lvl)}</span>
                        <span className="rounded bg-sky-100 dark:bg-slate-800 px-1.5 py-0.5 text-xs text-sky-700 dark:text-sky-300">
                          {count}x
                        </span>
                      </div>
                      {nextInfo ? (
                        <div className="mt-0.5 text-[11px] text-slate-500 dark:text-slate-400">
                          {t.nextLevelEach(nextInfo.nextLevel)}{' '}
                          <ResourceBadge
                            resource={nextInfo.resource}
                            amount={nextInfo.cost}
                            language={language}
                          />{' '}
                          {t.eachLabel}
                        </div>
                      ) : (
                        <div className="mt-0.5 text-[11px] text-emerald-600 dark:text-emerald-400">
                          {t.atMaxForHall(hallLabel, hallLevel)}
                        </div>
                      )}
                    </div>
                  </div>

                  {manualEditEnabled && (
                    <div className="flex items-center gap-1">
                      {lvl > 0 && (
                        <button
                          type="button"
                          onClick={() => handleUpgradeWallBatch(lvl, -1, 1)}
                          className="rounded-md border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-2 py-1 text-xs font-semibold text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                          title={t.reduceOneWallTitle}
                        >
                          -1
                        </button>
                      )}
                      {!isRowMax && (
                        <>
                          <button
                            type="button"
                            onClick={() => handleUpgradeWallBatch(lvl, 1, 1)}
                            className="rounded-md border border-amber-500/40 bg-amber-500/15 px-2 py-1 text-xs font-semibold text-amber-700 dark:text-amber-300 hover:bg-amber-500/25 cursor-pointer"
                          >
                            +1
                          </button>
                          {count >= 10 && (
                            <button
                              type="button"
                              onClick={() => handleUpgradeWallBatch(lvl, 1, 10)}
                              className="rounded-md border border-amber-500/40 bg-amber-500/15 px-2 py-1 text-xs font-semibold text-amber-700 dark:text-amber-300 hover:bg-amber-500/25 cursor-pointer"
                            >
                              +10
                            </button>
                          )}
                          {count >= 25 && (
                            <button
                              type="button"
                              onClick={() => handleUpgradeWallBatch(lvl, 1, 25)}
                              className="rounded-md border border-amber-500/40 bg-amber-500/15 px-2 py-1 text-xs font-semibold text-amber-700 dark:text-amber-300 hover:bg-amber-500/25 cursor-pointer"
                            >
                              +25
                            </button>
                          )}
                        </>
                      )}
                    </div>
                  )}
                </div>
              );
            });
          })()}
        </div>
      ) : (
        /* Individual Instances List */
        <div className="mt-4 space-y-2">
          {levels.map((lvl, idx) => {
            const isMax = lvl >= maxLevel;
            if (onlyPending && isMax) return null;

            const nextInfo = getNextUpgradeInfo(
              entity,
              lvl,
              hallLevel,
              goldPassDiscount
            );
            const activeTimer = timers[idx];
            const pct = maxLevel > 0 ? (lvl / maxLevel) * 100 : 100;

            return (
              <div
                key={idx}
                className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-200 dark:border-slate-800/70 bg-slate-50 dark:bg-slate-950/60 px-3 py-2"
              >
                <div className="flex min-w-[160px] flex-1 items-center gap-2.5">
                  {maxCount > 1 && (
                    <BuildingSprite
                      category={entity.category}
                      slug={entity.slug}
                      name={`${displayName} #${idx + 1}`}
                      level={lvl}
                      language={language}
                      size="sm"
                    />
                  )}
                  <div className="flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      {maxCount > 1 && (
                        <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                          #{idx + 1}
                        </span>
                      )}
                      <span
                        className={`text-sm font-bold ${
                          isMax
                            ? 'text-emerald-600 dark:text-emerald-400'
                            : 'text-slate-900 dark:text-white'
                        }`}
                      >
                        {t.lvlShort} {lvl}
                        <span className="text-xs font-normal text-slate-400 dark:text-slate-500">
                          /{maxLevel}
                        </span>
                      </span>

                      {activeTimer && activeTimer > 0 && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-sky-500/15 px-2 py-0.5 text-[10px] font-semibold text-sky-700 dark:text-sky-300 ring-1 ring-sky-500/30">
                          <Hammer className="h-2.5 w-2.5" />
                          {formatDuration(activeTimer, language)}
                        </span>
                      )}
                    </div>

                    {/* Mini Bar */}
                    <div className="mt-1.5 h-1 w-full max-w-[180px] overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
                      <div
                        className={`h-full rounded-full ${
                          isMax
                            ? 'bg-emerald-500 dark:bg-emerald-400'
                            : isBuilder
                            ? 'bg-sky-500 dark:bg-sky-400'
                            : 'bg-amber-500 dark:bg-amber-400'
                        }`}
                        style={{ width: `${Math.min(100, pct)}%` }}
                      />
                    </div>

                    {/* Next Upgrade Info */}
                    {nextInfo && (
                      <div className="mt-1 flex flex-wrap items-center gap-2 text-[11px] text-slate-500 dark:text-slate-400">
                        {entity.category === 'equipment' && nextInfo.oreCost ? (
                          lvl === 0 ? (
                            <span className="italic text-slate-400 dark:text-slate-500">
                              {t.notUnlockedLabel}
                            </span>
                          ) : (
                            <OreCostBadges
                              oreCost={nextInfo.oreCost}
                              language={language}
                            />
                          )
                        ) : (
                          <>
                            <ResourceBadge
                              resource={nextInfo.resource}
                              amount={nextInfo.cost}
                              language={language}
                            />
                            <span>•</span>
                            <span>
                              {formatDuration(nextInfo.buildTimeSeconds, language)}
                            </span>
                          </>
                        )}
                      </div>
                    )}
                  </div>
                </div>

                {/* Quick Controls (- / + / Máx) — shown only when Manual Edit is enabled */}
                {manualEditEnabled && (
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      disabled={lvl <= 0}
                      onClick={() => handleSetSingleLevel(idx, lvl - 1)}
                      className="flex h-7 w-7 items-center justify-center rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 transition hover:bg-slate-100 dark:hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-35 cursor-pointer"
                      title={t.decreaseLevelTitle}
                    >
                      <Minus className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      disabled={isMax}
                      onClick={() => handleSetSingleLevel(idx, lvl + 1)}
                      className="flex h-7 w-7 items-center justify-center rounded-lg border border-amber-500/40 bg-amber-500/15 text-amber-700 dark:text-amber-300 transition hover:bg-amber-500/25 disabled:cursor-not-allowed disabled:opacity-35 cursor-pointer"
                      title={t.increaseLevelTitle}
                    >
                      <Plus className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      disabled={isMax}
                      onClick={() => handleSetSingleLevel(idx, maxLevel)}
                      className="h-7 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-2 text-[11px] font-semibold text-slate-700 dark:text-slate-300 transition hover:border-emerald-500/50 hover:text-emerald-700 dark:hover:text-emerald-300 disabled:cursor-not-allowed disabled:opacity-35 cursor-pointer"
                      title={t.setMaxLevelTitle(maxLevel)}
                    >
                      {t.maxShort}
                    </button>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </article>
  );
}
