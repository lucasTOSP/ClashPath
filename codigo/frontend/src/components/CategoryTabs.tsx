import { Filter, Search } from 'lucide-react';
import { formatPercent } from '../lib/formatters';
import { TRANSLATIONS } from '../lib/i18n';
import {
  Category,
  Language,
  VillageMode,
  VillageProgressSummary,
} from '../types/game';

interface CategoryTabsProps {
  villageMode: VillageMode;
  categoriesOrder: Category[];
  activeCategory: Category;
  onSelectCategory: (cat: Category) => void;
  summary: VillageProgressSummary;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  onlyPending: boolean;
  onToggleOnlyPending: () => void;
  language: Language;
}

export function CategoryTabs({
  villageMode,
  categoriesOrder,
  activeCategory,
  onSelectCategory,
  summary,
  searchQuery,
  onSearchChange,
  onlyPending,
  onToggleOnlyPending,
  language,
}: CategoryTabsProps) {
  const t = TRANSLATIONS[language];
  const isBuilder = villageMode === 'builder';

  return (
    <div className="flex flex-col gap-3 rounded-2xl border border-slate-200 dark:border-slate-800/80 bg-white dark:bg-slate-900/60 p-3 shadow-sm dark:shadow-none sm:flex-row sm:items-center sm:justify-between">
      {/* Tabs */}
      <div className="flex flex-wrap gap-1.5">
        {categoriesOrder.map((cat) => {
          const active = activeCategory === cat;
          const stats = summary.categories[cat];
          if (!stats) return null;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => onSelectCategory(cat)}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm font-medium transition cursor-pointer ${
                active
                  ? isBuilder
                    ? 'bg-sky-500 text-white font-semibold shadow-sm'
                    : 'bg-amber-500 text-slate-950 font-semibold shadow-sm'
                  : 'bg-slate-100 dark:bg-slate-950/60 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <span>{t.categories[cat]}</span>
              {stats.totalInstances > 0 && (
                <span
                  className={`rounded px-1.5 py-0.5 text-[11px] font-bold leading-none ${
                    active
                      ? isBuilder
                        ? 'bg-slate-950/25 text-white'
                        : 'bg-slate-950/20 text-slate-950'
                      : 'bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-400'
                  }`}
                >
                  {formatPercent(stats.percent, language)}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Filters */}
      <div className="flex flex-wrap items-center gap-2">
        <div className="relative flex-1 sm:w-52 sm:flex-none">
          <Search className="pointer-events-none absolute top-1/2 left-2.5 h-4 w-4 -translate-y-1/2 text-slate-400 dark:text-slate-500" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder={t.searchPlaceholder}
            className="w-full rounded-lg border border-slate-300 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 py-1.5 pr-3 pl-8 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:border-amber-500/60 focus:outline-none"
          />
        </div>

        <button
          type="button"
          onClick={onToggleOnlyPending}
          className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition cursor-pointer ${
            onlyPending
              ? 'border-amber-500/60 bg-amber-500/15 text-amber-700 dark:text-amber-300'
              : 'border-slate-300 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-slate-600 dark:text-slate-400 hover:border-slate-400 dark:hover:border-slate-700 hover:text-slate-900 dark:hover:text-slate-200'
          }`}
        >
          <Filter className="h-3.5 w-3.5" />
          {t.onlyPendingButton}
        </button>
      </div>
    </div>
  );
}
