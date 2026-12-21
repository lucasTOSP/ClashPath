import { useEffect, useRef, useState } from 'react';
import {
  Castle,
  Check,
  Edit3,
  FileJson,
  Hammer,
  Languages,
  Moon,
  Plus,
  Sparkles,
  Sun,
  Trash2,
  X,
} from 'lucide-react';
import { MAX_BH, MIN_BH } from '../data/builderCatalog';
import { MAX_TH, MIN_TH } from '../data/catalog';
import { TRANSLATIONS } from '../lib/i18n';
import {
  BuilderBaseBuilderCount,
  GoldPassDiscount,
  HomeBuilderCount,
  Language,
  ThemeMode,
  VillageMode,
  VillageProfile,
} from '../types/game';

interface HeaderProps {
  villages: VillageProfile[];
  activeVillage: VillageProfile;
  villageMode: VillageMode;
  theme: ThemeMode;
  language: Language;
  onChangeMode: (mode: VillageMode) => void;
  onToggleTheme: () => void;
  onToggleLanguage: () => void;
  onSelectVillage: (id: string) => void;
  onCreateVillage: () => void;
  onRenameVillage: (id: string, newName: string) => void;
  onDeleteVillage: (id: string) => void;
  onChangeTh: (th: number) => void;
  onChangeBh: (bh: number) => void;
  onChangeHomeBuilders: (count: HomeBuilderCount) => void;
  onChangeBuilderBaseBuilders: (count: BuilderBaseBuilderCount) => void;
  onChangeDiscount: (discount: GoldPassDiscount) => void;
  onOpenImportModal: () => void;
}

const DISCOUNTS: GoldPassDiscount[] = [0, 10, 15, 20];
const HOME_BUILDERS: HomeBuilderCount[] = [2, 3, 4, 5, 6];
const BB_BUILDERS: BuilderBaseBuilderCount[] = [1, 2, 3];

export function Header({
  villages,
  activeVillage,
  villageMode,
  theme,
  language,
  onChangeMode,
  onToggleTheme,
  onToggleLanguage,
  onSelectVillage,
  onCreateVillage,
  onRenameVillage,
  onDeleteVillage,
  onChangeTh,
  onChangeBh,
  onChangeHomeBuilders,
  onChangeBuilderBaseBuilders,
  onChangeDiscount,
  onOpenImportModal,
}: HeaderProps) {
  const t = TRANSLATIONS[language];
  const [isEditingName, setIsEditingName] = useState(false);
  const [draftName, setDraftName] = useState(activeVillage.name);
  const [isHeaderHidden, setIsHeaderHidden] = useState(false);
  const headerRef = useRef<HTMLElement | null>(null);
  const lastScrollYRef = useRef(0);
  const upScrollAccumRef = useRef(0);

  const isBuilder = villageMode === 'builder';

  useEffect(() => {
    lastScrollYRef.current = Math.max(0, window.scrollY);
    let ticking = false;

    const updateVisibility = () => {
      ticking = false;
      const currentY = Math.max(0, window.scrollY);
      const prevY = lastScrollYRef.current;
      const delta = currentY - prevY;
      lastScrollYRef.current = currentY;

      if (currentY <= 48) {
        upScrollAccumRef.current = 0;
        setIsHeaderHidden(false);
        return;
      }

      // Ignore iOS/Android bottom rubber-band bounce
      const maxScroll =
        document.documentElement.scrollHeight - window.innerHeight;
      if (maxScroll > 0 && currentY >= maxScroll - 8) {
        return;
      }

      // Keep header open while actively typing or using a dropdown inside it
      const activeEl = document.activeElement;
      const isInteractingWithField =
        Boolean(activeEl && headerRef.current?.contains(activeEl)) &&
        (activeEl?.tagName === 'INPUT' || activeEl?.tagName === 'SELECT');

      if (isInteractingWithField) {
        upScrollAccumRef.current = 0;
        setIsHeaderHidden(false);
        return;
      }

      if (delta > 0) {
        // Scrolling down: reset upward accumulator and hide once past threshold
        upScrollAccumRef.current = 0;
        if (delta > 4 && currentY > 110) {
          setIsHeaderHidden(true);
        }
      } else if (delta < 0) {
        // Scrolling up: require intentional upward scroll (~120px) before showing again
        upScrollAccumRef.current += -delta;
        if (upScrollAccumRef.current >= 120) {
          setIsHeaderHidden(false);
          upScrollAccumRef.current = 0;
        }
      }
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(updateVisibility);
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const hideHeader = isHeaderHidden && !isEditingName;

  const startRename = () => {
    setDraftName(activeVillage.name);
    setIsEditingName(true);
  };

  const commitRename = () => {
    const trimmed = draftName.trim();
    if (trimmed) {
      onRenameVillage(activeVillage.id, trimmed);
    }
    setIsEditingName(false);
  };

  return (
    <header
      ref={headerRef}
      className={`sticky top-0 z-30 border-b border-slate-200 dark:border-slate-800/90 bg-white/90 dark:bg-slate-950/90 backdrop-blur-md transition-[transform,translate,opacity,background-color,border-color] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform ${
        hideHeader
          ? '-translate-y-full opacity-0 pointer-events-none'
          : 'translate-y-0 opacity-100'
      }`}
    >
      <div className="mx-auto flex max-w-7xl flex-col gap-2.5 px-3.5 py-2.5 sm:gap-3 sm:px-6 sm:py-3.5">
        {/* Top Row: Brand + Mode Switcher + Preferences + Actions */}
        <div className="flex flex-wrap items-center justify-between gap-2.5 sm:gap-3">
          <div className="flex items-center gap-2.5 sm:gap-3">
            <img
              src="/favicon.png"
              alt="ClashPath"
              className="h-9 w-9 shrink-0 rounded-xl shadow-md sm:h-10 sm:w-10"
            />
            <div className="flex items-center gap-2">
              <h1 className="text-base font-bold tracking-tight text-slate-900 dark:text-white sm:text-lg">
                ClashPath
              </h1>
              <span className="hidden rounded-full bg-amber-500/15 px-2 py-0.5 text-[11px] font-semibold text-amber-700 dark:text-amber-300 ring-1 ring-amber-500/30 sm:inline-flex">
                {t.thShort} 1–{MAX_TH} • {t.bhShort} 1–{MAX_BH}
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Language Switcher */}
            <button
              type="button"
              onClick={onToggleLanguage}
              title={t.switchLanguage}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-100 dark:bg-slate-900 px-2.5 py-2 text-xs font-bold text-slate-700 dark:text-slate-200 transition hover:border-amber-500/50 hover:bg-slate-200 dark:hover:bg-slate-800 cursor-pointer"
            >
              <Languages className="h-4 w-4 text-amber-600 dark:text-amber-400" />
              <span>{language === 'pt-BR' ? 'PT-BR' : 'EN'}</span>
            </button>

            {/* Light / Dark Mode Switcher */}
            <button
              type="button"
              onClick={onToggleTheme}
              title={theme === 'dark' ? t.switchToLight : t.switchToDark}
              aria-label={theme === 'dark' ? t.switchToLight : t.switchToDark}
              className="inline-flex items-center justify-center rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-100 dark:bg-slate-900 p-2 text-slate-700 dark:text-amber-300 transition hover:border-amber-500/50 hover:bg-slate-200 dark:hover:bg-slate-800 cursor-pointer"
            >
              {theme === 'dark' ? (
                <Sun className="h-4 w-4" />
              ) : (
                <Moon className="h-4 w-4" />
              )}
            </button>

            <button
              type="button"
              onClick={onOpenImportModal}
              className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-amber-500 to-orange-500 px-3.5 py-2 text-sm font-semibold text-slate-950 shadow-md shadow-amber-500/20 transition hover:brightness-110 active:scale-[0.99] cursor-pointer"
            >
              <FileJson className="h-4 w-4" />
              {t.importJsonButton}
            </button>
          </div>
        </div>

        {/* Bottom Control Strip: Mode Toggle + Account Selector + Hall Selector + Gold Pass */}
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 dark:border-slate-800/80 bg-slate-50 dark:bg-slate-900/70 px-3 py-2.5">
          <div className="flex flex-wrap items-center gap-3">
            {/* Home Village vs Builder Base Toggle */}
            <div className="inline-flex rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 p-0.5">
              <button
                type="button"
                onClick={() => onChangeMode('home')}
                className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-semibold transition cursor-pointer ${
                  !isBuilder
                    ? 'bg-amber-500 text-slate-950 shadow-sm'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                <Castle className="h-3.5 w-3.5" />
                {t.homeVillageTab}
              </button>
              <button
                type="button"
                onClick={() => onChangeMode('builder')}
                className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-semibold transition cursor-pointer ${
                  isBuilder
                    ? 'bg-sky-500 text-white shadow-sm'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                <Hammer className="h-3.5 w-3.5" />
                {t.builderBaseTab}
              </button>
            </div>

            {/* Account Selector */}
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-medium uppercase tracking-wider text-slate-500 dark:text-slate-400">
                {t.villageLabel}
              </span>

              {isEditingName ? (
                <div className="flex items-center gap-1">
                  <input
                    type="text"
                    value={draftName}
                    onChange={(e) => setDraftName(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') commitRename();
                      if (e.key === 'Escape') setIsEditingName(false);
                    }}
                    autoFocus
                    className="w-40 rounded-lg border border-amber-500/60 bg-white dark:bg-slate-950 px-2.5 py-1 text-sm text-slate-900 dark:text-white focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={commitRename}
                    className="rounded-md bg-emerald-500/20 p-1.5 text-emerald-700 dark:text-emerald-300 hover:bg-emerald-500/30 cursor-pointer"
                    title={t.saveNameTitle}
                  >
                    <Check className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsEditingName(false)}
                    className="rounded-md bg-slate-200 dark:bg-slate-800 p-1.5 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white cursor-pointer"
                    title={t.cancelTitle}
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                </div>
              ) : (
                <div className="flex items-center gap-1.5">
                  <select
                    value={activeVillage.id}
                    onChange={(e) => onSelectVillage(e.target.value)}
                    className="rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-2.5 py-1.5 text-sm font-medium text-slate-900 dark:text-white focus:border-amber-500 focus:outline-none"
                  >
                    {villages.map((v) => (
                      <option key={v.id} value={v.id}>
                        {v.name} ({t.thShort} {v.townHallLevel} / {t.bhShort}{' '}
                        {v.builderHallLevel})
                        {v.tag ? ` • ${v.tag}` : ''}
                      </option>
                    ))}
                  </select>
                  <button
                    type="button"
                    onClick={startRename}
                    className="rounded-lg border border-slate-300 dark:border-slate-800 bg-white dark:bg-slate-950 p-1.5 text-slate-500 dark:text-slate-400 transition hover:border-slate-400 dark:hover:border-slate-700 hover:text-slate-900 dark:hover:text-white cursor-pointer"
                    title={t.renameVillageTitle}
                  >
                    <Edit3 className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={onCreateVillage}
                    className="rounded-lg border border-slate-300 dark:border-slate-800 bg-white dark:bg-slate-950 p-1.5 text-slate-500 dark:text-slate-400 transition hover:border-amber-500/50 hover:text-amber-600 dark:hover:text-amber-300 cursor-pointer"
                    title={t.addVillageTitle}
                  >
                    <Plus className="h-3.5 w-3.5" />
                  </button>
                  {villages.length > 1 && (
                    <button
                      type="button"
                      onClick={() => onDeleteVillage(activeVillage.id)}
                      className="rounded-lg border border-slate-300 dark:border-slate-800 bg-white dark:bg-slate-950 p-1.5 text-slate-500 dark:text-slate-400 transition hover:border-red-500/50 hover:text-red-600 dark:hover:text-red-400 cursor-pointer"
                      title={t.deleteVillageTitle}
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Hall Selector & Gold Pass */}
          <div className="flex flex-wrap items-center gap-4">
            <div className="flex items-center gap-2">
              <label
                htmlFor="hall-select"
                className="text-xs font-medium uppercase tracking-wider text-slate-500 dark:text-slate-400"
              >
                {isBuilder ? t.builderHallLabel : t.townHallLabel}
              </label>
              {isBuilder ? (
                <select
                  id="hall-select"
                  value={activeVillage.builderHallLevel}
                  onChange={(e) => onChangeBh(Number(e.target.value))}
                  className="rounded-lg border border-sky-500/50 bg-white dark:bg-slate-950 px-2.5 py-1.5 text-sm font-bold text-sky-700 dark:text-sky-300 focus:border-sky-500 focus:outline-none"
                >
                  {Array.from(
                    { length: MAX_BH - MIN_BH + 1 },
                    (_, i) => MIN_BH + i
                  ).map((bh) => (
                    <option key={bh} value={bh}>
                      {t.bhShort} {bh}
                    </option>
                  ))}
                </select>
              ) : (
                <select
                  id="hall-select"
                  value={activeVillage.townHallLevel}
                  onChange={(e) => onChangeTh(Number(e.target.value))}
                  className="rounded-lg border border-amber-500/50 bg-white dark:bg-slate-950 px-2.5 py-1.5 text-sm font-bold text-amber-700 dark:text-amber-300 focus:border-amber-500 focus:outline-none"
                >
                  {Array.from(
                    { length: MAX_TH - MIN_TH + 1 },
                    (_, i) => MIN_TH + i
                  ).map((th) => (
                    <option key={th} value={th}>
                      {t.thShort} {th}
                    </option>
                  ))}
                </select>
              )}
            </div>

            {/* Builders Selector (2-6 Home / 1-3 Builder Base) */}
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1 text-xs font-medium uppercase tracking-wider text-slate-500 dark:text-slate-400">
                <Hammer className="h-3.5 w-3.5 text-sky-500 dark:text-sky-400" />
                {t.buildersLabel}
              </span>
              <div className="inline-flex rounded-lg border border-slate-300 dark:border-slate-800 bg-white dark:bg-slate-950 p-0.5">
                {isBuilder
                  ? BB_BUILDERS.map((count) => {
                      const active = activeVillage.builderBaseBuilders === count;
                      return (
                        <button
                          key={count}
                          type="button"
                          onClick={() => onChangeBuilderBaseBuilders(count)}
                          title={t.builderBaseBuildersTooltip(count)}
                          className={`rounded-md px-2 py-1 text-xs font-semibold transition cursor-pointer ${
                            active
                              ? 'bg-sky-500 text-white shadow-sm'
                              : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                          }`}
                        >
                          {count}
                        </button>
                      );
                    })
                  : HOME_BUILDERS.map((count) => {
                      const active = activeVillage.homeBuilders === count;
                      return (
                        <button
                          key={count}
                          type="button"
                          onClick={() => onChangeHomeBuilders(count)}
                          title={t.homeBuildersTooltip(count)}
                          className={`rounded-md px-2 py-1 text-xs font-semibold transition cursor-pointer ${
                            active
                              ? count === 6
                                ? 'bg-emerald-500 text-slate-950 shadow-sm'
                                : 'bg-amber-500 text-slate-950 shadow-sm'
                              : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                          }`}
                        >
                          {count === 6 ? '6 ★' : count}
                        </button>
                      );
                    })}
              </div>
            </div>

            {!isBuilder && (
              <div className="flex items-center gap-2">
                <span className="inline-flex items-center gap-1 text-xs font-medium uppercase tracking-wider text-amber-700 dark:text-amber-300/90">
                  <Sparkles className="h-3.5 w-3.5 text-amber-500 dark:text-amber-400" />
                  {t.goldPassLabel}
                </span>
                <div className="inline-flex rounded-lg border border-slate-300 dark:border-slate-800 bg-white dark:bg-slate-950 p-0.5">
                  {DISCOUNTS.map((d) => {
                    const active = activeVillage.goldPassDiscount === d;
                    return (
                      <button
                        key={d}
                        type="button"
                        onClick={() => onChangeDiscount(d)}
                        className={`rounded-md px-2 py-1 text-xs font-semibold transition cursor-pointer ${
                          active
                            ? 'bg-amber-500 text-slate-950 shadow-sm'
                            : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                        }`}
                      >
                        {d === 0 ? t.goldPassNone : `-${d}%`}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
