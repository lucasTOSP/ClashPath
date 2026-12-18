import { Clock, Coins, Droplet, Flame, TrendingUp } from 'lucide-react';
import { CATEGORIES_ORDER, CATEGORY_META } from '../data/catalog';
import { formatDuration, formatPercent, formatResource } from '../lib/formatters';
import { Category, VillageProgressSummary } from '../types/game';

interface ProgressOverviewProps {
  summary: VillageProgressSummary;
  townHallLevel: number;
  goldPassDiscount: number;
  activeCategory: Category;
  onSelectCategory: (cat: Category) => void;
}

export function ProgressOverview({
  summary,
  townHallLevel,
  goldPassDiscount,
  activeCategory,
  onSelectCategory,
}: ProgressOverviewProps) {
  const estimatedFiveBuilders = Math.ceil(summary.remainingTimeSeconds / 5);

  return (
    <section className="space-y-4">
      {/* Top 3 Hero Metric Cards */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {/* Overall Progress */}
        <div className="rounded-2xl border border-slate-800/90 bg-gradient-to-br from-slate-900 to-slate-950 p-5 shadow-lg">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-slate-400">
              <TrendingUp className="h-4 w-4 text-amber-400" />
              Progresso Geral (CV {townHallLevel})
            </span>
            <span className="text-2xl font-extrabold text-amber-400">
              {formatPercent(summary.overallPercent)}
            </span>
          </div>

          <div className="mt-3 h-3 w-full overflow-hidden rounded-full bg-slate-800">
            <div
              className="h-full rounded-full bg-gradient-to-r from-amber-500 via-yellow-400 to-emerald-400 transition-all duration-500"
              style={{ width: `${Math.min(100, summary.overallPercent)}%` }}
            />
          </div>

          <div className="mt-3 flex items-center justify-between text-xs text-slate-400">
            <span>
              <strong className="text-slate-200">
                {summary.completedLevels.toLocaleString('pt-BR')}
              </strong>{' '}
              de {summary.totalLevels.toLocaleString('pt-BR')} níveis concluídos
            </span>
            {goldPassDiscount > 0 && (
              <span className="rounded bg-amber-500/15 px-1.5 py-0.5 font-semibold text-amber-300">
                -{goldPassDiscount}% ativo
              </span>
            )}
          </div>
        </div>

        {/* Remaining Builder Time */}
        <div className="rounded-2xl border border-slate-800/90 bg-gradient-to-br from-slate-900 to-slate-950 p-5 shadow-lg">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-slate-400">
              <Clock className="h-4 w-4 text-sky-400" />
              Tempo Restante
            </span>
            <span className="text-xs text-slate-500">Total de construtores</span>
          </div>

          <div className="mt-2.5 flex items-baseline gap-2">
            <span className="text-2xl font-extrabold text-white">
              {summary.remainingTimeSeconds > 0
                ? formatDuration(summary.remainingTimeSeconds)
                : 'Concluído!'}
            </span>
          </div>

          <p className="mt-2 text-xs text-slate-400">
            {summary.remainingTimeSeconds > 0 ? (
              <>
                Com 5 construtores:{' '}
                <strong className="text-sky-300">
                  ~{formatDuration(estimatedFiveBuilders)}
                </strong>
              </>
            ) : (
              'Todas as construções catalogadas estão no máximo deste CV.'
            )}
          </p>
        </div>

        {/* Remaining Resources */}
        <div className="rounded-2xl border border-slate-800/90 bg-gradient-to-br from-slate-900 to-slate-950 p-5 shadow-lg">
          <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
            Recursos Restantes Estimados
          </span>

          <div className="mt-3 grid grid-cols-3 gap-2">
            <div className="rounded-xl border border-amber-500/20 bg-amber-500/5 p-2.5">
              <div className="flex items-center gap-1 text-[11px] font-medium text-amber-300">
                <Coins className="h-3.5 w-3.5" />
                Ouro
              </div>
              <div className="mt-1 text-base font-bold text-amber-200">
                {formatResource(summary.remainingCost.gold)}
              </div>
            </div>

            <div className="rounded-xl border border-fuchsia-500/20 bg-fuchsia-500/5 p-2.5">
              <div className="flex items-center gap-1 text-[11px] font-medium text-fuchsia-300">
                <Droplet className="h-3.5 w-3.5" />
                Elixir
              </div>
              <div className="mt-1 text-base font-bold text-fuchsia-200">
                {formatResource(summary.remainingCost.elixir)}
              </div>
            </div>

            <div className="rounded-xl border border-violet-500/20 bg-violet-500/5 p-2.5">
              <div className="flex items-center gap-1 text-[11px] font-medium text-violet-300">
                <Flame className="h-3.5 w-3.5" />
                Negro
              </div>
              <div className="mt-1 text-base font-bold text-violet-200">
                {formatResource(summary.remainingCost.dark_elixir)}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Category Progress Mini Cards */}
      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-6">
        {CATEGORIES_ORDER.map((cat) => {
          const stats = summary.categories[cat];
          const meta = CATEGORY_META[cat];
          const isSelected = activeCategory === cat;
          const isMaxed = stats.totalLevels > 0 && stats.percent >= 100;

          return (
            <button
              key={cat}
              type="button"
              onClick={() => onSelectCategory(cat)}
              className={`group rounded-xl border p-3 text-left transition cursor-pointer ${
                isSelected
                  ? 'border-amber-500/60 bg-slate-900 shadow-md shadow-amber-500/10'
                  : 'border-slate-800/80 bg-slate-900/50 hover:border-slate-700 hover:bg-slate-900/80'
              }`}
            >
              <div className="flex items-center justify-between gap-1">
                <span className={`text-xs font-semibold ${meta.accent}`}>
                  {meta.label}
                </span>
                <span
                  className={`text-xs font-bold ${
                    isMaxed ? 'text-emerald-400' : 'text-slate-200'
                  }`}
                >
                  {stats.totalInstances === 0 ? '—' : formatPercent(stats.percent)}
                </span>
              </div>

              <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-slate-800">
                <div
                  className={`h-full rounded-full transition-all duration-300 ${
                    isMaxed
                      ? 'bg-emerald-400'
                      : 'bg-gradient-to-r from-amber-500 to-orange-400'
                  }`}
                  style={{
                    width: `${
                      stats.totalInstances === 0 ? 0 : Math.min(100, stats.percent)
                    }%`,
                  }}
                />
              </div>

              <div className="mt-1.5 text-[11px] text-slate-400">
                {stats.totalInstances === 0
                  ? 'Desbloqueia depois'
                  : `${stats.maxedInstances}/${stats.totalInstances} no máx`}
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}
