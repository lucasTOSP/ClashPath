import { useMemo, useState } from 'react';
import { FlaskConical, Minus, Plus, Sparkles, Wrench } from 'lucide-react';
import {
  DEFAULT_HELPERS,
  HELPERS_CATALOG,
  HelperKey,
  getMaxHelperLevelForTh,
} from '../data/helpersCatalog';
import { getHelperSpriteCandidates } from '../lib/assetResolver';
import { formatDuration } from '../lib/formatters';
import { TRANSLATIONS } from '../lib/i18n';
import { estimateEffectiveLabTimeSeconds } from '../lib/progressCalculator';
import { HelpersState, Language } from '../types/game';

interface HelpersBarProps {
  townHallLevel: number;
  helpers?: HelpersState;
  labRemainingTimeSeconds: number;
  manualEditEnabled: boolean;
  language: Language;
  onChangeHelper: (key: HelperKey, level: number) => void;
}

const HELPER_SPRITE_META: Record<
  HelperKey,
  {
    slug: 'builder_apprentice' | 'lab_assistant' | 'alchemist';
    boxClass: string;
  }
> = {
  builderApprentice: {
    slug: 'builder_apprentice',
    boxClass:
      'from-amber-500/20 to-orange-200/60 dark:from-amber-500/20 dark:to-orange-950/50 border-amber-400/50 dark:border-amber-500/30',
  },
  labAssistant: {
    slug: 'lab_assistant',
    boxClass:
      'from-cyan-500/20 to-sky-200/60 dark:from-cyan-500/20 dark:to-sky-950/50 border-cyan-400/50 dark:border-cyan-500/30',
  },
  alchemist: {
    slug: 'alchemist',
    boxClass:
      'from-violet-500/20 to-fuchsia-200/60 dark:from-violet-500/20 dark:to-fuchsia-950/50 border-violet-400/50 dark:border-violet-500/30',
  },
};

function HelperAvatar({
  helperKey,
  label,
  dimmed,
}: {
  helperKey: HelperKey;
  label: string;
  dimmed: boolean;
}) {
  const meta = HELPER_SPRITE_META[helperKey];
  const candidates = useMemo(
    () => getHelperSpriteCandidates(meta.slug),
    [meta.slug]
  );
  const [idx, setIdx] = useState(0);
  const src = candidates[idx];

  return (
    <div
      className={`flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-xl border bg-gradient-to-br shadow-inner ${meta.boxClass}`}
    >
      {src ? (
        <img
          src={src}
          alt={label}
          loading="lazy"
          decoding="async"
          className={`h-full w-full object-contain p-0.5 ${
            dimmed ? 'opacity-45 grayscale-[45%]' : ''
          }`}
          onError={() => setIdx((prev) => prev + 1)}
        />
      ) : helperKey === 'builderApprentice' ? (
        <Wrench className="h-4 w-4 text-amber-500" />
      ) : helperKey === 'labAssistant' ? (
        <FlaskConical className="h-4 w-4 text-cyan-500" />
      ) : (
        <Sparkles className="h-4 w-4 text-violet-500" />
      )}
    </div>
  );
}

export function HelpersBar({
  townHallLevel,
  helpers,
  labRemainingTimeSeconds,
  manualEditEnabled,
  language,
  onChangeHelper,
}: HelpersBarProps) {
  const t = TRANSLATIONS[language];
  const state = helpers ?? DEFAULT_HELPERS;

  // Helpers unlock starting at TH 9 (Lab Assistant TH9, Builder's Apprentice TH10, Alchemist TH11)
  if (townHallLevel < 9) return null;

  const estLabWithAssistant =
    state.labAssistant > 0 && labRemainingTimeSeconds > 0
      ? estimateEffectiveLabTimeSeconds(
          labRemainingTimeSeconds,
          state.labAssistant
        )
      : 0;

  return (
    <section className="rounded-2xl border border-slate-200 dark:border-slate-800/90 bg-white dark:bg-slate-900/60 px-4 py-3 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Sparkles className="h-4 w-4 text-violet-600 dark:text-violet-400" />
          <span className="text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300">
            {t.helpersTitle}
          </span>
        </div>

        {estLabWithAssistant > 0 && (
          <span className="inline-flex items-center gap-1 rounded-full bg-cyan-500/15 px-2.5 py-0.5 text-[11px] font-semibold text-cyan-700 dark:text-cyan-300">
            <FlaskConical className="h-3 w-3" />
            {t.labAssistantActiveBadge(
              state.labAssistant,
              formatDuration(estLabWithAssistant, language)
            )}
          </span>
        )}
      </div>

      <div className="mt-2.5 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
        {HELPERS_CATALOG.map((helper) => {
          const maxLvl = getMaxHelperLevelForTh(helper, townHallLevel);
          const unlocked = maxLvl > 0;
          const currentLvl = unlocked ? Math.min(maxLvl, state[helper.key]) : 0;
          const label = language === 'en' ? helper.nameEn : helper.name;

          const boostLabel =
            helper.key === 'alchemist'
              ? t.helperAlchemistDesc
              : currentLvl > 0
              ? t.helperDailyBoost(currentLvl)
              : '—';

          return (
            <div
              key={helper.id}
              className={`flex items-center justify-between gap-2 rounded-xl border px-3 py-2 ${
                unlocked
                  ? 'border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/60'
                  : 'border-slate-200/70 dark:border-slate-800/50 bg-slate-50/50 dark:bg-slate-950/30 opacity-65'
              }`}
            >
              <div className="flex min-w-0 items-center gap-2.5">
                <HelperAvatar
                  helperKey={helper.key}
                  label={label}
                  dimmed={!unlocked || currentLvl === 0}
                />

                <div className="min-w-0">
                  <div className="truncate text-xs font-bold text-slate-900 dark:text-white">
                    {label}
                  </div>

                  <div className="mt-0.5 flex items-center gap-2 text-[11px] text-slate-500 dark:text-slate-400">
                    {unlocked ? (
                      <>
                        <span className="font-semibold text-slate-700 dark:text-slate-200">
                          {t.lvlShort} {currentLvl}/{maxLvl}
                        </span>
                        <span>•</span>
                        <span
                          className={
                            currentLvl > 0
                              ? 'font-semibold text-emerald-600 dark:text-emerald-400'
                              : ''
                          }
                        >
                          {boostLabel}
                        </span>
                      </>
                    ) : (
                      <span>{t.helperLockedTh(helper.unlockTh)}</span>
                    )}
                  </div>
                </div>
              </div>

              {manualEditEnabled && unlocked && (
                <div className="flex shrink-0 items-center gap-1">
                  <button
                    type="button"
                    disabled={currentLvl <= 0}
                    onClick={() => onChangeHelper(helper.key, currentLvl - 1)}
                    className="flex h-6 w-6 items-center justify-center rounded-md border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-35 cursor-pointer"
                    title={t.decreaseLevelTitle}
                  >
                    <Minus className="h-3 w-3" />
                  </button>
                  <button
                    type="button"
                    disabled={currentLvl >= maxLvl}
                    onClick={() => onChangeHelper(helper.key, currentLvl + 1)}
                    className="flex h-6 w-6 items-center justify-center rounded-md border border-amber-500/40 bg-amber-500/15 text-amber-700 dark:text-amber-300 hover:bg-amber-500/25 disabled:opacity-35 cursor-pointer"
                    title={t.increaseLevelTitle}
                  >
                    <Plus className="h-3 w-3" />
                  </button>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
