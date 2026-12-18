import {
  CheckCircle2,
  Clock,
  Coins,
  Droplet,
  Flame,
  Hammer,
  Minus,
  Plus,
  Zap,
} from 'lucide-react';
import { getMaxCountForTh, getMaxLevelForTh } from '../data/catalog';
import { formatDuration, formatPercent, formatResource } from '../lib/formatters';
import {
  calculateEntityRemaining,
  getNextUpgradeInfo,
  getNormalizedInstanceLevels,
} from '../lib/progressCalculator';
import {
  EntityDefinition,
  GoldPassDiscount,
  ResourceType,
  VillageItemState,
} from '../types/game';
import { BuildingSprite } from './BuildingSprite';

interface BuildingCardProps {
  entity: EntityDefinition;
  townHallLevel: number;
  goldPassDiscount: GoldPassDiscount;
  itemState?: VillageItemState;
  onlyPending: boolean;
  onUpdateLevels: (entityId: number, newLevels: number[], newTimers?: (number | null)[]) => void;
}

function ResourceBadge({
  resource,
  amount,
}: {
  resource: ResourceType;
  amount: number;
}) {
  if (resource === 'gold') {
    return (
      <span className="inline-flex items-center gap-1 text-amber-300">
        <Coins className="h-3 w-3" />
        {formatResource(amount)}
      </span>
    );
  }
  if (resource === 'elixir') {
    return (
      <span className="inline-flex items-center gap-1 text-fuchsia-300">
        <Droplet className="h-3 w-3" />
        {formatResource(amount)}
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1 text-violet-300">
      <Flame className="h-3 w-3" />
      {formatResource(amount)}
    </span>
  );
}

export function BuildingCard({
  entity,
  townHallLevel,
  goldPassDiscount,
  itemState,
  onlyPending,
  onUpdateLevels,
}: BuildingCardProps) {
  const maxCount = getMaxCountForTh(entity, townHallLevel);
  const maxLevel = getMaxLevelForTh(entity, townHallLevel);

  if (maxCount === 0 || maxLevel === 0) return null;

  const levels = getNormalizedInstanceLevels(entity, townHallLevel, itemState);
  const timers = levels.map((_, idx) => itemState?.timers?.[idx] ?? null);
  const stats = calculateEntityRemaining(
    entity,
    townHallLevel,
    goldPassDiscount,
    itemState
  );
  const isAllMaxed = stats.maxedInstances === stats.totalInstances;

  if (onlyPending && isAllMaxed) return null;

  const representativeLevel = Math.max(...levels, 0);

  const handleSetSingleLevel = (index: number, nextLevel: number) => {
    const clamped = Math.max(0, Math.min(maxLevel, nextLevel));
    const updated = [...levels];
    updated[index] = clamped;
    const updatedTimers = [...timers];
    // Clear active timer if the user manually edits the instance level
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

  // Bulk wall helper: upgrade `amount` walls currently at `fromLevel` to `fromLevel + 1`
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
    <article className="flex flex-col rounded-2xl border border-slate-800/90 bg-slate-900/75 p-4 shadow-lg transition hover:border-slate-700/90">
      {/* Card Header */}
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <BuildingSprite
            category={entity.category}
            slug={entity.slug}
            name={entity.name}
            level={representativeLevel}
            size="md"
          />
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="text-base font-bold text-white">{entity.name}</h3>
              {isAllMaxed ? (
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-2 py-0.5 text-[11px] font-semibold text-emerald-300 ring-1 ring-emerald-500/30">
                  <CheckCircle2 className="h-3 w-3" />
                  Máx CV {townHallLevel}
                </span>
              ) : (
                <span className="rounded-full bg-slate-800 px-2 py-0.5 text-[11px] font-semibold text-slate-300">
                  {stats.maxedInstances}/{stats.totalInstances} no máx
                </span>
              )}
            </div>

            <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-400">
              <span>Máx CV {townHallLevel}: Nv. {maxLevel}</span>
              <span>•</span>
              <span className="font-semibold text-amber-300">
                {formatPercent(stats.percent)}
              </span>
              {stats.remainingTimeSeconds > 0 && (
                <>
                  <span>•</span>
                  <span className="inline-flex items-center gap-1 text-sky-300">
                    <Clock className="h-3 w-3" />
                    {formatDuration(stats.remainingTimeSeconds)}
                  </span>
                </>
              )}
            </div>
          </div>
        </div>

        {!isAllMaxed && (
          <button
            type="button"
            onClick={handleMaxAll}
            className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-amber-500/30 bg-amber-500/10 px-2.5 py-1 text-xs font-semibold text-amber-300 transition hover:bg-amber-500/20 cursor-pointer"
            title={`Definir todas as instâncias de ${entity.name} para Nv. ${maxLevel}`}
          >
            <Zap className="h-3 w-3" />
            Máx todos
          </button>
        )}
      </div>

      {/* Card Progress Bar */}
      <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-slate-800">
        <div
          className={`h-full rounded-full transition-all duration-300 ${
            isAllMaxed
              ? 'bg-emerald-400'
              : 'bg-gradient-to-r from-amber-500 to-orange-400'
          }`}
          style={{ width: `${Math.min(100, stats.percent)}%` }}
        />
      </div>

      {/* Grouped View (e.g., Walls) */}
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
                townHallLevel,
                goldPassDiscount
              );
              const isRowMax = lvl >= maxLevel;

              return (
                <div
                  key={lvl}
                  className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-800/80 bg-slate-950/60 px-3 py-2"
                >
                  <div className="flex items-center gap-2.5">
                    <BuildingSprite
                      category={entity.category}
                      slug={entity.slug}
                      name={entity.name}
                      level={lvl}
                      size="sm"
                    />
                    <div>
                      <div className="flex items-center gap-2 text-sm font-semibold text-white">
                        <span>{lvl === 0 ? 'Não construídos' : `Nível ${lvl}`}</span>
                        <span className="rounded bg-slate-800 px-1.5 py-0.5 text-xs text-sky-300">
                          {count}x
                        </span>
                      </div>
                      {nextInfo ? (
                        <div className="mt-0.5 text-[11px] text-slate-400">
                          Próx. Nv. {nextInfo.nextLevel}:{' '}
                          <ResourceBadge
                            resource={nextInfo.resource}
                            amount={nextInfo.cost}
                          />{' '}
                          cada
                        </div>
                      ) : (
                        <div className="mt-0.5 text-[11px] text-emerald-400">
                          No nível máximo do CV {townHallLevel}
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center gap-1">
                    {lvl > 0 && (
                      <button
                        type="button"
                        onClick={() => handleUpgradeWallBatch(lvl, -1, 1)}
                        className="rounded-md border border-slate-700 bg-slate-900 px-2 py-1 text-xs font-semibold text-slate-300 hover:bg-slate-800 cursor-pointer"
                        title="Reduzir 1 muro deste nível"
                      >
                        -1
                      </button>
                    )}
                    {!isRowMax && (
                      <>
                        <button
                          type="button"
                          onClick={() => handleUpgradeWallBatch(lvl, 1, 1)}
                          className="rounded-md border border-amber-500/40 bg-amber-500/15 px-2 py-1 text-xs font-semibold text-amber-300 hover:bg-amber-500/25 cursor-pointer"
                        >
                          +1
                        </button>
                        {count >= 10 && (
                          <button
                            type="button"
                            onClick={() => handleUpgradeWallBatch(lvl, 1, 10)}
                            className="rounded-md border border-amber-500/40 bg-amber-500/15 px-2 py-1 text-xs font-semibold text-amber-300 hover:bg-amber-500/25 cursor-pointer"
                          >
                            +10
                          </button>
                        )}
                        {count >= 25 && (
                          <button
                            type="button"
                            onClick={() => handleUpgradeWallBatch(lvl, 1, 25)}
                            className="rounded-md border border-amber-500/40 bg-amber-500/15 px-2 py-1 text-xs font-semibold text-amber-300 hover:bg-amber-500/25 cursor-pointer"
                          >
                            +25
                          </button>
                        )}
                      </>
                    )}
                  </div>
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
              townHallLevel,
              goldPassDiscount
            );
            const activeTimer = timers[idx];
            const pct = maxLevel > 0 ? (lvl / maxLevel) * 100 : 100;

            return (
              <div
                key={idx}
                className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-800/70 bg-slate-950/60 px-3 py-2"
              >
                <div className="min-w-[140px] flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-xs font-semibold text-slate-400">
                      #{idx + 1}
                    </span>
                    <span
                      className={`text-sm font-bold ${
                        isMax ? 'text-emerald-400' : 'text-white'
                      }`}
                    >
                      Nv. {lvl}
                      <span className="text-xs font-normal text-slate-500">
                        /{maxLevel}
                      </span>
                    </span>

                    {activeTimer && activeTimer > 0 && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-sky-500/15 px-2 py-0.5 text-[10px] font-semibold text-sky-300 ring-1 ring-sky-500/30">
                        <Hammer className="h-2.5 w-2.5" />
                        {formatDuration(activeTimer)}
                      </span>
                    )}
                  </div>

                  {/* Mini Bar */}
                  <div className="mt-1.5 h-1 w-full max-w-[180px] overflow-hidden rounded-full bg-slate-800">
                    <div
                      className={`h-full rounded-full ${
                        isMax ? 'bg-emerald-400' : 'bg-amber-400'
                      }`}
                      style={{ width: `${Math.min(100, pct)}%` }}
                    />
                  </div>

                  {/* Next Upgrade Info */}
                  {nextInfo && (
                    <div className="mt-1 flex flex-wrap items-center gap-2 text-[11px] text-slate-400">
                      <ResourceBadge
                        resource={nextInfo.resource}
                        amount={nextInfo.cost}
                      />
                      <span>•</span>
                      <span>{formatDuration(nextInfo.buildTimeSeconds)}</span>
                    </div>
                  )}
                </div>

                {/* Quick Controls (- / + / Máx) */}
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    disabled={lvl <= 0}
                    onClick={() => handleSetSingleLevel(idx, lvl - 1)}
                    className="flex h-7 w-7 items-center justify-center rounded-lg border border-slate-700 bg-slate-900 text-slate-300 transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-35 cursor-pointer"
                    title="Diminuir nível"
                  >
                    <Minus className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    disabled={isMax}
                    onClick={() => handleSetSingleLevel(idx, lvl + 1)}
                    className="flex h-7 w-7 items-center justify-center rounded-lg border border-amber-500/40 bg-amber-500/15 text-amber-300 transition hover:bg-amber-500/25 disabled:cursor-not-allowed disabled:opacity-35 cursor-pointer"
                    title="Aumentar nível"
                  >
                    <Plus className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    disabled={isMax}
                    onClick={() => handleSetSingleLevel(idx, maxLevel)}
                    className="h-7 rounded-lg border border-slate-700 bg-slate-900 px-2 text-[11px] font-semibold text-slate-300 transition hover:border-emerald-500/50 hover:text-emerald-300 disabled:cursor-not-allowed disabled:opacity-35 cursor-pointer"
                    title={`Definir para o nível máximo (${maxLevel})`}
                  >
                    Máx
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </article>
  );
}
