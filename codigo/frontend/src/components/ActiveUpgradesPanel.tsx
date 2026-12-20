import { useEffect, useMemo, useState } from 'react';
import {
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clock,
  FlaskConical,
  Hammer,
  PawPrint,
  Timer,
} from 'lucide-react';
import { formatFinishTime, formatLiveCountdown } from '../lib/formatters';
import { getEntityName, TRANSLATIONS } from '../lib/i18n';
import { getActiveUpgrades } from '../lib/progressCalculator';
import { Language, VillageMode, VillageProfile } from '../types/game';
import { BuildingSprite } from './BuildingSprite';

interface ActiveUpgradesPanelProps {
  village: VillageProfile;
  villageMode: VillageMode;
  builderCount: number;
  language: Language;
  onCompleteUpgrade: (
    entityId: number,
    instanceIndex: number,
    toLevel: number
  ) => void;
}

export function ActiveUpgradesPanel({
  village,
  villageMode,
  builderCount,
  language,
  onCompleteUpgrade,
}: ActiveUpgradesPanelProps) {
  const t = TRANSLATIONS[language];
  const [collapsed, setCollapsed] = useState(false);
  const [nowSeconds, setNowSeconds] = useState(() =>
    Math.floor(Date.now() / 1000)
  );

  const upgrades = useMemo(
    () => getActiveUpgrades(village, villageMode, nowSeconds),
    [village, villageMode, nowSeconds]
  );

  const hasRunning = upgrades.some((u) => u.remainingSeconds > 0);

  useEffect(() => {
    if (!hasRunning) return;
    const id = window.setInterval(() => {
      setNowSeconds(Math.floor(Date.now() / 1000));
    }, 1000);
    return () => window.clearInterval(id);
  }, [hasRunning]);

  if (upgrades.length === 0) return null;

  const isBuilder = villageMode === 'builder';
  const runningBuilderUpgrades = upgrades.filter(
    (u) => u.queue === 'builder' && u.remainingSeconds > 0
  );
  const busyBuilders = runningBuilderUpgrades.length;
  const freeBuilders = Math.max(0, builderCount - busyBuilders);
  const nextFreeBuilderSeconds =
    runningBuilderUpgrades.length > 0
      ? Math.min(...runningBuilderUpgrades.map((u) => u.remainingSeconds))
      : 0;

  const busyLab = upgrades.filter(
    (u) => u.queue === 'laboratory' && u.remainingSeconds > 0
  ).length;
  const busyPets = upgrades.filter(
    (u) => u.queue === 'pet_house' && u.remainingSeconds > 0
  ).length;

  return (
    <section className="rounded-2xl border border-sky-300/70 dark:border-sky-500/30 bg-white dark:bg-gradient-to-br dark:from-slate-900 dark:to-slate-950 p-4 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-sky-700 dark:text-sky-300">
            <Hammer className="h-4 w-4" />
            {t.activeUpgradesTitle}
          </span>

          <span className="rounded-full bg-sky-500/15 px-2.5 py-0.5 text-[11px] font-semibold text-sky-700 dark:text-sky-300">
            {t.activeBuildersBadge(busyBuilders, builderCount)}
          </span>

          {freeBuilders > 0 ? (
            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700 dark:text-emerald-300">
              <CheckCircle2 className="h-3 w-3" />
              {t.freeBuildersBadge(freeBuilders)}
            </span>
          ) : (
            nextFreeBuilderSeconds > 0 && (
              <span className="inline-flex items-center gap-1 rounded-full bg-amber-500/15 px-2.5 py-0.5 text-[11px] font-semibold text-amber-700 dark:text-amber-300">
                <Timer className="h-3 w-3" />
                {t.nextFreeBuilderBadge(
                  formatLiveCountdown(nextFreeBuilderSeconds, language)
                )}
              </span>
            )
          )}

          {busyLab > 0 && (
            <span className="inline-flex items-center gap-1 rounded-full bg-cyan-500/15 px-2.5 py-0.5 text-[11px] font-semibold text-cyan-700 dark:text-cyan-300">
              <FlaskConical className="h-3 w-3" />
              {t.activeLabBadge(busyLab)}
            </span>
          )}

          {!isBuilder && busyPets > 0 && (
            <span className="inline-flex items-center gap-1 rounded-full bg-pink-500/15 px-2.5 py-0.5 text-[11px] font-semibold text-pink-700 dark:text-pink-300">
              <PawPrint className="h-3 w-3" />
              {t.activePetsBadge(busyPets)}
            </span>
          )}
        </div>

        <button
          type="button"
          onClick={() => setCollapsed((prev) => !prev)}
          className="inline-flex items-center gap-1 rounded-lg border border-slate-200 dark:border-slate-800 px-2.5 py-1 text-xs font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
        >
          {collapsed ? (
            <>
              <ChevronDown className="h-3.5 w-3.5" />
              {t.showPanelLabel}
            </>
          ) : (
            <>
              <ChevronUp className="h-3.5 w-3.5" />
              {t.hidePanelLabel}
            </>
          )}
        </button>
      </div>

      {!collapsed && (
        <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
          {upgrades.map((entry) => {
            const name = getEntityName(entry.entity, language);
            const isDone = entry.remainingSeconds <= 0;

            return (
              <div
                key={`${entry.entity.id}-${entry.instanceIndex}`}
                className={`flex items-center gap-3 rounded-xl border px-3 py-2.5 ${
                  isDone
                    ? 'border-emerald-400/60 dark:border-emerald-500/40 bg-emerald-50/70 dark:bg-emerald-500/10'
                    : 'border-slate-200 dark:border-slate-800/80 bg-slate-50 dark:bg-slate-950/60'
                }`}
              >
                <BuildingSprite
                  category={entry.entity.category}
                  slug={entry.entity.slug}
                  name={name}
                  level={isDone ? entry.toLevel : entry.fromLevel}
                  language={language}
                  size="sm"
                />

                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="truncate text-xs font-bold text-slate-900 dark:text-white">
                      {name}
                      {entry.totalInstances > 1 ? ` #${entry.instanceIndex + 1}` : ''}
                    </span>
                    <span className="shrink-0 rounded bg-slate-200/80 dark:bg-slate-800 px-1.5 py-0.5 text-[10px] font-bold text-slate-700 dark:text-slate-200">
                      {t.lvlShort} {entry.fromLevel} → {entry.toLevel}
                    </span>
                  </div>

                  <div className="mt-1.5 flex flex-wrap items-center justify-between gap-1.5 text-[11px]">
                    <span
                      className={`inline-flex items-center gap-1 font-bold ${
                        isDone
                          ? 'text-emerald-600 dark:text-emerald-400'
                          : 'text-sky-600 dark:text-sky-300'
                      }`}
                    >
                      <Clock className="h-3 w-3" />
                      {isDone
                        ? t.upgradeDoneLabel
                        : formatLiveCountdown(entry.remainingSeconds, language)}
                    </span>

                    {isDone ? (
                      <button
                        type="button"
                        onClick={() =>
                          onCompleteUpgrade(
                            entry.entity.id,
                            entry.instanceIndex,
                            entry.toLevel
                          )
                        }
                        className="inline-flex items-center gap-1 rounded-md bg-emerald-500 px-2 py-0.5 text-[11px] font-bold text-slate-950 shadow-sm transition hover:brightness-110 cursor-pointer"
                      >
                        <CheckCircle2 className="h-3 w-3" />
                        {t.applyCompletedUpgradeButton(entry.toLevel)}
                      </button>
                    ) : (
                      <span className="truncate text-slate-500 dark:text-slate-400">
                        {t.finishesAt(formatFinishTime(entry.finishTimestampMs, language))}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}
