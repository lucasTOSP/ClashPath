import { ReactNode } from 'react';
import { CheckCircle2, Circle, Hammer, Minus, Plus, Sparkles } from 'lucide-react';
import { TRANSLATIONS } from '../lib/i18n';
import { BobProgressSummary, HomeBuilderCount, Language } from '../types/game';

interface BobProgressCardProps {
  bob: BobProgressSummary;
  builderHallLevel: number;
  homeBuilders: HomeBuilderCount;
  manualEditEnabled: boolean;
  language: Language;
  onChangeGearUps: (nextCount: number) => void;
  onEnableSixthBuilder: () => void;
}

function BobTaskItem({
  done,
  label,
  trailing,
}: {
  done: boolean;
  label: string;
  trailing?: ReactNode;
}) {
  return (
    <div
      className={`flex items-center justify-between gap-2 rounded-xl border px-3 py-2 text-xs ${
        done
          ? 'border-emerald-400/40 bg-emerald-500/10 text-emerald-800 dark:text-emerald-200'
          : 'border-slate-200 dark:border-slate-800 bg-white/70 dark:bg-slate-950/60 text-slate-700 dark:text-slate-300'
      }`}
    >
      <div className="flex items-center gap-2">
        {done ? (
          <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
        ) : (
          <Circle className="h-4 w-4 shrink-0 text-slate-400 dark:text-slate-600" />
        )}
        <span className="font-medium">{label}</span>
      </div>
      {trailing}
    </div>
  );
}

export function BobProgressCard({
  bob,
  builderHallLevel,
  homeBuilders,
  manualEditEnabled,
  language,
  onChangeGearUps,
  onEnableSixthBuilder,
}: BobProgressCardProps) {
  const t = TRANSLATIONS[language];
  const progressPct = Math.round((bob.completedTasks / bob.totalTasks) * 100);

  return (
    <section className="rounded-2xl border border-sky-300/70 dark:border-sky-500/30 bg-gradient-to-br from-sky-50/90 via-white to-indigo-50/60 dark:from-sky-950/30 dark:via-slate-900/80 dark:to-indigo-950/30 p-4 shadow-sm">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="flex items-start gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sky-500/15 text-sky-600 dark:text-sky-400 ring-1 ring-sky-500/30">
            <Hammer className="h-5 w-5" />
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="text-sm font-bold text-slate-900 dark:text-white">
                {t.bobCardTitle}
              </h2>
              {bob.isUnlocked ? (
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700 dark:text-emerald-300 ring-1 ring-emerald-500/30">
                  <Sparkles className="h-3 w-3" />
                  {t.bobUnlockedBadge}
                </span>
              ) : (
                <span className="rounded-full bg-sky-500/15 px-2 py-0.5 text-[11px] font-bold text-sky-700 dark:text-sky-300">
                  {bob.completedTasks}/{bob.totalTasks} ({progressPct}%)
                </span>
              )}
            </div>
            <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-400">
              {t.bobCardSubtitle}
            </p>
          </div>
        </div>

        {bob.isUnlocked && (
          <div>
            {homeBuilders === 6 ? (
              <span className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-500/40 bg-emerald-500/15 px-3 py-1.5 text-xs font-semibold text-emerald-700 dark:text-emerald-300">
                <CheckCircle2 className="h-3.5 w-3.5" />
                {t.bobSixthActiveBadge}
              </span>
            ) : (
              <button
                type="button"
                onClick={onEnableSixthBuilder}
                className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-500 px-3 py-1.5 text-xs font-semibold text-slate-950 shadow-sm transition hover:brightness-110 cursor-pointer"
              >
                <Sparkles className="h-3.5 w-3.5" />
                {t.bobEnableSixthButton}
              </button>
            )}
          </div>
        )}
      </div>

      {/* Checklist Grid */}
      <div className="mt-3.5 grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-5">
        <BobTaskItem
          done={bob.builderHallReady}
          label={t.bobTaskBh9(builderHallLevel)}
        />

        <BobTaskItem
          done={bob.gearUpsReady}
          label={t.bobTaskGearUps(bob.gearUpsCompleted)}
          trailing={
            manualEditEnabled ? (
              <div className="flex shrink-0 items-center gap-1">
                <button
                  type="button"
                  disabled={bob.gearUpsCompleted <= 0}
                  onClick={() => onChangeGearUps(bob.gearUpsCompleted - 1)}
                  className="flex h-5 w-5 items-center justify-center rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 disabled:opacity-35 cursor-pointer"
                >
                  <Minus className="h-3 w-3" />
                </button>
                <button
                  type="button"
                  disabled={bob.gearUpsCompleted >= 3}
                  onClick={() => onChangeGearUps(bob.gearUpsCompleted + 1)}
                  className="flex h-5 w-5 items-center justify-center rounded border border-sky-500/40 bg-sky-500/15 text-sky-700 dark:text-sky-300 disabled:opacity-35 cursor-pointer"
                >
                  <Plus className="h-3 w-3" />
                </button>
              </div>
            ) : undefined
          }
        />

        <BobTaskItem
          done={bob.troopReady}
          label={t.bobTaskTroop18(bob.maxTroopLevel)}
        />

        <BobTaskItem
          done={bob.defenseReady}
          label={t.bobTaskDefense9(bob.maxDefenseLevel)}
        />

        <BobTaskItem
          done={bob.heroesReady}
          label={t.bobTaskHeroes45(bob.combinedHeroLevels)}
        />
      </div>

      <p className="mt-2.5 text-[11px] text-slate-500 dark:text-slate-400">
        {t.bobBotoNote}
      </p>
    </section>
  );
}
