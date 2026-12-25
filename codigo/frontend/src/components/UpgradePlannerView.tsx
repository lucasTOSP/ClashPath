import { useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowDown,
  ArrowUp,
  Calendar,
  ChevronDown,
  ChevronUp,
  Coins,
  Droplet,
  Flame,
  FlaskConical,
  GripVertical,
  Hammer,
  Layers,
  PawPrint,
  Plus,
  Search,
  Sparkles,
  Trash2,
  X,
} from 'lucide-react';
import {
  formatDuration,
  formatEstimatedDate,
  formatFinishTime,
  formatResource,
  formatShortDate,
} from '../lib/formatters';
import { getEntityName, TRANSLATIONS } from '../lib/i18n';
import {
  autoFillPlannerByPriority,
  buildPlannerSchedule,
  enqueueUpgradeStep,
  getGroupedPendingPlannerItems,
  PendingLevelStep,
} from '../lib/plannerEngine';
import {
  Language,
  PlannedUpgradeItem,
  PlannerLane,
  VillageMode,
  VillageProfile,
} from '../types/game';
import { BuildingSprite } from './BuildingSprite';

interface UpgradePlannerViewProps {
  village: VillageProfile;
  villageMode: VillageMode;
  language: Language;
  onUpdatePlanned: (nextList: PlannedUpgradeItem[]) => void;
}

type ZoomScale = 7 | 14 | 30 | 'fit';
const DAY_MS = 86_400_000;

export function UpgradePlannerView({
  village,
  villageMode,
  language,
  onUpdatePlanned,
}: UpgradePlannerViewProps) {
  const t = TRANSLATIONS[language];
  const isBuilder = villageMode === 'builder';

  const [zoom, setZoom] = useState<ZoomScale>(14);
  const [showPicker, setShowPicker] = useState(true);
  const [pickerSearch, setPickerSearch] = useState('');
  const [pickerLane, setPickerLane] = useState<'all' | PlannerLane>('all');
  const [expandedGroupKeys, setExpandedGroupKeys] = useState<
    Record<string, boolean>
  >({});
  const [dragIndex, setDragIndex] = useState<number | null>(null);

  const currentPlanned = useMemo(
    () =>
      isBuilder
        ? village.plannedUpgrades?.builder ?? []
        : village.plannedUpgrades?.home ?? [],
    [isBuilder, village.plannedUpgrades]
  );

  const schedule = useMemo(
    () => buildPlannerSchedule(village, villageMode),
    [village, villageMode]
  );

  const groupedPending = useMemo(() => {
    const all = getGroupedPendingPlannerItems(
      village,
      villageMode,
      currentPlanned
    );
    const q = pickerSearch.trim().toLowerCase();
    return all.filter((group) => {
      if (pickerLane !== 'all' && group.lane !== pickerLane) return false;
      if (
        q &&
        !group.entity.name.toLowerCase().includes(q) &&
        !group.entity.nameEn.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [village, villageMode, currentPlanned, pickerSearch, pickerLane]);

  const actualSpanDays = Math.max(
    1,
    Math.ceil((schedule.totalEndMs - schedule.nowMs) / DAY_MS)
  );
  const visibleDays =
    zoom === 'fit' ? Math.max(7, Math.min(90, actualSpanDays + 1)) : zoom;
  const totalWindowMs = visibleDays * DAY_MS;

  const dayMarkers = useMemo(() => {
    const step = visibleDays > 30 ? 5 : visibleDays > 16 ? 2 : 1;
    const list: Array<{ dayOffset: number; label: string; leftPct: number }> =
      [];
    for (let d = 0; d < visibleDays; d += step) {
      list.push({
        dayOffset: d,
        label:
          d === 0
            ? language === 'en'
              ? 'Now'
              : 'Agora'
            : formatShortDate(schedule.nowMs + d * DAY_MS, language),
        leftPct: (d / visibleDays) * 100,
      });
    }
    return list;
  }, [visibleDays, schedule.nowMs, language]);

  const handleAutoFill = () => {
    const next = autoFillPlannerByPriority(
      village,
      villageMode,
      currentPlanned
    );
    onUpdatePlanned(next);
  };

  const handleAddStep = (
    entityId: number,
    step: PendingLevelStep,
    lane: PlannerLane
  ) => {
    const instanceIndex = step.availableInstanceIndices[0];
    if (instanceIndex === undefined) return;
    const next = enqueueUpgradeStep(
      village,
      villageMode,
      currentPlanned,
      entityId,
      instanceIndex,
      step.targetLevel,
      lane
    );
    onUpdatePlanned(next);
  };

  const toggleExpandGroup = (groupKey: string) => {
    setExpandedGroupKeys((prev) => ({
      ...prev,
      [groupKey]: !prev[groupKey],
    }));
  };

  const handleRemoveItem = (itemId: string) => {
    onUpdatePlanned(currentPlanned.filter((item) => item.id !== itemId));
  };

  const handleMoveItem = (index: number, delta: -1 | 1) => {
    const target = index + delta;
    if (target < 0 || target >= currentPlanned.length) return;
    const copy = [...currentPlanned];
    const [moved] = copy.splice(index, 1);
    copy.splice(target, 0, moved);
    onUpdatePlanned(copy);
  };

  const handleDropReorder = (toIndex: number) => {
    if (dragIndex === null || dragIndex === toIndex) {
      setDragIndex(null);
      return;
    }
    const copy = [...currentPlanned];
    const [moved] = copy.splice(dragIndex, 1);
    copy.splice(toIndex, 0, moved);
    onUpdatePlanned(copy);
    setDragIndex(null);
  };

  const totalRemainingQueueSeconds = Math.max(
    0,
    Math.floor((schedule.totalEndMs - schedule.nowMs) / 1000)
  );

  // Map plannedItemId -> scheduled block for queue list metadata
  const blockByPlanId = useMemo(() => {
    const map = new Map<string, (typeof schedule.lanes)[number]['blocks'][number]>();
    for (const lane of schedule.lanes) {
      for (const b of lane.blocks) {
        if (b.plannedItemId) map.set(b.plannedItemId, b);
      }
    }
    return map;
  }, [schedule]);

  const minTimelinePx = Math.max(680, visibleDays * 54);

  return (
    <section className="space-y-4">
      {/* Header & Controls */}
      <div className="rounded-2xl border border-slate-200 dark:border-slate-800/90 bg-white dark:bg-slate-900/70 p-4 shadow-sm">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h2 className="flex items-center gap-2 text-base font-bold text-slate-900 dark:text-white">
              <Calendar className="h-4 w-4 text-amber-500" />
              {t.plannerTitle}
            </h2>
            <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
              {t.plannerSubtitle}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleAutoFill}
              className="inline-flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-amber-500 to-orange-500 px-3 py-1.5 text-xs font-semibold text-slate-950 shadow-sm transition hover:brightness-110 cursor-pointer"
            >
              <Sparkles className="h-3.5 w-3.5" />
              {t.plannerAutoFillButton}
            </button>

            <button
              type="button"
              onClick={() => setShowPicker((prev) => !prev)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3 py-1.5 text-xs font-semibold text-slate-700 dark:text-slate-200 transition hover:border-amber-500/50 cursor-pointer"
            >
              {showPicker ? (
                <>
                  <X className="h-3.5 w-3.5" />
                  {t.plannerCloseAddButton}
                </>
              ) : (
                <>
                  <Plus className="h-3.5 w-3.5" />
                  {t.plannerAddButton}
                </>
              )}
            </button>

            {currentPlanned.length > 0 && (
              <button
                type="button"
                onClick={() => onUpdatePlanned([])}
                className="inline-flex items-center gap-1 rounded-lg border border-red-400/40 bg-red-500/10 px-2.5 py-1.5 text-xs font-semibold text-red-700 dark:text-red-300 transition hover:bg-red-500/20 cursor-pointer"
              >
                <Trash2 className="h-3.5 w-3.5" />
                {t.plannerClearButton}
              </button>
            )}
          </div>
        </div>

        {/* Summary & Scale Strip */}
        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-slate-200/80 dark:border-slate-800/80 pt-3 text-xs">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-slate-100 dark:bg-slate-800 px-2.5 py-0.5 font-semibold text-slate-700 dark:text-slate-200">
              {t.plannerTotalQueued(schedule.totalPlannedCount)}
            </span>

            {totalRemainingQueueSeconds > 0 && (
              <span className="rounded-full bg-sky-500/15 px-2.5 py-0.5 font-semibold text-sky-700 dark:text-sky-300">
                {t.plannerFinishEstimate(
                  formatEstimatedDate(totalRemainingQueueSeconds, language)
                )}
              </span>
            )}

            {schedule.totalPlannedCost.gold > 0 && (
              <span className="inline-flex items-center gap-1 font-semibold text-amber-700 dark:text-amber-300">
                <Coins className="h-3.5 w-3.5" />
                {formatResource(schedule.totalPlannedCost.gold, language)}
              </span>
            )}
            {schedule.totalPlannedCost.elixir > 0 && (
              <span className="inline-flex items-center gap-1 font-semibold text-fuchsia-700 dark:text-fuchsia-300">
                <Droplet className="h-3.5 w-3.5" />
                {formatResource(schedule.totalPlannedCost.elixir, language)}
              </span>
            )}
            {schedule.totalPlannedCost.dark_elixir > 0 && (
              <span className="inline-flex items-center gap-1 font-semibold text-violet-700 dark:text-violet-300">
                <Flame className="h-3.5 w-3.5" />
                {formatResource(schedule.totalPlannedCost.dark_elixir, language)}
              </span>
            )}
          </div>

          <div className="flex items-center gap-1.5">
            <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
              {t.plannerScaleLabel}
            </span>
            <div className="inline-flex rounded-lg border border-slate-300 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-0.5">
              {([7, 14, 30, 'fit'] as ZoomScale[]).map((s) => (
                <button
                  key={String(s)}
                  type="button"
                  onClick={() => setZoom(s)}
                  className={`rounded-md px-2 py-0.5 text-[11px] font-semibold transition cursor-pointer ${
                    zoom === s
                      ? 'bg-amber-500 text-slate-950'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  {s === 'fit' ? t.plannerScaleFit : `${s}d`}
                </button>
              ))}
            </div>
          </div>
        </div>

        {schedule.busyStartDays.length > 0 && (
          <div className="mt-2.5 flex items-center gap-2 rounded-xl border border-amber-400/40 bg-amber-50 dark:bg-amber-500/10 px-3 py-2 text-xs text-amber-800 dark:text-amber-200">
            <AlertTriangle className="h-4 w-4 shrink-0 text-amber-500" />
            <span>
              {t.plannerBusyDaysWarning(schedule.busyStartDays.length)}
            </span>
          </div>
        )}
      </div>

      {/* Add Upgrade Picker */}
      {showPicker && (
        <div className="rounded-2xl border border-amber-400/40 dark:border-amber-500/30 bg-white dark:bg-slate-900/80 p-4 shadow-sm">
          <div className="flex flex-wrap items-center gap-2">
            <div className="relative flex-1 min-w-[200px]">
              <Search className="pointer-events-none absolute top-1/2 left-2.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={pickerSearch}
                onChange={(e) => setPickerSearch(e.target.value)}
                placeholder={t.plannerSearchPlaceholder}
                className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 py-1.5 pr-3 pl-8 text-xs text-slate-900 dark:text-white focus:border-amber-500 focus:outline-none"
              />
            </div>

            <div className="inline-flex rounded-lg border border-slate-300 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-0.5 text-xs">
              {(
                [
                  'all',
                  'builder',
                  'laboratory',
                  ...(!isBuilder ? (['pet_house'] as const) : []),
                ] as const
              ).map((laneKey) => (
                <button
                  key={laneKey}
                  type="button"
                  onClick={() => setPickerLane(laneKey)}
                  className={`rounded-md px-2.5 py-1 font-semibold transition cursor-pointer ${
                    pickerLane === laneKey
                      ? 'bg-amber-500 text-slate-950'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  {laneKey === 'all'
                    ? t.labFilters.all
                    : laneKey === 'builder'
                    ? t.shareBuildersLabel
                    : laneKey === 'laboratory'
                    ? isBuilder
                      ? t.plannerStarLabLaneLabel
                      : t.plannerLabLaneLabel
                    : t.plannerPetLaneLabel}
                </button>
              ))}
            </div>
          </div>

          {groupedPending.length === 0 ? (
            <p className="mt-4 text-center text-xs text-slate-500 dark:text-slate-400">
              {t.plannerNoCandidates}
            </p>
          ) : (
            <div className="mt-3 grid max-h-96 grid-cols-1 gap-2.5 overflow-y-auto pr-1 sm:grid-cols-2 lg:grid-cols-3">
              {groupedPending.map((group) => {
                const name = getEntityName(group.entity, language);
                const hasHigher = group.higherSteps.length > 0;
                const isExpanded = Boolean(expandedGroupKeys[group.key]);
                const step = group.primaryStep;

                return (
                  <div
                    key={group.key}
                    className={`flex flex-col rounded-xl border transition ${
                      hasHigher
                        ? 'border-amber-400/70 dark:border-amber-500/45 bg-amber-50/45 dark:bg-amber-500/5 ring-1 ring-amber-400/25 dark:ring-amber-500/20'
                        : 'border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/60'
                    }`}
                  >
                    {/* Primary (lowest pending level) row */}
                    <div className="flex items-center justify-between gap-2 p-2.5">
                      <div className="flex min-w-0 items-center gap-2.5">
                        <BuildingSprite
                          category={group.entity.category}
                          slug={group.entity.slug}
                          name={name}
                          level={step.targetLevel}
                          language={language}
                          size="sm"
                        />
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-1.5">
                            <span className="truncate text-xs font-bold text-slate-900 dark:text-white">
                              {name}
                            </span>
                            <span className="shrink-0 rounded-md bg-slate-200/90 dark:bg-slate-800 px-1.5 py-0.2 text-[10px] font-extrabold text-slate-800 dark:text-slate-100">
                              {step.count}x
                            </span>
                            {hasHigher && (
                              <span className="inline-flex shrink-0 items-center gap-0.5 rounded-full bg-amber-500/20 px-1.5 py-0.2 text-[10px] font-bold text-amber-800 dark:text-amber-300 ring-1 ring-amber-500/35">
                                <Layers className="h-2.5 w-2.5" />
                                {t.plannerMultiLevelBadge(
                                  group.higherSteps.length
                                )}
                              </span>
                            )}
                          </div>
                          <div className="mt-0.5 flex flex-wrap items-center gap-1.5 text-[10px] text-slate-500 dark:text-slate-400">
                            <span className="font-semibold text-amber-600 dark:text-amber-300">
                              {t.priorityShortLabels[group.tier]}
                            </span>
                            <span>•</span>
                            <span className="font-semibold text-slate-700 dark:text-slate-300">
                              {t.lvlShort} {step.fromLevel}→{step.targetLevel}
                            </span>
                            <span>•</span>
                            <span>
                              {formatDuration(step.buildTimeSeconds, language)}
                            </span>
                            <span>•</span>
                            <span>{formatResource(step.cost, language)}</span>
                          </div>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() =>
                          handleAddStep(group.entity.id, step, group.lane)
                        }
                        title={t.plannerAddToQueueTitle(name, step.targetLevel)}
                        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-amber-500/50 bg-amber-500/15 text-amber-700 dark:text-amber-300 transition hover:bg-amber-500 hover:text-slate-950 cursor-pointer"
                      >
                        <Plus className="h-4 w-4" />
                      </button>
                    </div>

                    {/* Multi-level expand toggle button */}
                    {hasHigher && (
                      <>
                        <button
                          type="button"
                          onClick={() => toggleExpandGroup(group.key)}
                          className="flex items-center justify-between border-t border-amber-400/30 dark:border-amber-500/20 bg-amber-500/10 dark:bg-amber-500/10 px-2.5 py-1.5 text-[11px] font-semibold text-amber-800 dark:text-amber-300 transition hover:bg-amber-500/20 cursor-pointer"
                        >
                          <span>
                            {isExpanded
                              ? t.plannerHideHigherLevels
                              : t.plannerShowHigherLevels(
                                  group.higherSteps.length
                                )}
                          </span>
                          {isExpanded ? (
                            <ChevronUp className="h-3.5 w-3.5" />
                          ) : (
                            <ChevronDown className="h-3.5 w-3.5" />
                          )}
                        </button>

                        {isExpanded && (
                          <div className="divide-y divide-amber-400/20 dark:divide-slate-800/80 border-t border-amber-400/30 dark:border-amber-500/20 bg-white/80 dark:bg-slate-950/70">
                            {group.higherSteps.map((higher) => (
                              <div
                                key={higher.targetLevel}
                                className="flex items-center justify-between gap-2 px-2.5 py-2"
                              >
                                <div className="flex min-w-0 items-center gap-2">
                                  <BuildingSprite
                                    category={group.entity.category}
                                    slug={group.entity.slug}
                                    name={name}
                                    level={higher.targetLevel}
                                    language={language}
                                    size="sm"
                                  />
                                  <div className="min-w-0">
                                    <div className="flex items-center gap-1.5 text-[11px] font-bold text-slate-800 dark:text-slate-100">
                                      <span>
                                        {t.lvlShort} {higher.fromLevel} →{' '}
                                        {higher.targetLevel}
                                      </span>
                                      <span className="rounded bg-slate-200/80 dark:bg-slate-800 px-1.5 py-0.2 text-[10px] font-extrabold text-slate-700 dark:text-slate-200">
                                        {higher.count}x
                                      </span>
                                    </div>
                                    <div className="mt-0.5 flex items-center gap-1.5 text-[10px] text-slate-500 dark:text-slate-400">
                                      <span>
                                        {formatDuration(
                                          higher.buildTimeSeconds,
                                          language
                                        )}
                                      </span>
                                      <span>•</span>
                                      <span>
                                        {formatResource(higher.cost, language)}
                                      </span>
                                    </div>
                                  </div>
                                </div>

                                <button
                                  type="button"
                                  onClick={() =>
                                    handleAddStep(
                                      group.entity.id,
                                      higher,
                                      group.lane
                                    )
                                  }
                                  title={t.plannerAddToQueueTitle(
                                    name,
                                    higher.targetLevel
                                  )}
                                  className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-amber-500/45 bg-amber-500/15 text-amber-700 dark:text-amber-300 transition hover:bg-amber-500 hover:text-slate-950 cursor-pointer"
                                >
                                  <Plus className="h-3.5 w-3.5" />
                                </button>
                              </div>
                            ))}
                          </div>
                        )}
                      </>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* Visual Gantt Timeline */}
      <div className="overflow-hidden rounded-2xl border border-slate-200 dark:border-slate-800/90 bg-white dark:bg-slate-900/70 shadow-sm">
        <div className="overflow-x-auto">
          <div style={{ minWidth: `${minTimelinePx}px` }}>
            {/* Day Ruler Header */}
            <div className="flex border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/70">
              <div className="w-36 shrink-0 border-r border-slate-200 dark:border-slate-800 px-3 py-2 text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                {t.shareBuildersLabel} / {t.labQueueLabel}
              </div>
              <div className="relative h-8 flex-1">
                {dayMarkers.map((m) => (
                  <div
                    key={m.dayOffset}
                    style={{ left: `${m.leftPct}%` }}
                    className="absolute top-0 bottom-0 flex items-center border-l border-slate-200/80 dark:border-slate-800/80 pl-1.5 text-[10px] font-semibold text-slate-500 dark:text-slate-400"
                  >
                    {m.label}
                  </div>
                ))}
              </div>
            </div>

            {/* Lane Rows */}
            <div className="divide-y divide-slate-200/80 dark:divide-slate-800/80">
              {schedule.lanes.map((laneRow) => {
                const laneTitle =
                  laneRow.lane === 'builder'
                    ? t.plannerBuilderSlotLabel(laneRow.slotIndex + 1)
                    : laneRow.lane === 'laboratory'
                    ? isBuilder
                      ? t.plannerStarLabLaneLabel
                      : t.plannerLabLaneLabel
                    : t.plannerPetLaneLabel;

                return (
                  <div key={laneRow.key} className="flex items-stretch">
                    {/* Lane Label */}
                    <div className="flex w-36 shrink-0 items-center gap-2 border-r border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/40 px-3 py-3 text-xs font-bold text-slate-700 dark:text-slate-200">
                      {laneRow.lane === 'builder' ? (
                        <Hammer className="h-3.5 w-3.5 shrink-0 text-amber-500" />
                      ) : laneRow.lane === 'laboratory' ? (
                        <FlaskConical className="h-3.5 w-3.5 shrink-0 text-cyan-500" />
                      ) : (
                        <PawPrint className="h-3.5 w-3.5 shrink-0 text-pink-500" />
                      )}
                      <span className="truncate">{laneTitle}</span>
                    </div>

                    {/* Gantt Track */}
                    <div className="relative min-h-[54px] flex-1 bg-white dark:bg-slate-900/40">
                      {/* Vertical day grid lines */}
                      {dayMarkers.map((m) => (
                        <div
                          key={m.dayOffset}
                          style={{ left: `${m.leftPct}%` }}
                          className="pointer-events-none absolute top-0 bottom-0 border-l border-dashed border-slate-200/70 dark:border-slate-800/60"
                        />
                      ))}

                      {laneRow.blocks.map((block) => {
                        const startOffset = block.startMs - schedule.nowMs;
                        const endOffset = block.endMs - schedule.nowMs;
                        if (startOffset >= totalWindowMs) return null;

                        const clampedStart = Math.max(0, startOffset);
                        const clampedEnd = Math.min(totalWindowMs, endOffset);
                        const leftPct = (clampedStart / totalWindowMs) * 100;
                        const widthPct = Math.max(
                          2.2,
                          ((clampedEnd - clampedStart) / totalWindowMs) * 100
                        );
                        const name = getEntityName(block.entity, language);

                        const blockColor = block.isLiveActive
                          ? 'border-sky-500/70 bg-sky-500/20 text-sky-900 dark:text-sky-100'
                          : block.lane === 'laboratory'
                          ? 'border-cyan-500/60 bg-cyan-500/15 text-cyan-900 dark:text-cyan-100'
                          : block.lane === 'pet_house'
                          ? 'border-pink-500/60 bg-pink-500/15 text-pink-900 dark:text-pink-100'
                          : 'border-amber-500/60 bg-amber-500/15 text-amber-950 dark:text-amber-100';

                        return (
                          <div
                            key={block.id}
                            style={{
                              left: `${leftPct}%`,
                              width: `${widthPct}%`,
                            }}
                            title={`${name} (${t.lvlShort} ${block.fromLevel} → ${block.toLevel}) • ${formatDuration(
                              block.durationSeconds,
                              language
                            )} • ${t.finishesAt(
                              formatFinishTime(block.endMs, language)
                            )}`}
                            className={`absolute top-1.5 bottom-1.5 flex items-center gap-1.5 overflow-hidden rounded-lg border px-1.5 shadow-sm ${blockColor}`}
                          >
                            <div className="min-w-0 flex-1 leading-tight">
                              <div className="flex items-center gap-1 truncate text-[11px] font-bold">
                                <span className="truncate">{name}</span>
                                <span className="shrink-0 opacity-80">
                                  {block.toLevel}
                                </span>
                              </div>
                              <div className="truncate text-[10px] opacity-75">
                                {block.isLiveActive
                                  ? `${t.plannerLiveBadge} · `
                                  : ''}
                                {formatDuration(block.durationSeconds, language)}
                              </div>
                            </div>

                            {block.plannedItemId && (
                              <button
                                type="button"
                                onClick={() =>
                                  handleRemoveItem(block.plannedItemId!)
                                }
                                title={t.plannerRemoveTitle}
                                className="shrink-0 rounded p-0.5 opacity-70 transition hover:bg-black/15 hover:opacity-100 cursor-pointer"
                              >
                                <X className="h-3 w-3" />
                              </button>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Reorderable Planned Queue List (Desktop Drag & Drop + Mobile Arrows) */}
      {currentPlanned.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 dark:border-slate-700 bg-white/70 dark:bg-slate-900/40 p-6 text-center text-xs text-slate-500 dark:text-slate-400">
          {t.plannerEmptyHint}
        </div>
      ) : (
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800/90 bg-white dark:bg-slate-900/70 p-4 shadow-sm">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            {t.plannerQueueTitle}
          </h3>

          <div className="mt-3 space-y-2">
            {currentPlanned.map((item, idx) => {
              const scheduled = blockByPlanId.get(item.id);
              if (!scheduled) return null;
              const name = getEntityName(scheduled.entity, language);

              return (
                <div
                  key={item.id}
                  draggable
                  onDragStart={() => setDragIndex(idx)}
                  onDragOver={(e) => e.preventDefault()}
                  onDrop={() => handleDropReorder(idx)}
                  onDragEnd={() => setDragIndex(null)}
                  className={`flex flex-wrap items-center justify-between gap-2 rounded-xl border px-3 py-2 transition ${
                    dragIndex === idx
                      ? 'border-amber-500 bg-amber-500/10 opacity-70'
                      : 'border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/60'
                  }`}
                >
                  <div className="flex min-w-0 items-center gap-2.5">
                    <GripVertical className="hidden h-4 w-4 shrink-0 cursor-grab text-slate-400 sm:block" />
                    <BuildingSprite
                      category={scheduled.entity.category}
                      slug={scheduled.entity.slug}
                      name={name}
                      level={scheduled.toLevel}
                      language={language}
                      size="sm"
                    />
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-1.5 text-xs font-bold text-slate-900 dark:text-white">
                        <span className="truncate">{name}</span>
                        <span className="rounded bg-slate-200/80 dark:bg-slate-800 px-1.5 py-0.5 text-[10px]">
                          {t.lvlShort} {scheduled.fromLevel} → {scheduled.toLevel}
                        </span>
                      </div>
                      <div className="mt-0.5 flex flex-wrap items-center gap-2 text-[11px] text-slate-500 dark:text-slate-400">
                        <span>
                          {scheduled.lane === 'builder'
                            ? t.plannerBuilderSlotLabel(scheduled.slotIndex + 1)
                            : scheduled.lane === 'laboratory'
                            ? isBuilder
                              ? t.plannerStarLabLaneLabel
                              : t.plannerLabLaneLabel
                            : t.plannerPetLaneLabel}
                        </span>
                        <span>•</span>
                        <span>
                          {formatDuration(scheduled.durationSeconds, language)}
                        </span>
                        <span>•</span>
                        <span>
                          {t.finishesAt(
                            formatFinishTime(scheduled.endMs, language)
                          )}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      disabled={idx === 0}
                      onClick={() => handleMoveItem(idx, -1)}
                      title={t.plannerMoveUpTitle}
                      className="flex h-7 w-7 items-center justify-center rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-30 cursor-pointer"
                    >
                      <ArrowUp className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      disabled={idx === currentPlanned.length - 1}
                      onClick={() => handleMoveItem(idx, 1)}
                      title={t.plannerMoveDownTitle}
                      className="flex h-7 w-7 items-center justify-center rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-30 cursor-pointer"
                    >
                      <ArrowDown className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleRemoveItem(item.id)}
                      title={t.plannerRemoveTitle}
                      className="flex h-7 w-7 items-center justify-center rounded-lg border border-red-400/40 bg-red-500/10 text-red-600 dark:text-red-400 hover:bg-red-500/20 cursor-pointer"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </section>
  );
}
