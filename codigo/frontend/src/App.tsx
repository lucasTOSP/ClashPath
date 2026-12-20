import { useEffect, useMemo, useState } from 'react';
import { FileJson, Sparkles } from 'lucide-react';
import { ActiveUpgradesPanel } from './components/ActiveUpgradesPanel';
import { BobProgressCard } from './components/BobProgressCard';
import { BuildingCard } from './components/BuildingCard';
import { CategoryTabs } from './components/CategoryTabs';
import { EquipmentOreBanner } from './components/EquipmentOreBanner';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HelpersBar } from './components/HelpersBar';
import { ImportJsonModal } from './components/ImportJsonModal';
import { LabFilterBar } from './components/LabFilterBar';
import { ProgressOverview } from './components/ProgressOverview';
import { ShareProgressModal } from './components/ShareProgressModal';
import {
  BUILDER_CATALOG,
  BUILDER_CATEGORIES_ORDER,
  getMaxCountForBh,
} from './data/builderCatalog';
import {
  CATALOG,
  CATEGORIES_ORDER,
  getMaxCountForTh,
  getMaxLevelForTh,
} from './data/catalog';
import { DEFAULT_HELPERS, HelperKey } from './data/helpersCatalog';
import { createFreshSampleExport } from './data/sampleExport';
import { TRANSLATIONS } from './lib/i18n';
import { parseOfficialGameExport } from './lib/jsonImportParser';
import {
  calculateBobProgress,
  calculateEntityRemaining,
  calculateVillageProgress,
  getNextUpgradeInfo,
  getNormalizedInstanceLevels,
} from './lib/progressCalculator';
import {
  DEFAULT_PREFERENCES,
  createVillageProfile,
  loadAppState,
  resizeVillageForBh,
  resizeVillageForTh,
  saveAppState,
} from './lib/storage';
import {
  AppStorageState,
  BuilderBaseBuilderCount,
  BuilderCategory,
  Category,
  EntityDefinition,
  EquipmentHeroKey,
  GoldPassDiscount,
  HomeBuilderCount,
  HomeCategory,
  LabSubGroupFilter,
  Language,
  ParsedImportResult,
  SortOption,
  ThemeMode,
  VillageMode,
  VillageProfile,
} from './types/game';

export default function App() {
  const [appState, setAppState] = useState<AppStorageState>(() => loadAppState());
  const [villageMode, setVillageMode] = useState<VillageMode>('home');
  const [activeHomeCategory, setActiveHomeCategory] =
    useState<HomeCategory>('defenses');
  const [activeBuilderCategory, setActiveBuilderCategory] =
    useState<BuilderCategory>('bb_defenses');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<SortOption>('default');
  const [onlyPending, setOnlyPending] = useState(false);
  const [manualEditEnabled, setManualEditEnabled] = useState(false);
  const [includeUnownedEquipment, setIncludeUnownedEquipment] = useState(false);
  const [selectedEquipmentHero, setSelectedEquipmentHero] = useState<
    EquipmentHeroKey | 'all'
  >('all');
  const [selectedLabFilter, setSelectedLabFilter] =
    useState<LabSubGroupFilter>('all');
  const [isImportOpen, setIsImportOpen] = useState(false);
  const [isShareOpen, setIsShareOpen] = useState(false);

  const theme: ThemeMode = appState.preferences?.theme ?? DEFAULT_PREFERENCES.theme;
  const language: Language =
    appState.preferences?.language ?? DEFAULT_PREFERENCES.language;
  const t = TRANSLATIONS[language];

  const isBuilder = villageMode === 'builder';
  const activeCategory: Category = isBuilder
    ? activeBuilderCategory
    : activeHomeCategory;
  const categoriesOrder: Category[] = isBuilder
    ? BUILDER_CATEGORIES_ORDER
    : CATEGORIES_ORDER;

  useEffect(() => {
    saveAppState(appState);
  }, [appState]);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle('dark', theme === 'dark');
    root.lang = language;
  }, [theme, language]);

  const activeVillage: VillageProfile = useMemo(() => {
    return (
      appState.villages.find((v) => v.id === appState.activeVillageId) ??
      appState.villages[0]
    );
  }, [appState]);

  const currentHallLevel = isBuilder
    ? activeVillage.builderHallLevel
    : activeVillage.townHallLevel;
  const currentItemsMap = isBuilder
    ? activeVillage.builderItems
    : activeVillage.items;
  const currentCatalog = isBuilder ? BUILDER_CATALOG : CATALOG;
  const hallLabel = isBuilder ? t.bhShort : t.thShort;

  const summary = useMemo(
    () => calculateVillageProgress(activeVillage, villageMode),
    [activeVillage, villageMode]
  );

  const bobProgress = useMemo(
    () => calculateBobProgress(activeVillage),
    [activeVillage]
  );

  const activeBuilderCount = isBuilder
    ? activeVillage.builderBaseBuilders
    : activeVillage.homeBuilders;

  const effectiveDiscount: GoldPassDiscount = isBuilder
    ? 0
    : activeVillage.goldPassDiscount;

  const updateActiveVillage = (
    updater: (village: VillageProfile) => VillageProfile
  ) => {
    setAppState((prev) => ({
      ...prev,
      villages: prev.villages.map((v) =>
        v.id === activeVillage.id ? updater(v) : v
      ),
    }));
  };

  const handleSelectCategory = (cat: Category) => {
    if (isBuilder) {
      setActiveBuilderCategory(cat as BuilderCategory);
    } else {
      setActiveHomeCategory(cat as HomeCategory);
    }
  };

  const handleToggleTheme = () => {
    setAppState((prev) => ({
      ...prev,
      preferences: {
        theme: theme === 'dark' ? 'light' : 'dark',
        language,
      },
    }));
  };

  const handleToggleLanguage = () => {
    setAppState((prev) => ({
      ...prev,
      preferences: {
        theme,
        language: language === 'pt-BR' ? 'en' : 'pt-BR',
      },
    }));
  };

  const handleSelectVillage = (id: string) => {
    setAppState((prev) => ({ ...prev, activeVillageId: id }));
  };

  const handleCreateVillage = () => {
    const nextNumber = appState.villages.length + 1;
    const prefix = language === 'en' ? 'Village' : 'Vila';
    const created = createVillageProfile(`${prefix} #${nextNumber}`, 9, 5);
    setAppState((prev) => ({
      ...prev,
      activeVillageId: created.id,
      villages: [...prev.villages, created],
    }));
  };

  const handleRenameVillage = (id: string, newName: string) => {
    setAppState((prev) => ({
      ...prev,
      villages: prev.villages.map((v) =>
        v.id === id
          ? { ...v, name: newName, updatedAt: new Date().toISOString() }
          : v
      ),
    }));
  };

  const handleDeleteVillage = (id: string) => {
    if (appState.villages.length <= 1) return;
    setAppState((prev) => {
      const remaining = prev.villages.filter((v) => v.id !== id);
      return {
        ...prev,
        activeVillageId:
          prev.activeVillageId === id ? remaining[0].id : prev.activeVillageId,
        villages: remaining,
      };
    });
  };

  const handleChangeTh = (newTh: number) => {
    updateActiveVillage((v) => resizeVillageForTh(v, newTh));
  };

  const handleChangeBh = (newBh: number) => {
    updateActiveVillage((v) => resizeVillageForBh(v, newBh));
  };

  const handleChangeHomeBuilders = (count: HomeBuilderCount) => {
    updateActiveVillage((v) => ({
      ...v,
      homeBuilders: count,
      updatedAt: new Date().toISOString(),
    }));
  };

  const handleChangeBuilderBaseBuilders = (count: BuilderBaseBuilderCount) => {
    updateActiveVillage((v) => ({
      ...v,
      builderBaseBuilders: count,
      updatedAt: new Date().toISOString(),
    }));
  };

  const handleChangeGearUps = (nextCount: number) => {
    const clamped = Math.max(0, Math.min(3, nextCount));
    updateActiveVillage((v) => ({
      ...v,
      gearUpsCompleted: clamped,
      updatedAt: new Date().toISOString(),
    }));
  };

  const handleChangeDiscount = (discount: GoldPassDiscount) => {
    updateActiveVillage((v) => ({
      ...v,
      goldPassDiscount: discount,
      updatedAt: new Date().toISOString(),
    }));
  };

  const handleChangeHelper = (key: HelperKey, level: number) => {
    updateActiveVillage((v) => ({
      ...v,
      helpers: {
        ...(v.helpers ?? DEFAULT_HELPERS),
        [key]: Math.max(0, level),
      },
      updatedAt: new Date().toISOString(),
    }));
  };

  const handleUpdateEntityLevels = (
    entityId: number,
    newLevels: number[],
    newTimers?: (number | null)[]
  ) => {
    const mergeArray = <T,>(existing: T[] | undefined, next: T[]): T[] => {
      if (!existing || existing.length <= next.length) return next;
      return [...next, ...existing.slice(next.length)];
    };

    updateActiveVillage((v) => {
      if (isBuilder) {
        const prevItem = v.builderItems[entityId];
        return {
          ...v,
          builderItems: {
            ...v.builderItems,
            [entityId]: {
              entityId,
              levels: mergeArray(prevItem?.levels, newLevels),
              timers: newTimers
                ? mergeArray(prevItem?.timers, newTimers)
                : prevItem?.timers,
            },
          },
          updatedAt: new Date().toISOString(),
        };
      }
      const prevItem = v.items[entityId];
      return {
        ...v,
        items: {
          ...v.items,
          [entityId]: {
            entityId,
            levels: mergeArray(prevItem?.levels, newLevels),
            timers: newTimers
              ? mergeArray(prevItem?.timers, newTimers)
              : prevItem?.timers,
          },
        },
        updatedAt: new Date().toISOString(),
      };
    });
  };

  const handleCompleteUpgrade = (
    entityId: number,
    instanceIndex: number,
    toLevel: number
  ) => {
    const entity = currentCatalog.find((e) => e.id === entityId);
    if (!entity) return;

    const currentItem = currentItemsMap[entityId];
    const levels = getNormalizedInstanceLevels(
      entity,
      currentHallLevel,
      currentItem
    );
    const maxLevel = getMaxLevelForTh(entity, currentHallLevel);
    if (instanceIndex < 0 || instanceIndex >= levels.length) return;

    const nextLevels = [...levels];
    nextLevels[instanceIndex] = Math.max(
      nextLevels[instanceIndex],
      Math.min(maxLevel, toLevel)
    );
    const nextTimers = levels.map(
      (_, idx) => currentItem?.timers?.[idx] ?? null
    );
    nextTimers[instanceIndex] = null;

    handleUpdateEntityLevels(entityId, nextLevels, nextTimers);
  };

  const handleApplyImportToCurrent = (result: ParsedImportResult) => {
    updateActiveVillage((v) => ({
      ...v,
      tag: result.tag ?? v.tag,
      exportTimestamp: result.exportTimestamp,
      townHallLevel: result.townHallLevel,
      items: result.items,
      gearUpsCompleted: result.gearUpsCompleted,
      helpers: result.helpers,
      builderHallLevel: result.hasBuilderBase
        ? result.builderHallLevel
        : v.builderHallLevel,
      builderItems: result.hasBuilderBase
        ? result.builderItems
        : v.builderItems,
      updatedAt: new Date().toISOString(),
    }));
  };

  const handleCreateNewFromImport = (
    result: ParsedImportResult,
    villageName: string
  ) => {
    const base = createVillageProfile(
      villageName,
      result.townHallLevel,
      result.hasBuilderBase ? result.builderHallLevel : 5
    );
    const created: VillageProfile = {
      ...base,
      tag: result.tag,
      exportTimestamp: result.exportTimestamp,
      items: result.items,
      gearUpsCompleted: result.gearUpsCompleted,
      helpers: result.helpers,
      builderItems: result.hasBuilderBase
        ? result.builderItems
        : base.builderItems,
    };
    setAppState((prev) => ({
      ...prev,
      activeVillageId: created.id,
      villages: [...prev.villages, created],
    }));
  };

  const handleQuickLoadSample = () => {
    const parsed = parseOfficialGameExport(createFreshSampleExport(), language);
    handleApplyImportToCurrent(parsed);
  };

  const availableEquipmentHeroes = useMemo(() => {
    if (isBuilder || activeCategory !== 'equipment') return [];
    const heroSet = new Set<EquipmentHeroKey>();
    for (const entity of CATALOG) {
      if (entity.category !== 'equipment' || !entity.heroOwner) continue;
      const maxCount = getMaxCountForTh(entity, currentHallLevel);
      const maxLevel = getMaxLevelForTh(entity, currentHallLevel);
      if (maxCount > 0 && maxLevel > 0) {
        heroSet.add(entity.heroOwner);
      }
    }
    return Array.from(heroSet);
  }, [isBuilder, activeCategory, currentHallLevel]);

  const labSubGroupCounts = useMemo(() => {
    if (isBuilder || activeCategory !== 'laboratory') return {};
    const counts: Partial<Record<LabSubGroupFilter, number>> = { all: 0 };
    for (const entity of CATALOG) {
      if (entity.category !== 'laboratory') continue;
      const maxCount = getMaxCountForTh(entity, currentHallLevel);
      const maxLevel = getMaxLevelForTh(entity, currentHallLevel);
      if (maxCount === 0 || maxLevel === 0) continue;
      counts.all = (counts.all ?? 0) + 1;
      const group = entity.subGroup as LabSubGroupFilter | undefined;
      if (group) {
        counts[group] = (counts[group] ?? 0) + 1;
      }
    }
    return counts;
  }, [isBuilder, activeCategory, currentHallLevel]);

  const visibleEntities = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    const filtered = currentCatalog.filter((entity) => {
      if (entity.category !== activeCategory) return false;
      const maxCount = isBuilder
        ? getMaxCountForBh(entity, currentHallLevel)
        : getMaxCountForTh(entity, currentHallLevel);
      const maxLevel = getMaxLevelForTh(entity, currentHallLevel);
      if (maxCount === 0 || maxLevel === 0) {
        return false;
      }
      if (
        entity.category === 'equipment' &&
        selectedEquipmentHero !== 'all' &&
        entity.heroOwner !== selectedEquipmentHero
      ) {
        return false;
      }
      if (
        entity.category === 'laboratory' &&
        selectedLabFilter !== 'all' &&
        entity.subGroup !== selectedLabFilter
      ) {
        return false;
      }
      if (
        query &&
        !entity.name.toLowerCase().includes(query) &&
        !entity.nameEn.toLowerCase().includes(query)
      ) {
        return false;
      }
      if (onlyPending) {
        const levels = getNormalizedInstanceLevels(
          entity,
          currentHallLevel,
          currentItemsMap[entity.id]
        );
        const hasPending = levels.some((lvl) => lvl < maxLevel);
        if (!hasPending) return false;
      }
      return true;
    });

    if (sortBy === 'default') return filtered;

    const getSortMetrics = (entity: EntityDefinition) => {
      const state = currentItemsMap[entity.id];
      const levels = getNormalizedInstanceLevels(entity, currentHallLevel, state);
      const maxLevel = getMaxLevelForTh(entity, currentHallLevel);
      const hasTimer = Boolean(state?.timers?.some((tm) => tm && tm > 0));

      let minNextTime = Number.POSITIVE_INFINITY;
      let minNextCost = Number.POSITIVE_INFINITY;
      for (const lvl of levels) {
        if (lvl >= maxLevel) continue;
        const next = getNextUpgradeInfo(
          entity,
          lvl,
          currentHallLevel,
          effectiveDiscount
        );
        if (!next) continue;
        if (next.buildTimeSeconds < minNextTime) {
          minNextTime = next.buildTimeSeconds;
        }
        const costMetric =
          next.oreCost
            ? next.oreCost.shiny +
              next.oreCost.glowy * 10 +
              next.oreCost.starry * 100
            : next.resource === 'dark_elixir'
            ? next.cost * 50
            : next.cost;
        if (costMetric < minNextCost) {
          minNextCost = costMetric;
        }
      }

      const stats = calculateEntityRemaining(
        entity,
        currentHallLevel,
        effectiveDiscount,
        state
      );
      const isMaxed = stats.maxedInstances === stats.totalInstances;

      return { hasTimer, minNextTime, minNextCost, percent: stats.percent, isMaxed };
    };

    const metricsMap = new Map(filtered.map((e) => [e.id, getSortMetrics(e)]));

    return [...filtered].sort((a, b) => {
      const ma = metricsMap.get(a.id)!;
      const mb = metricsMap.get(b.id)!;

      if (sortBy === 'upgrading') {
        if (ma.hasTimer !== mb.hasTimer) return ma.hasTimer ? -1 : 1;
        return ma.minNextTime - mb.minNextTime;
      }
      if (sortBy === 'fastest') {
        if (ma.isMaxed !== mb.isMaxed) return ma.isMaxed ? 1 : -1;
        return ma.minNextTime - mb.minNextTime;
      }
      if (sortBy === 'cheapest') {
        if (ma.isMaxed !== mb.isMaxed) return ma.isMaxed ? 1 : -1;
        return ma.minNextCost - mb.minNextCost;
      }
      // closest_max: pending items closest to 100% first, already maxed at bottom
      if (ma.isMaxed !== mb.isMaxed) return ma.isMaxed ? 1 : -1;
      return mb.percent - ma.percent;
    });
  }, [
    currentCatalog,
    activeCategory,
    isBuilder,
    currentHallLevel,
    currentItemsMap,
    searchQuery,
    onlyPending,
    sortBy,
    effectiveDiscount,
    selectedEquipmentHero,
    selectedLabFilter,
  ]);

  const isEmptyBase = summary.completedLevels === 0;

  return (
    <div className="flex min-h-screen flex-col bg-slate-100 dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-colors duration-200">
      <Header
        villages={appState.villages}
        activeVillage={activeVillage}
        villageMode={villageMode}
        theme={theme}
        language={language}
        onChangeMode={(mode) => {
          setVillageMode(mode);
          setSearchQuery('');
        }}
        onToggleTheme={handleToggleTheme}
        onToggleLanguage={handleToggleLanguage}
        onSelectVillage={handleSelectVillage}
        onCreateVillage={handleCreateVillage}
        onRenameVillage={handleRenameVillage}
        onDeleteVillage={handleDeleteVillage}
        onChangeTh={handleChangeTh}
        onChangeBh={handleChangeBh}
        onChangeHomeBuilders={handleChangeHomeBuilders}
        onChangeBuilderBaseBuilders={handleChangeBuilderBaseBuilders}
        onChangeDiscount={handleChangeDiscount}
        onOpenImportModal={() => setIsImportOpen(true)}
      />

      <main className="mx-auto w-full max-w-7xl flex-1 space-y-6 px-4 py-6 sm:px-6">
        {isEmptyBase && (
          <div className="flex flex-col items-start justify-between gap-4 rounded-2xl border border-amber-400/50 dark:border-amber-500/30 bg-gradient-to-r from-amber-50 via-orange-50 to-white dark:from-amber-500/10 dark:via-orange-500/10 dark:to-slate-900 p-5 shadow-sm sm:flex-row sm:items-center">
            <div>
              <h2 className="text-base font-bold text-amber-800 dark:text-amber-200">
                {t.emptyBannerTitle(villageMode)}
              </h2>
              <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
                {t.emptyBannerDesc}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={handleQuickLoadSample}
                className="inline-flex items-center gap-1.5 rounded-lg border border-amber-500/50 bg-amber-500/15 px-3.5 py-2 text-xs font-semibold text-amber-800 dark:text-amber-200 transition hover:bg-amber-500/25 cursor-pointer"
              >
                <Sparkles className="h-4 w-4" />
                {t.testSampleButton}
              </button>
              <button
                type="button"
                onClick={() => setIsImportOpen(true)}
                className="inline-flex items-center gap-1.5 rounded-lg bg-amber-500 px-3.5 py-2 text-xs font-semibold text-slate-950 transition hover:brightness-110 cursor-pointer"
              >
                <FileJson className="h-4 w-4" />
                {t.pasteJsonButton}
              </button>
            </div>
          </div>
        )}

        <ProgressOverview
          summary={summary}
          villageMode={villageMode}
          hallLevel={currentHallLevel}
          builderCount={activeBuilderCount}
          builderApprenticeLevel={activeVillage.helpers?.builderApprentice ?? 0}
          labAssistantLevel={activeVillage.helpers?.labAssistant ?? 0}
          goldPassDiscount={effectiveDiscount}
          categoriesOrder={categoriesOrder}
          activeCategory={activeCategory}
          language={language}
          onSelectCategory={handleSelectCategory}
          onOpenShareModal={() => setIsShareOpen(true)}
        />

        <ActiveUpgradesPanel
          village={activeVillage}
          villageMode={villageMode}
          builderCount={activeBuilderCount}
          language={language}
          onCompleteUpgrade={handleCompleteUpgrade}
        />

        {!isBuilder && (
          <HelpersBar
            townHallLevel={activeVillage.townHallLevel}
            helpers={activeVillage.helpers}
            labRemainingTimeSeconds={summary.labTimeSeconds}
            manualEditEnabled={manualEditEnabled}
            language={language}
            onChangeHelper={handleChangeHelper}
          />
        )}

        {isBuilder && (
          <BobProgressCard
            bob={bobProgress}
            builderHallLevel={activeVillage.builderHallLevel}
            homeBuilders={activeVillage.homeBuilders}
            manualEditEnabled={manualEditEnabled}
            language={language}
            onChangeGearUps={handleChangeGearUps}
            onEnableSixthBuilder={() => handleChangeHomeBuilders(6)}
          />
        )}

        <CategoryTabs
          activeCategory={activeCategory}
          summary={summary}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          sortBy={sortBy}
          onSortChange={setSortBy}
          onlyPending={onlyPending}
          onToggleOnlyPending={() => setOnlyPending((prev) => !prev)}
          manualEditEnabled={manualEditEnabled}
          onToggleManualEdit={() => setManualEditEnabled((prev) => !prev)}
          language={language}
        />

        {!isBuilder && activeCategory === 'laboratory' && (
          <LabFilterBar
            selected={selectedLabFilter}
            counts={labSubGroupCounts}
            language={language}
            onSelect={setSelectedLabFilter}
          />
        )}

        {!isBuilder && activeCategory === 'equipment' && (
          <EquipmentOreBanner
            remainingOreOwned={summary.remainingOreOwned}
            remainingOreAll={summary.remainingOreAll}
            includeUnowned={includeUnownedEquipment}
            onToggleIncludeUnowned={() =>
              setIncludeUnownedEquipment((prev) => !prev)
            }
            selectedHero={selectedEquipmentHero}
            onSelectHero={setSelectedEquipmentHero}
            availableHeroes={availableEquipmentHeroes}
            language={language}
          />
        )}

        {visibleEntities.length === 0 ? (
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800/80 bg-white dark:bg-slate-900/40 p-10 text-center">
            <p className="text-sm font-medium text-slate-700 dark:text-slate-300">
              {onlyPending && !searchQuery
                ? t.allCategoryMaxed(
                    t.categories[activeCategory],
                    hallLabel,
                    currentHallLevel
                  )
                : t.noItemsInCategory(
                    t.categories[activeCategory],
                    hallLabel,
                    currentHallLevel
                  )}
            </p>
            <div className="mt-3 flex flex-wrap justify-center gap-2">
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="rounded-lg bg-slate-200 dark:bg-slate-800 px-3 py-1.5 text-xs font-semibold text-amber-700 dark:text-amber-300 hover:bg-slate-300 dark:hover:bg-slate-700 cursor-pointer"
                >
                  {t.clearSearch}
                </button>
              )}
              {onlyPending && (
                <button
                  type="button"
                  onClick={() => setOnlyPending(false)}
                  className="rounded-lg bg-slate-200 dark:bg-slate-800 px-3 py-1.5 text-xs font-semibold text-amber-700 dark:text-amber-300 hover:bg-slate-300 dark:hover:bg-slate-700 cursor-pointer"
                >
                  {t.showMaxedToo}
                </button>
              )}
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
            {visibleEntities.map((entity) => (
              <BuildingCard
                key={entity.id}
                entity={entity}
                villageMode={villageMode}
                hallLevel={currentHallLevel}
                goldPassDiscount={effectiveDiscount}
                itemState={currentItemsMap[entity.id]}
                onlyPending={onlyPending}
                manualEditEnabled={manualEditEnabled}
                language={language}
                onUpdateLevels={handleUpdateEntityLevels}
              />
            ))}
          </div>
        )}
      </main>

      <Footer language={language} />

      <ImportJsonModal
        isOpen={isImportOpen}
        activeVillageName={activeVillage.name}
        language={language}
        onClose={() => setIsImportOpen(false)}
        onApplyToCurrent={handleApplyImportToCurrent}
        onCreateNewFromImport={handleCreateNewFromImport}
      />

      <ShareProgressModal
        isOpen={isShareOpen}
        village={activeVillage}
        villageMode={villageMode}
        summary={summary}
        categoriesOrder={categoriesOrder}
        builderCount={activeBuilderCount}
        language={language}
        onClose={() => setIsShareOpen(false)}
      />
    </div>
  );
}
