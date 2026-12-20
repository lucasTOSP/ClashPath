import { LabSubGroupFilter, Language } from '../types/game';
import { TRANSLATIONS } from '../lib/i18n';

interface LabFilterBarProps {
  selected: LabSubGroupFilter;
  counts: Partial<Record<LabSubGroupFilter, number>>;
  language: Language;
  onSelect: (filter: LabSubGroupFilter) => void;
}

const ORDERED_FILTERS: LabSubGroupFilter[] = [
  'all',
  'elixir_troop',
  'dark_troop',
  'elixir_spell',
  'dark_spell',
  'siege',
  'squad',
];

export function LabFilterBar({
  selected,
  counts,
  language,
  onSelect,
}: LabFilterBarProps) {
  const t = TRANSLATIONS[language];

  const visibleFilters = ORDERED_FILTERS.filter(
    (key) => key === 'all' || (counts[key] ?? 0) > 0
  );

  if (visibleFilters.length <= 2) return null;

  return (
    <div className="flex flex-wrap items-center gap-1.5 rounded-2xl border border-cyan-300/60 dark:border-cyan-500/25 bg-white dark:bg-slate-900/70 px-3.5 py-2.5 shadow-sm">
      {visibleFilters.map((filterKey) => {
        const active = selected === filterKey;
        const count = counts[filterKey] ?? 0;

        return (
          <button
            key={filterKey}
            type="button"
            onClick={() => onSelect(filterKey)}
            className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-xs font-semibold transition cursor-pointer ${
              active
                ? 'border-cyan-500/70 bg-cyan-500 text-slate-950 shadow-sm'
                : 'border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/60 text-slate-600 dark:text-slate-300 hover:border-cyan-500/40 hover:text-cyan-700 dark:hover:text-cyan-300'
            }`}
          >
            <span>{t.labFilters[filterKey]}</span>
            <span
              className={`rounded-full px-1.5 py-0.2 text-[10px] font-bold ${
                active
                  ? 'bg-slate-950/20 text-slate-950'
                  : 'bg-slate-200/80 dark:bg-slate-800 text-slate-500 dark:text-slate-400'
              }`}
            >
              {count}
            </span>
          </button>
        );
      })}
    </div>
  );
}
