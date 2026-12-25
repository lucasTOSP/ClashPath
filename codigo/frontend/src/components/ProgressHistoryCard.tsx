import { useState } from 'react';
import { Camera, LineChart, Trash2 } from 'lucide-react';
import { formatPercent, formatShortDate } from '../lib/formatters';
import { TRANSLATIONS } from '../lib/i18n';
import { Language, ProgressSnapshot, VillageMode } from '../types/game';

interface ProgressHistoryCardProps {
  history: ProgressSnapshot[];
  villageMode: VillageMode;
  language: Language;
  onRecordNow: () => void;
  onClearHistory: () => void;
}

export function ProgressHistoryCard({
  history,
  villageMode,
  language,
  onRecordNow,
  onClearHistory,
}: ProgressHistoryCardProps) {
  const t = TRANSLATIONS[language];
  const isBuilder = villageMode === 'builder';
  const hallLabel = isBuilder ? t.bhShort : t.thShort;

  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);

  const points = history.map((snap) => ({
    ...snap,
    value: isBuilder ? snap.builderPercent : snap.homePercent,
    hall: isBuilder ? snap.builderHallLevel : snap.townHallLevel,
  }));

  const activeIndex =
    selectedIdx !== null && selectedIdx < points.length
      ? selectedIdx
      : points.length - 1;
  const activePoint = points[activeIndex];
  const firstPoint = points[0];
  const totalDelta =
    points.length >= 2
      ? points[points.length - 1].value - firstPoint.value
      : 0;

  // Pure SVG chart geometry
  const W = 680;
  const H = 220;
  const padL = 44;
  const padR = 20;
  const padT = 18;
  const padB = 32;
  const plotW = W - padL - padR;
  const plotH = H - padT - padB;

  const minVal =
    points.length > 0
      ? Math.max(0, Math.floor((Math.min(...points.map((p) => p.value)) - 5) / 5) * 5)
      : 0;
  const maxVal =
    points.length > 0
      ? Math.min(100, Math.ceil((Math.max(...points.map((p) => p.value)) + 5) / 5) * 5)
      : 100;
  const spanY = Math.max(10, maxVal - minVal);

  const coords = points.map((p, idx) => {
    const x =
      points.length === 1
        ? padL + plotW / 2
        : padL + (idx / (points.length - 1)) * plotW;
    const y = padT + plotH - ((p.value - minVal) / spanY) * plotH;
    return { x, y, ...p };
  });

  const linePath = coords
    .map((c, i) => `${i === 0 ? 'M' : 'L'} ${c.x.toFixed(1)} ${c.y.toFixed(1)}`)
    .join(' ');
  const areaPath =
    coords.length >= 2
      ? `${linePath} L ${coords[coords.length - 1].x.toFixed(1)} ${(
          padT + plotH
        ).toFixed(1)} L ${coords[0].x.toFixed(1)} ${(padT + plotH).toFixed(1)} Z`
      : '';

  const strokeColor = isBuilder ? '#0ea5e9' : '#f59e0b';
  const yTicks = [minVal, minVal + spanY / 2, maxVal];

  return (
    <section className="rounded-2xl border border-slate-200 dark:border-slate-800/90 bg-white dark:bg-slate-900/70 p-5 shadow-sm space-y-4">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="flex items-center gap-2 text-base font-bold text-slate-900 dark:text-white">
            <LineChart className="h-4 w-4 text-sky-500" />
            {t.historyTitle}
          </h2>
          <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
            {t.historySubtitle}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={onRecordNow}
            className="inline-flex items-center gap-1.5 rounded-lg border border-amber-500/50 bg-amber-500/15 px-3 py-1.5 text-xs font-semibold text-amber-700 dark:text-amber-300 transition hover:bg-amber-500/25 cursor-pointer"
          >
            <Camera className="h-3.5 w-3.5" />
            {t.historyRecordNowButton}
          </button>

          {points.length > 0 && (
            <button
              type="button"
              onClick={onClearHistory}
              className="inline-flex items-center gap-1 rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-2.5 py-1.5 text-xs font-semibold text-slate-600 dark:text-slate-400 transition hover:border-red-500/50 hover:text-red-500 cursor-pointer"
            >
              <Trash2 className="h-3.5 w-3.5" />
              {t.historyClearButton}
            </button>
          )}
        </div>
      </div>

      {points.length === 0 ? (
        <div className="rounded-xl border border-dashed border-slate-300 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-950/40 p-6 text-center text-xs text-slate-500 dark:text-slate-400">
          {t.historyEmptyHint}
        </div>
      ) : (
        <>
          {/* Summary Pills + Selected Point Details */}
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-slate-100 dark:bg-slate-800 px-2.5 py-0.5 font-semibold text-slate-700 dark:text-slate-200">
                {t.historyPointsCount(points.length)}
              </span>
              {points.length >= 2 && (
                <span
                  className={`rounded-full px-2.5 py-0.5 font-bold ${
                    totalDelta >= 0
                      ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                      : 'bg-rose-500/15 text-rose-700 dark:text-rose-300'
                  }`}
                >
                  {t.historyGainLabel(
                    `${totalDelta >= 0 ? '+' : ''}${formatPercent(
                      Math.abs(totalDelta),
                      language
                    )}`
                  )}
                </span>
              )}
            </div>

            {activePoint && (
              <div className="flex items-center gap-2 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/60 px-2.5 py-1 font-semibold text-slate-700 dark:text-slate-200">
                <span>{formatShortDate(activePoint.timestamp, language)}</span>
                <span>•</span>
                <span>
                  {hallLabel} {activePoint.hall}
                </span>
                <span>•</span>
                <span className={isBuilder ? 'text-sky-500' : 'text-amber-500'}>
                  {formatPercent(activePoint.value, language)}
                </span>
              </div>
            )}
          </div>

          {points.length === 1 && (
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {t.historySinglePointHint}
            </p>
          )}

          {/* Responsive Native SVG Area/Line Chart */}
          <div className="overflow-x-auto">
            <svg
              viewBox={`0 0 ${W} ${H}`}
              className="h-52 w-full min-w-[420px]"
              role="img"
              aria-label={t.historyTitle}
            >
              <defs>
                <linearGradient id="historyAreaGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor={strokeColor} stopOpacity="0.32" />
                  <stop offset="100%" stopColor={strokeColor} stopOpacity="0.02" />
                </linearGradient>
              </defs>

              {/* Horizontal grid lines + Y labels */}
              {yTicks.map((tick) => {
                const y = padT + plotH - ((tick - minVal) / spanY) * plotH;
                return (
                  <g key={tick}>
                    <line
                      x1={padL}
                      x2={W - padR}
                      y1={y}
                      y2={y}
                      stroke="currentColor"
                      className="text-slate-200 dark:text-slate-800"
                      strokeDasharray="4 4"
                    />
                    <text
                      x={padL - 8}
                      y={y + 4}
                      textAnchor="end"
                      className="fill-slate-400 dark:fill-slate-500 text-[10px] font-semibold"
                    >
                      {Math.round(tick)}%
                    </text>
                  </g>
                );
              })}

              {/* Area fill */}
              {areaPath && (
                <path d={areaPath} fill="url(#historyAreaGrad)" />
              )}

              {/* Line stroke */}
              {coords.length >= 2 && (
                <path
                  d={linePath}
                  fill="none"
                  stroke={strokeColor}
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              )}

              {/* Interactive Points */}
              {coords.map((c, idx) => {
                const isSelected = idx === activeIndex;
                const showDateLabel =
                  coords.length <= 7 ||
                  idx === 0 ||
                  idx === coords.length - 1 ||
                  idx === Math.floor(coords.length / 2);

                return (
                  <g
                    key={c.date}
                    className="cursor-pointer"
                    onMouseEnter={() => setSelectedIdx(idx)}
                    onClick={() => setSelectedIdx(idx)}
                  >
                    <circle cx={c.x} cy={c.y} r={14} fill="transparent" />
                    <circle
                      cx={c.x}
                      cy={c.y}
                      r={isSelected ? 6 : 4}
                      fill={strokeColor}
                      stroke="#0f172a"
                      strokeWidth={isSelected ? 2.5 : 1.5}
                    />
                    {showDateLabel && (
                      <text
                        x={c.x}
                        y={H - 10}
                        textAnchor="middle"
                        className="fill-slate-400 dark:fill-slate-500 text-[10px] font-semibold"
                      >
                        {formatShortDate(c.timestamp, language)}
                      </text>
                    )}
                  </g>
                );
              })}
            </svg>
          </div>
        </>
      )}
    </section>
  );
}
