import { useState } from 'react';
import {
  Castle,
  Download,
  Edit3,
  FileJson,
  Plus,
  Sparkles,
  Trash2,
  Check,
  X,
} from 'lucide-react';
import { MAX_TH, MIN_TH } from '../data/catalog';
import { GoldPassDiscount, VillageProfile } from '../types/game';

interface HeaderProps {
  villages: VillageProfile[];
  activeVillage: VillageProfile;
  onSelectVillage: (id: string) => void;
  onCreateVillage: () => void;
  onRenameVillage: (id: string, newName: string) => void;
  onDeleteVillage: (id: string) => void;
  onChangeTh: (th: number) => void;
  onChangeDiscount: (discount: GoldPassDiscount) => void;
  onOpenImportModal: () => void;
  onOpenBackupModal: () => void;
}

const DISCOUNTS: GoldPassDiscount[] = [0, 10, 15, 20];

export function Header({
  villages,
  activeVillage,
  onSelectVillage,
  onCreateVillage,
  onRenameVillage,
  onDeleteVillage,
  onChangeTh,
  onChangeDiscount,
  onOpenImportModal,
  onOpenBackupModal,
}: HeaderProps) {
  const [isEditingName, setIsEditingName] = useState(false);
  const [draftName, setDraftName] = useState(activeVillage.name);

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
    <header className="sticky top-0 z-30 border-b border-slate-800/90 bg-slate-950/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-3.5 sm:px-6">
        {/* Top Row: Brand + Actions */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-amber-400 via-amber-500 to-orange-600 text-slate-950 shadow-lg shadow-amber-500/20">
              <Castle className="h-5 w-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-lg font-bold tracking-tight text-white">
                  Clash Tracker
                </h1>
                <span className="rounded-full bg-amber-500/15 px-2 py-0.5 text-[11px] font-semibold text-amber-300 ring-1 ring-amber-500/30">
                  MVP
                </span>
              </div>
              <p className="text-xs text-slate-400">
                Acompanhe a evolução da sua vila no Clash of Clans
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={onOpenImportModal}
              className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-amber-500 to-orange-500 px-3.5 py-2 text-sm font-semibold text-slate-950 shadow-md shadow-amber-500/20 transition hover:brightness-110 active:scale-[0.99] cursor-pointer"
            >
              <FileJson className="h-4 w-4" />
              Importar JSON do Jogo
            </button>
            <button
              type="button"
              onClick={onOpenBackupModal}
              className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-sm font-medium text-slate-200 transition hover:border-slate-600 hover:bg-slate-800 cursor-pointer"
            >
              <Download className="h-4 w-4 text-slate-400" />
              Backup
            </button>
          </div>
        </div>

        {/* Bottom Control Strip: Village Selector, TH Selector, Gold Pass */}
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-800/80 bg-slate-900/70 px-3 py-2.5">
          {/* Village Selector */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-medium uppercase tracking-wider text-slate-400">
              Vila:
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
                  className="w-44 rounded-lg border border-amber-500/60 bg-slate-950 px-2.5 py-1 text-sm text-white focus:outline-none"
                />
                <button
                  type="button"
                  onClick={commitRename}
                  className="rounded-md bg-emerald-500/20 p-1.5 text-emerald-300 hover:bg-emerald-500/30 cursor-pointer"
                  title="Salvar nome"
                >
                  <Check className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => setIsEditingName(false)}
                  className="rounded-md bg-slate-800 p-1.5 text-slate-400 hover:text-white cursor-pointer"
                  title="Cancelar"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-1.5">
                <select
                  value={activeVillage.id}
                  onChange={(e) => onSelectVillage(e.target.value)}
                  className="rounded-lg border border-slate-700 bg-slate-950 px-2.5 py-1.5 text-sm font-medium text-white focus:border-amber-500 focus:outline-none"
                >
                  {villages.map((v) => (
                    <option key={v.id} value={v.id}>
                      {v.name} (CV {v.townHallLevel})
                      {v.tag ? ` • ${v.tag}` : ''}
                    </option>
                  ))}
                </select>
                <button
                  type="button"
                  onClick={startRename}
                  className="rounded-lg border border-slate-800 bg-slate-950 p-1.5 text-slate-400 transition hover:border-slate-700 hover:text-white cursor-pointer"
                  title="Renomear vila"
                >
                  <Edit3 className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={onCreateVillage}
                  className="rounded-lg border border-slate-800 bg-slate-950 p-1.5 text-slate-400 transition hover:border-amber-500/50 hover:text-amber-300 cursor-pointer"
                  title="Adicionar nova vila"
                >
                  <Plus className="h-3.5 w-3.5" />
                </button>
                {villages.length > 1 && (
                  <button
                    type="button"
                    onClick={() => onDeleteVillage(activeVillage.id)}
                    className="rounded-lg border border-slate-800 bg-slate-950 p-1.5 text-slate-400 transition hover:border-red-500/50 hover:text-red-400 cursor-pointer"
                    title="Excluir vila atual"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>
            )}
          </div>

          {/* TH & Gold Pass Controls */}
          <div className="flex flex-wrap items-center gap-4">
            <div className="flex items-center gap-2">
              <label
                htmlFor="th-select"
                className="text-xs font-medium uppercase tracking-wider text-slate-400"
              >
                Centro de Vila:
              </label>
              <select
                id="th-select"
                value={activeVillage.townHallLevel}
                onChange={(e) => onChangeTh(Number(e.target.value))}
                className="rounded-lg border border-amber-500/40 bg-slate-950 px-2.5 py-1.5 text-sm font-bold text-amber-300 focus:border-amber-400 focus:outline-none"
              >
                {Array.from({ length: MAX_TH - MIN_TH + 1 }, (_, i) => MIN_TH + i).map(
                  (th) => (
                    <option key={th} value={th}>
                      CV {th}
                    </option>
                  )
                )}
              </select>
            </div>

            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1 text-xs font-medium uppercase tracking-wider text-amber-300/90">
                <Sparkles className="h-3.5 w-3.5 text-amber-400" />
                Bilhete Dourado:
              </span>
              <div className="inline-flex rounded-lg border border-slate-800 bg-slate-950 p-0.5">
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
                          : 'text-slate-400 hover:text-white'
                      }`}
                    >
                      {d === 0 ? 'Sem' : `-${d}%`}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
