import { Filter, Lock, Pencil, Search } from 'lucide-react';
import { CATEGORY_META } from '../data/catalog';
import { formatPercent } from '../lib/formatters';
import { TRANSLATIONS } from '../lib/i18n';
import {
  Category,
  Language,
  VillageProgressSummary,
} from '../types/game';

interface CategoryTabsProps {
  activeCategory: Category;
  summary: VillageProgressSummary;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  onlyPending: boolean;
  onToggleOnlyPending: () => void;
  manualEditEnabled: boolean;
  onToggleManualEdit: () => void;
  language: Language;
}

/**
 * Clean toolbar for the currently selected category (selected via the top overview cards),
 * providing Search, Pending-Only filter, and Manual Edit lock/unlock toggle without
 * duplicating the category tabs.
 */
export function CategoryTabs({
  activeCategory,
  summary,
  searchQuery,
  onSearchChange,
  onlyPending,
  onToggleOnlyPending,
  manualEditEnabled,
  onToggleManualEdit,
  language,
}: CategoryTabsProps) {
  const t = TRANSLATIONS[language];
  const stats = summary.categories[activeCategory];
  const meta = CATEGORY_META[activeCategory];

  return (
    <div className="flex flex-col gap-3 rounded-2xl border border-slate-200 dark:border-slate-800/80 bg-white dark:bg-slate-900/60 px-4 py-3 shadow-sm dark:shadow-none sm:flex-row sm:items-center sm:justify-between">
      {/* Active Category Indicator */}
      <div className="flex flex-wrap items-center gap-2.5">
        <h2 className={`text-sm font-bold ${meta.accent}`}>
          {t.categories[activeCategory]}
        </h2>
        {stats && stats.totalInstances > 0 && (
          <>
            <span className="rounded-full bg-slate-100 dark:bg-slate-800 px-2 py-0.5 text-xs font-bold text-slate-700 dark:text-slate-200">
              {formatPercent(stats.percent, language)}
            </span>
            <span className="text-xs text-slate-500 dark:text-slate-400">
              {t.maxedCount(stats.maxedInstances, stats.totalInstances)}
            </span>
          </>
        )}
      </div>

      {/* Filters & Manual Edit Toggle */}
      <div className="flex flex-wrap items-center gap-2">
        <div className="relative flex-1 sm:w-56 sm:flex-none">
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

        <button
          type="button"
          onClick={onToggleManualEdit}
          title={
            manualEditEnabled
              ? t.manualEditActiveTitle
              : t.manualEditLockedTitle
          }
          className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition cursor-pointer ${
            manualEditEnabled
              ? 'border-emerald-500/60 bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
              : 'border-slate-300 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-slate-600 dark:text-slate-400 hover:border-slate-400 dark:hover:border-slate-700 hover:text-slate-900 dark:hover:text-slate-200'
          }`}
        >
          {manualEditEnabled ? (
            <Pencil className="h-3.5 w-3.5" />
          ) : (
            <Lock className="h-3.5 w-3.5" />
          )}
          {t.manualEditButton}
        </button>
      </div>
    </div>
  );
}
