import { Gem, Sparkles, Star } from 'lucide-react';
import { formatResource } from '../lib/formatters';
import { TRANSLATIONS } from '../lib/i18n';
import { EquipmentHeroKey, Language, OreCost } from '../types/game';

interface EquipmentOreBannerProps {
  remainingOreOwned: OreCost;
  remainingOreAll: OreCost;
  includeUnowned: boolean;
  onToggleIncludeUnowned: () => void;
  selectedHero: EquipmentHeroKey | 'all';
  onSelectHero: (hero: EquipmentHeroKey | 'all') => void;
  availableHeroes: EquipmentHeroKey[];
  language: Language;
}

export function EquipmentOreBanner({
  remainingOreOwned,
  remainingOreAll,
  includeUnowned,
  onToggleIncludeUnowned,
  selectedHero,
  onSelectHero,
  availableHeroes,
  language,
}: EquipmentOreBannerProps) {
  const t = TRANSLATIONS[language];
  const ores = includeUnowned ? remainingOreAll : remainingOreOwned;

  return (
    <section className="rounded-2xl border border-indigo-300/60 dark:border-indigo-500/30 bg-white dark:bg-gradient-to-br dark:from-slate-900 dark:to-indigo-950/30 p-4 shadow-sm space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-indigo-700 dark:text-indigo-300">
          <Gem className="h-4 w-4" />
          {t.oreSummaryTitle}
        </span>

        <div className="inline-flex rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-950 p-0.5 text-[11px] font-semibold">
          <button
            type="button"
            onClick={() => includeUnowned && onToggleIncludeUnowned()}
            className={`rounded-md px-2.5 py-1 transition cursor-pointer ${
              !includeUnowned
                ? 'bg-indigo-600 text-white shadow-sm'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
            }`}
          >
            {t.oreOwnedOnlyLabel}
          </button>
          <button
            type="button"
            onClick={() => !includeUnowned && onToggleIncludeUnowned()}
            className={`rounded-md px-2.5 py-1 transition cursor-pointer ${
              includeUnowned
                ? 'bg-indigo-600 text-white shadow-sm'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
            }`}
          >
            {t.oreIncludeUnownedLabel}
          </button>
        </div>
      </div>

      {/* 3 Ore Cards */}
      <div className="grid grid-cols-3 gap-2.5">
        <div className="rounded-xl border border-sky-300/60 dark:border-sky-500/25 bg-sky-50 dark:bg-sky-500/10 px-3 py-2">
          <div className="flex items-center gap-1 text-[11px] font-medium text-sky-700 dark:text-sky-300">
            <Gem className="h-3.5 w-3.5" />
            {t.shinyOreLabel}
          </div>
          <div className="mt-0.5 text-base font-extrabold text-sky-800 dark:text-sky-200">
            {formatResource(ores.shiny, language)}
          </div>
        </div>

        <div className="rounded-xl border border-fuchsia-300/60 dark:border-fuchsia-500/25 bg-fuchsia-50 dark:bg-fuchsia-500/10 px-3 py-2">
          <div className="flex items-center gap-1 text-[11px] font-medium text-fuchsia-700 dark:text-fuchsia-300">
            <Sparkles className="h-3.5 w-3.5" />
            {t.glowyOreLabel}
          </div>
          <div className="mt-0.5 text-base font-extrabold text-fuchsia-800 dark:text-fuchsia-200">
            {formatResource(ores.glowy, language)}
          </div>
        </div>

        <div className="rounded-xl border border-amber-300/60 dark:border-amber-500/25 bg-amber-50 dark:bg-amber-500/10 px-3 py-2">
          <div className="flex items-center gap-1 text-[11px] font-medium text-amber-700 dark:text-amber-300">
            <Star className="h-3.5 w-3.5" />
            {t.starryOreLabel}
          </div>
          <div className="mt-0.5 text-base font-extrabold text-amber-800 dark:text-amber-200">
            {formatResource(ores.starry, language)}
          </div>
        </div>
      </div>

      {/* Hero Filter Pills */}
      {availableHeroes.length > 1 && (
        <div className="flex flex-wrap items-center gap-1.5 pt-1">
          <button
            type="button"
            onClick={() => onSelectHero('all')}
            className={`rounded-full px-2.5 py-1 text-[11px] font-semibold transition cursor-pointer ${
              selectedHero === 'all'
                ? 'bg-indigo-600 text-white'
                : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
            }`}
          >
            {t.allHeroesFilter}
          </button>
          {availableHeroes.map((heroKey) => (
            <button
              key={heroKey}
              type="button"
              onClick={() => onSelectHero(heroKey)}
              className={`rounded-full px-2.5 py-1 text-[11px] font-semibold transition cursor-pointer ${
                selectedHero === heroKey
                  ? 'bg-indigo-600 text-white'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
              }`}
            >
              {t.heroNames[heroKey]}
            </button>
          ))}
        </div>
      )}
    </section>
  );
}
