import { Filter, Search } from 'lucide-react';
import { CATEGORIES_ORDER, CATEGORY_META } from '../data/catalog';
import { formatPercent } from '../lib/formatters';
import { Category, VillageProgressSummary } from '../types/game';

interface CategoryTabsProps {
  activeCategory: Category;
  onSelectCategory: (cat: Category) => void;
  summary: VillageProgressSummary;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  onlyPending: boolean;
  onToggleOnlyPending: () => void;
}

export function CategoryTabs({
  activeCategory,
  onSelectCategory,
  summary,
  searchQuery,
  onSearchChange,
  onlyPending,
  onToggleOnlyPending,
}: CategoryTabsProps) {
  return (
    <div className="flex flex-col gap-3 rounded-2xl border border-slate-800/80 bg-slate-900/60 p-3 sm:flex-row sm:items-center sm:justify-between">
      {/* Tabs */}
      <div className="flex flex-wrap gap-1.5">
        {CATEGORIES_ORDER.map((cat) => {
          const active = activeCategory === cat;
          const stats = summary.categories[cat];
          return (
            <button
              key={cat}
              type="button"
              onClick={() => onSelectCategory(cat)}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm font-medium transition cursor-pointer ${
                active
                  ? 'bg-amber-500 text-slate-950 font-semibold shadow-sm'
                  : 'bg-slate-950/60 text-slate-300 hover:bg-slate-800 hover:text-white'
              }`}
            >
              <span>{CATEGORY_META[cat].label}</span>
              {stats.totalInstances > 0 && (
                <span
                  className={`rounded px-1.5 py-0.5 text-[11px] font-bold leading-none ${
                    active
                      ? 'bg-slate-950/20 text-slate-950'
                      : 'bg-slate-800 text-slate-400'
                  }`}
                >
                  {formatPercent(stats.percent)}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Filters */}
      <div className="flex flex-wrap items-center gap-2">
        <div className="relative flex-1 sm:w-52 sm:flex-none">
          <Search className="pointer-events-none absolute top-1/2 left-2.5 h-4 w-4 -translate-y-1/2 text-slate-500" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Buscar construção..."
            className="w-full rounded-lg border border-slate-800 bg-slate-950 py-1.5 pr-3 pl-8 text-sm text-slate-100 placeholder:text-slate-500 focus:border-amber-500/60 focus:outline-none"
          />
        </div>

        <button
          type="button"
          onClick={onToggleOnlyPending}
          className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition cursor-pointer ${
            onlyPending
              ? 'border-amber-500/60 bg-amber-500/15 text-amber-300'
              : 'border-slate-800 bg-slate-950 text-slate-400 hover:border-slate-700 hover:text-slate-200'
          }`}
        >
          <Filter className="h-3.5 w-3.5" />
          Apenas pendentes
        </button>
      </div>
    </div>
  );
}
