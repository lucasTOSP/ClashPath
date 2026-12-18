import { useEffect, useMemo, useState } from 'react';
import { FileJson, Sparkles } from 'lucide-react';
import { BackupModal } from './components/BackupModal';
import { BuildingCard } from './components/BuildingCard';
import { CategoryTabs } from './components/CategoryTabs';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { ImportJsonModal } from './components/ImportJsonModal';
import { ProgressOverview } from './components/ProgressOverview';
import { CATALOG, CATEGORY_META, getMaxCountForTh, getMaxLevelForTh } from './data/catalog';
import { SAMPLE_TH11_EXPORT } from './data/sampleExport';
import { parseOfficialGameExport } from './lib/jsonImportParser';
import {
  calculateVillageProgress,
  getNormalizedInstanceLevels,
} from './lib/progressCalculator';
import {
  createVillageProfile,
  loadAppState,
  resizeVillageForTh,
  saveAppState,
} from './lib/storage';
import {
  AppStorageState,
  Category,
  GoldPassDiscount,
  ParsedImportResult,
  VillageProfile,
} from './types/game';

export default function App() {
  const [appState, setAppState] = useState<AppStorageState>(() => loadAppState());
  const [activeCategory, setActiveCategory] = useState<Category>('defenses');
  const [searchQuery, setSearchQuery] = useState('');
  const [onlyPending, setOnlyPending] = useState(false);
  const [isImportOpen, setIsImportOpen] = useState(false);
  const [isBackupOpen, setIsBackupOpen] = useState(false);

  // Persist to localStorage on every state update
  useEffect(() => {
    saveAppState(appState);
  }, [appState]);

  const activeVillage: VillageProfile = useMemo(() => {
    return (
      appState.villages.find((v) => v.id === appState.activeVillageId) ??
      appState.villages[0]
    );
  }, [appState]);

  const summary = useMemo(
    () => calculateVillageProgress(activeVillage),
    [activeVillage]
  );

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

  const handleSelectVillage = (id: string) => {
    setAppState((prev) => ({ ...prev, activeVillageId: id }));
  };

  const handleCreateVillage = () => {
    const nextNumber = appState.villages.length + 1;
    const created = createVillageProfile(`Vila #${nextNumber}`, 9);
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

  const handleChangeDiscount = (discount: GoldPassDiscount) => {
    updateActiveVillage((v) => ({
      ...v,
      goldPassDiscount: discount,
      updatedAt: new Date().toISOString(),
    }));
  };

  const handleUpdateEntityLevels = (
    entityId: number,
    newLevels: number[],
    newTimers?: (number | null)[]
  ) => {
    updateActiveVillage((v) => ({
      ...v,
      items: {
        ...v.items,
        [entityId]: {
          entityId,
          levels: newLevels,
          timers: newTimers ?? v.items[entityId]?.timers,
        },
      },
      updatedAt: new Date().toISOString(),
    }));
  };

  const handleApplyImportToCurrent = (result: ParsedImportResult) => {
    updateActiveVillage((v) => ({
      ...v,
      tag: result.tag ?? v.tag,
      townHallLevel: result.townHallLevel,
      items: result.items,
      updatedAt: new Date().toISOString(),
    }));
  };

  const handleCreateNewFromImport = (
    result: ParsedImportResult,
    villageName: string
  ) => {
    const base = createVillageProfile(villageName, result.townHallLevel);
    const created: VillageProfile = {
      ...base,
      tag: result.tag,
      items: result.items,
    };
    setAppState((prev) => ({
      ...prev,
      activeVillageId: created.id,
      villages: [...prev.villages, created],
    }));
  };

  const handleQuickLoadSample = () => {
    const parsed = parseOfficialGameExport(SAMPLE_TH11_EXPORT);
    handleApplyImportToCurrent(parsed);
  };

  // Entities visible for current category & filters
  const visibleEntities = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return CATALOG.filter((entity) => {
      if (entity.category !== activeCategory) return false;
      const maxCount = getMaxCountForTh(entity, activeVillage.townHallLevel);
      const maxLevel = getMaxLevelForTh(entity, activeVillage.townHallLevel);
      if (maxCount === 0 || maxLevel === 0) {
        return false;
      }
      if (query && !entity.name.toLowerCase().includes(query)) {
        return false;
      }
      if (onlyPending) {
        const levels = getNormalizedInstanceLevels(
          entity,
          activeVillage.townHallLevel,
          activeVillage.items[entity.id]
        );
        const hasPending = levels.some((lvl) => lvl < maxLevel);
        if (!hasPending) return false;
      }
      return true;
    });
  }, [activeCategory, activeVillage.townHallLevel, activeVillage.items, searchQuery, onlyPending]);

  const isEmptyVillage = summary.completedLevels === 0;

  return (
    <div className="flex min-h-screen flex-col bg-slate-950 text-slate-100">
      <Header
        villages={appState.villages}
        activeVillage={activeVillage}
        onSelectVillage={handleSelectVillage}
        onCreateVillage={handleCreateVillage}
        onRenameVillage={handleRenameVillage}
        onDeleteVillage={handleDeleteVillage}
        onChangeTh={handleChangeTh}
        onChangeDiscount={handleChangeDiscount}
        onOpenImportModal={() => setIsImportOpen(true)}
        onOpenBackupModal={() => setIsBackupOpen(true)}
      />

      <main className="mx-auto w-full max-w-7xl flex-1 space-y-6 px-4 py-6 sm:px-6">
        {/* Welcome Banner for brand-new empty village */}
        {isEmptyVillage && (
          <div className="flex flex-col items-start justify-between gap-4 rounded-2xl border border-amber-500/30 bg-gradient-to-r from-amber-500/10 via-orange-500/10 to-slate-900 p-5 sm:flex-row sm:items-center">
            <div>
              <h2 className="text-base font-bold text-amber-200">
                Sua vila ainda está zerada!
              </h2>
              <p className="mt-1 text-xs text-slate-300">
                Cole o JSON exportado direto do Clash of Clans para preencher tudo
                automaticamente, ou carregue a vila de exemplo (CV 11) em 1 clique.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={handleQuickLoadSample}
                className="inline-flex items-center gap-1.5 rounded-lg border border-amber-400/50 bg-amber-500/15 px-3.5 py-2 text-xs font-semibold text-amber-200 transition hover:bg-amber-500/25 cursor-pointer"
              >
                <Sparkles className="h-4 w-4" />
                Testar com Vila CV 11
              </button>
              <button
                type="button"
                onClick={() => setIsImportOpen(true)}
                className="inline-flex items-center gap-1.5 rounded-lg bg-amber-500 px-3.5 py-2 text-xs font-semibold text-slate-950 transition hover:brightness-110 cursor-pointer"
              >
                <FileJson className="h-4 w-4" />
                Colar meu JSON
              </button>
            </div>
          </div>
        )}

        <ProgressOverview
          summary={summary}
          townHallLevel={activeVillage.townHallLevel}
          goldPassDiscount={activeVillage.goldPassDiscount}
          activeCategory={activeCategory}
          onSelectCategory={setActiveCategory}
        />

        <CategoryTabs
          activeCategory={activeCategory}
          onSelectCategory={setActiveCategory}
          summary={summary}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          onlyPending={onlyPending}
          onToggleOnlyPending={() => setOnlyPending((prev) => !prev)}
        />

        {/* Building Cards Grid */}
        {visibleEntities.length === 0 ? (
          <div className="rounded-2xl border border-slate-800/80 bg-slate-900/40 p-10 text-center">
            <p className="text-sm font-medium text-slate-300">
              {onlyPending && !searchQuery ? (
                <>
                  Tudo em{' '}
                  <strong>{CATEGORY_META[activeCategory].label}</strong> já está
                  no máximo do CV {activeVillage.townHallLevel}!
                </>
              ) : (
                <>
                  Nenhuma construção de{' '}
                  <strong>{CATEGORY_META[activeCategory].label}</strong>{' '}
                  disponível para este filtro no CV {activeVillage.townHallLevel}.
                </>
              )}
            </p>
            <div className="mt-3 flex flex-wrap justify-center gap-2">
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="rounded-lg bg-slate-800 px-3 py-1.5 text-xs font-semibold text-amber-300 hover:bg-slate-700 cursor-pointer"
                >
                  Limpar busca
                </button>
              )}
              {onlyPending && (
                <button
                  type="button"
                  onClick={() => setOnlyPending(false)}
                  className="rounded-lg bg-slate-800 px-3 py-1.5 text-xs font-semibold text-amber-300 hover:bg-slate-700 cursor-pointer"
                >
                  Mostrar também maximizados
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
                townHallLevel={activeVillage.townHallLevel}
                goldPassDiscount={activeVillage.goldPassDiscount}
                itemState={activeVillage.items[entity.id]}
                onlyPending={onlyPending}
                onUpdateLevels={handleUpdateEntityLevels}
              />
            ))}
          </div>
        )}
      </main>

      <Footer />

      <ImportJsonModal
        isOpen={isImportOpen}
        activeVillageName={activeVillage.name}
        onClose={() => setIsImportOpen(false)}
        onApplyToCurrent={handleApplyImportToCurrent}
        onCreateNewFromImport={handleCreateNewFromImport}
      />

      <BackupModal
        isOpen={isBackupOpen}
        appState={appState}
        onClose={() => setIsBackupOpen(false)}
        onRestoreBackup={(restored) => setAppState(restored)}
      />
    </div>
  );
}
