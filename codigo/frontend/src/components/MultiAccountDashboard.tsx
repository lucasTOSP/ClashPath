import { useEffect, useMemo, useState } from 'react';
import {
  CheckCircle2,
  Clock,
  FileJson,
  Hammer,
  Plus,
  Timer,
  Users,
} from 'lucide-react';
import {
  getBuilderHallSpriteCandidates,
  getTownHallSpriteCandidates,
} from '../lib/assetResolver';
import {
  formatDuration,
  formatEstimatedDate,
  formatLiveCountdown,
  formatPercent,
} from '../lib/formatters';
import { getEntityName, TRANSLATIONS } from '../lib/i18n';
import {
  calculateVillageProgress,
  estimateEffectiveBuilderTimeSeconds,
  getActiveUpgrades,
} from '../lib/progressCalculator';
import {
  Language,
  ProgressMetricMode,
  VillageMode,
  VillageProfile,
} from '../types/game';
import { BuildingSprite } from './BuildingSprite';

interface MultiAccountDashboardProps {
  villages: VillageProfile[];
  activeVillageId: string;
  progressMetric: ProgressMetricMode;
  language: Language;
  onSelectVillage: (id: string, mode?: VillageMode) => void;
  onCreateVillage: () => void;
  onOpenImportModal: () => void;
}

export function MultiAccountDashboard({
  villages,
  activeVillageId,
  progressMetric,
  language,
  onSelectVillage,
  onCreateVillage,
  onOpenImportModal,
}: MultiAccountDashboardProps) {
  const t = TRANSLATIONS[language];
  const [nowSeconds, setNowSeconds] = useState(() =>
    Math.floor(Date.now() / 1000)
  );

  const accountStats = useMemo(() => {
    return villages.map((v) => {
      const homeSummary = calculateVillageProgress(
        v,
        'home',
        undefined,
        progressMetric
      );
      const builderSummary = calculateVillageProgress(
        v,
        'builder',
        undefined,
        progressMetric
      );
      const homeActive = getActiveUpgrades(v, 'home', nowSeconds).filter(
        (u) => u.remainingSeconds > 0
      );
      const bbActive = getActiveUpgrades(v, 'builder', nowSeconds).filter(
        (u) => u.remainingSeconds > 0
      );

      const runningHomeBuilders = homeActive.filter(
        (u) => u.queue === 'builder'
      );
      const freeHomeBuilders = Math.max(
        0,
        v.homeBuilders - runningHomeBuilders.length
      );
      const nextHomeFreeSeconds =
        runningHomeBuilders.length > 0
          ? Math.min(...runningHomeBuilders.map((u) => u.remainingSeconds))
          : 0;

      const estHomeBuilderTime = estimateEffectiveBuilderTimeSeconds(
        homeSummary.builderTimeSeconds,
        v.homeBuilders,
        v.helpers?.builderApprentice ?? 0
      );

      return {
        village: v,
        homeSummary,
        builderSummary,
        homeActive,
        bbActive,
        freeHomeBuilders,
        nextHomeFreeSeconds,
        estHomeBuilderTime,
      };
    });
  }, [villages, nowSeconds, progressMetric]);

  const allActiveTimers = useMemo(() => {
    const merged = accountStats.flatMap((acc) => [
      ...acc.homeActive.map((entry) => ({
        accountId: acc.village.id,
        accountName: acc.village.name,
        mode: 'home' as VillageMode,
        entry,
      })),
      ...acc.bbActive.map((entry) => ({
        accountId: acc.village.id,
        accountName: acc.village.name,
        mode: 'builder' as VillageMode,
        entry,
      })),
    ]);
    return merged.sort(
      (a, b) => a.entry.remainingSeconds - b.entry.remainingSeconds
    );
  }, [accountStats]);

  useEffect(() => {
    if (allActiveTimers.length === 0) return;
    const id = window.setInterval(() => {
      setNowSeconds(Math.floor(Date.now() / 1000));
    }, 1000);
    return () => window.clearInterval(id);
  }, [allActiveTimers.length]);

  const totalHomeBuilders = accountStats.reduce(
    (s, a) => s + a.village.homeBuilders,
    0
  );
  const totalFreeHomeBuilders = accountStats.reduce(
    (s, a) => s + a.freeHomeBuilders,
    0
  );

  return (
    <section className="space-y-4">
      {/* Global Summary Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 dark:border-slate-800/90 bg-white dark:bg-slate-900/70 p-5 shadow-sm">
        <div>
          <h2 className="flex items-center gap-2 text-base font-bold text-slate-900 dark:text-white">
            <Users className="h-4 w-4 text-amber-500" />
            {t.accountsTitle}
          </h2>
          <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
            {t.accountsSubtitle}
          </p>
          <div className="mt-2.5 flex flex-wrap items-center gap-2 text-xs">
            <span className="rounded-full bg-slate-100 dark:bg-slate-800 px-2.5 py-0.5 font-semibold text-slate-700 dark:text-slate-200">
              {t.accountsTotalLabel}: {villages.length}
            </span>
            <span
              className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 font-semibold ${
                totalFreeHomeBuilders > 0
                  ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                  : 'bg-sky-500/15 text-sky-700 dark:text-sky-300'
              }`}
            >
              <Hammer className="h-3 w-3" />
              {t.accountsFreeBuildersTotal(
                totalFreeHomeBuilders,
                totalHomeBuilders
              )}
            </span>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={onCreateVillage}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3 py-2 text-xs font-semibold text-slate-700 dark:text-slate-200 transition hover:border-amber-500/50 cursor-pointer"
          >
            <Plus className="h-4 w-4" />
            {t.accountsNewAccountButton}
          </button>
          <button
            type="button"
            onClick={onOpenImportModal}
            className="inline-flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-amber-500 to-orange-500 px-3.5 py-2 text-xs font-semibold text-slate-950 shadow-sm transition hover:brightness-110 cursor-pointer"
          >
            <FileJson className="h-4 w-4" />
            {t.importJsonButton}
          </button>
        </div>
      </div>

      {/* Side-by-side Account Cards */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
        {accountStats.map((acc) => {
          const isActive = acc.village.id === activeVillageId;
          const thSrc = getTownHallSpriteCandidates(
            acc.village.townHallLevel
          )[0];
          const bhSrc = getBuilderHallSpriteCandidates(
            acc.village.builderHallLevel
          )[0];

          return (
            <article
              key={acc.village.id}
              className={`flex flex-col justify-between rounded-2xl border p-4 shadow-sm transition ${
                isActive
                  ? 'border-amber-500/70 bg-white dark:bg-slate-900 ring-1 ring-amber-500/30'
                  : 'border-slate-200 dark:border-slate-800/90 bg-white dark:bg-slate-900/70 hover:border-slate-300 dark:hover:border-slate-700'
              }`}
            >
              <div>
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div className="relative flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-amber-400/40 bg-amber-500/10 p-1">
                      <img
                        src={thSrc}
                        alt={`${t.thShort} ${acc.village.townHallLevel}`}
                        className="h-full w-full object-contain"
                      />
                      <span className="absolute -right-1 -bottom-1 rounded bg-slate-900 px-1 py-0.2 text-[9px] font-bold text-amber-300">
                        {t.thShort}
                        {acc.village.townHallLevel}
                      </span>
                    </div>

                    <div className="min-w-0">
                      <h3 className="truncate text-sm font-bold text-slate-900 dark:text-white">
                        {acc.village.name}
                      </h3>
                      <div className="mt-0.5 flex items-center gap-1.5 text-[11px] text-slate-500 dark:text-slate-400">
                        {acc.village.tag && <span>{acc.village.tag}</span>}
                        {acc.village.tag && <span>•</span>}
                        <span className="inline-flex items-center gap-1">
                          <img
                            src={bhSrc}
                            alt=""
                            className="h-3.5 w-3.5 object-contain"
                          />
                          {t.bhShort} {acc.village.builderHallLevel}
                        </span>
                      </div>
                    </div>
                  </div>

                  {isActive ? (
                    <span className="shrink-0 rounded-full bg-amber-500/15 px-2 py-0.5 text-[10px] font-bold text-amber-700 dark:text-amber-300 ring-1 ring-amber-500/30">
                      {t.accountsActiveBadge}
                    </span>
                  ) : (
                    <button
                      type="button"
                      onClick={() => onSelectVillage(acc.village.id, 'home')}
                      className="shrink-0 rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-2.5 py-1 text-[11px] font-semibold text-slate-700 dark:text-slate-200 transition hover:border-amber-500/50 hover:text-amber-600 dark:hover:text-amber-300 cursor-pointer"
                    >
                      {t.accountsOpenButton}
                    </button>
                  )}
                </div>

                {/* Builder status pill */}
                <div className="mt-3">
                  {acc.freeHomeBuilders > 0 ? (
                    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700 dark:text-emerald-300">
                      <CheckCircle2 className="h-3 w-3" />
                      {t.freeBuildersBadge(acc.freeHomeBuilders)}
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 rounded-full bg-amber-500/15 px-2.5 py-0.5 text-[11px] font-semibold text-amber-700 dark:text-amber-300">
                      <Timer className="h-3 w-3" />
                      {t.accountsAllBusyBadge(
                        formatLiveCountdown(acc.nextHomeFreeSeconds, language)
                      )}
                    </span>
                  )}
                </div>

                {/* Home Village Progress Bar */}
                <div className="mt-3 space-y-2.5">
                  <div>
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-semibold text-slate-600 dark:text-slate-300">
                        {t.homeVillageTab} ({t.thShort}{' '}
                        {acc.village.townHallLevel})
                      </span>
                      <span className="font-bold text-amber-600 dark:text-amber-400">
                        {formatPercent(acc.homeSummary.overallPercent, language)}
                      </span>
                    </div>
                    <div className="mt-1 h-2 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-amber-500 to-emerald-400"
                        style={{
                          width: `${Math.min(
                            100,
                            acc.homeSummary.overallPercent
                          )}%`,
                        }}
                      />
                    </div>
                    {acc.estHomeBuilderTime > 0 && (
                      <div className="mt-1 text-[11px] text-slate-500 dark:text-slate-400">
                        {formatDuration(acc.estHomeBuilderTime, language)} •{' '}
                        {t.estimatedDatePrefix(
                          formatEstimatedDate(acc.estHomeBuilderTime, language)
                        )}
                      </div>
                    )}
                  </div>

                  {/* Builder Base Progress Bar */}
                  <div>
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-semibold text-slate-600 dark:text-slate-300">
                        {t.builderBaseTab} ({t.bhShort}{' '}
                        {acc.village.builderHallLevel})
                      </span>
                      <span className="font-bold text-sky-600 dark:text-sky-400">
                        {formatPercent(
                          acc.builderSummary.overallPercent,
                          language
                        )}
                      </span>
                    </div>
                    <div className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-sky-500 to-cyan-400"
                        style={{
                          width: `${Math.min(
                            100,
                            acc.builderSummary.overallPercent
                          )}%`,
                        }}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* Consolidated Active Timers Across All Accounts */}
      <div className="rounded-2xl border border-slate-200 dark:border-slate-800/90 bg-white dark:bg-slate-900/70 p-5 shadow-sm">
        <h3 className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-sky-700 dark:text-sky-300">
          <Clock className="h-4 w-4" />
          {t.accountsActiveTimersTitle}
        </h3>

        {allActiveTimers.length === 0 ? (
          <p className="mt-3 text-xs text-slate-500 dark:text-slate-400">
            {t.accountsNoActiveTimers}
          </p>
        ) : (
          <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
            {allActiveTimers.map(({ accountId, accountName, mode, entry }) => {
              const name = getEntityName(entry.entity, language);
              return (
                <button
                  key={`${accountId}-${mode}-${entry.entity.id}-${entry.instanceIndex}`}
                  type="button"
                  onClick={() => onSelectVillage(accountId, mode)}
                  className="flex items-center gap-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/60 px-3 py-2.5 text-left transition hover:border-sky-500/50 cursor-pointer"
                >
                  <BuildingSprite
                    category={entry.entity.category}
                    slug={entry.entity.slug}
                    name={name}
                    level={entry.fromLevel}
                    language={language}
                    size="sm"
                  />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="truncate text-xs font-bold text-slate-900 dark:text-white">
                        {name}
                      </span>
                      <span className="shrink-0 rounded bg-slate-200/80 dark:bg-slate-800 px-1.5 py-0.5 text-[10px] font-bold text-slate-700 dark:text-slate-200">
                        {t.lvlShort} {entry.fromLevel}→{entry.toLevel}
                      </span>
                    </div>
                    <div className="mt-1 flex items-center justify-between gap-2 text-[11px]">
                      <span className="truncate font-medium text-slate-500 dark:text-slate-400">
                        {accountName}
                      </span>
                      <span className="shrink-0 font-bold text-sky-600 dark:text-sky-300">
                        {formatLiveCountdown(entry.remainingSeconds, language)}
                      </span>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
