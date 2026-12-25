import {
  AlertTriangle,
  CheckCircle2,
  ChevronRight,
  Gauge,
  ShieldAlert,
  ShieldCheck,
} from 'lucide-react';
import { CATEGORY_META } from '../data/catalog';
import { formatPercent } from '../lib/formatters';
import { getEntityName, TRANSLATIONS } from '../lib/i18n';
import {
  Category,
  Language,
  RushCheckSummary,
  RushStatus,
  VillageMode,
} from '../types/game';
import { BuildingSprite } from './BuildingSprite';

interface RushCheckCardProps {
  rush: RushCheckSummary;
  villageMode: VillageMode;
  language: Language;
  onJumpToItem: (category: Category, searchName: string) => void;
}

const STATUS_STYLE: Record<
  RushStatus,
  { badge: string; bar: string; icon: 'good' | 'warn' | 'alert' }
> = {
  maxed_or_balanced: {
    badge:
      'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 ring-emerald-500/40',
    bar: 'from-emerald-500 to-teal-400',
    icon: 'good',
  },
  balanced: {
    badge: 'bg-sky-500/15 text-sky-700 dark:text-sky-300 ring-sky-500/40',
    bar: 'from-sky-500 to-cyan-400',
    icon: 'good',
  },
  slightly_rushed: {
    badge: 'bg-amber-500/15 text-amber-700 dark:text-amber-300 ring-amber-500/40',
    bar: 'from-amber-500 to-orange-400',
    icon: 'warn',
  },
  rushed: {
    badge: 'bg-rose-500/15 text-rose-700 dark:text-rose-300 ring-rose-500/40',
    bar: 'from-rose-500 to-red-500',
    icon: 'alert',
  },
};

export function RushCheckCard({
  rush,
  villageMode,
  language,
  onJumpToItem,
}: RushCheckCardProps) {
  const t = TRANSLATIONS[language];
  const isBuilder = villageMode === 'builder';
  const hallLabel = isBuilder ? t.bhShort : t.thShort;

  if (!rush.applicable) {
    return (
      <section className="rounded-2xl border border-slate-200 dark:border-slate-800/90 bg-white dark:bg-slate-900/70 p-5 shadow-sm">
        <div className="flex items-center gap-2 text-base font-bold text-slate-900 dark:text-white">
          <Gauge className="h-4 w-4 text-amber-500" />
          {t.rushTitle}
        </div>
        <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
          {t.rushNotApplicable}
        </p>
      </section>
    );
  }

  const style = STATUS_STYLE[rush.status];

  return (
    <section className="rounded-2xl border border-slate-200 dark:border-slate-800/90 bg-white dark:bg-slate-900/70 p-5 shadow-sm space-y-4">
      {/* Header + Health Badge */}
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="flex items-center gap-2 text-base font-bold text-slate-900 dark:text-white">
            <Gauge className="h-4 w-4 text-amber-500" />
            {t.rushTitle}
          </h2>
          <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
            {t.rushSubtitle(hallLabel, rush.prevHallLevel)}
          </p>
        </div>

        <span
          className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold ring-1 ${style.badge}`}
        >
          {style.icon === 'good' ? (
            <ShieldCheck className="h-4 w-4" />
          ) : style.icon === 'warn' ? (
            <AlertTriangle className="h-4 w-4" />
          ) : (
            <ShieldAlert className="h-4 w-4" />
          )}
          {t.rushStatusLabels[rush.status]}
        </span>
      </div>

      {/* Overall Pre-Hall Maturity Bar */}
      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/60 p-3.5">
        <div className="flex items-center justify-between text-xs">
          <span className="font-semibold text-slate-600 dark:text-slate-300">
            {t.rushMaturityLabel(hallLabel, rush.prevHallLevel)}
          </span>
          <span className="text-base font-extrabold text-slate-900 dark:text-white">
            {formatPercent(rush.overallPrevHallPercent, language)}
          </span>
        </div>
        <div className="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
          <div
            className={`h-full rounded-full bg-gradient-to-r transition-all duration-500 ${style.bar}`}
            style={{ width: `${Math.min(100, rush.overallPrevHallPercent)}%` }}
          />
        </div>
      </div>

      {/* Equivalent Hall Level by Category */}
      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-4">
        {rush.categoryEstimates.map((catEst) => {
          const meta = CATEGORY_META[catEst.category];
          const isAhead = catEst.prevHallMaturityPercent >= 95;
          return (
            <div
              key={catEst.category}
              className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/50 p-3"
            >
              <div className="flex items-center justify-between gap-1">
                <span className={`truncate text-xs font-bold ${meta.accent}`}>
                  {t.categories[catEst.category]}
                </span>
                <span
                  className={`shrink-0 rounded-md px-1.5 py-0.5 text-[11px] font-extrabold ${
                    isAhead
                      ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                      : 'bg-amber-500/15 text-amber-700 dark:text-amber-300'
                  }`}
                >
                  {t.rushEquivalentHall(hallLabel, catEst.equivalentHall)}
                </span>
              </div>

              <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
                <div
                  className={`h-full rounded-full ${
                    isAhead ? 'bg-emerald-500' : 'bg-amber-500'
                  }`}
                  style={{
                    width: `${Math.min(100, catEst.prevHallMaturityPercent)}%`,
                  }}
                />
              </div>

              <div className="mt-1 text-[11px] text-slate-500 dark:text-slate-400">
                {formatPercent(catEst.prevHallMaturityPercent, language)}{' '}
                {hallLabel} {rush.prevHallLevel}
              </div>
            </div>
          );
        })}
      </div>

      {/* Top Lagging Items */}
      <div>
        <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
          {t.rushLaggingTitle(hallLabel, rush.prevHallLevel)}
        </h3>

        {rush.laggingItems.length === 0 ? (
          <div className="mt-2 flex items-center gap-2 rounded-xl border border-emerald-400/40 bg-emerald-50 dark:bg-emerald-500/10 px-3.5 py-3 text-xs font-semibold text-emerald-700 dark:text-emerald-300">
            <CheckCircle2 className="h-4 w-4 shrink-0" />
            <span>{t.rushNoLagging(hallLabel, rush.prevHallLevel)}</span>
          </div>
        ) : (
          <div className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
            {rush.laggingItems.map((item, idx) => {
              const name = getEntityName(item.entity, language);
              return (
                <button
                  key={`${item.entity.id}-${item.instanceIndex}-${idx}`}
                  type="button"
                  onClick={() => onJumpToItem(item.entity.category, name)}
                  className="group flex items-center justify-between gap-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/60 p-2.5 text-left transition hover:border-amber-500/50 cursor-pointer"
                >
                  <div className="flex min-w-0 items-center gap-2.5">
                    <BuildingSprite
                      category={item.entity.category}
                      slug={item.entity.slug}
                      name={name}
                      level={item.currentLevel}
                      language={language}
                      size="sm"
                    />
                    <div className="min-w-0">
                      <div className="truncate text-xs font-bold text-slate-900 dark:text-white">
                        {name}
                      </div>
                      <div className="mt-0.5 flex items-center gap-1.5 text-[11px] text-slate-500 dark:text-slate-400">
                        <span>
                          {t.lvlShort} {item.currentLevel} /{' '}
                          {item.prevHallMaxLevel}
                        </span>
                        <span className="rounded bg-rose-500/15 px-1.5 py-0.2 text-[10px] font-bold text-rose-600 dark:text-rose-400">
                          {t.rushDeficitBadge(item.deficitLevels)}
                        </span>
                      </div>
                    </div>
                  </div>
                  <ChevronRight className="h-4 w-4 shrink-0 text-slate-400 transition group-hover:translate-x-0.5 group-hover:text-amber-500" />
                </button>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
