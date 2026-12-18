import { ChangeEvent, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Download,
  Upload,
  X,
} from 'lucide-react';
import { TRANSLATIONS } from '../lib/i18n';
import { exportBackupJson, parseBackupJson } from '../lib/storage';
import { AppStorageState, Language } from '../types/game';

interface BackupModalProps {
  isOpen: boolean;
  appState: AppStorageState;
  language: Language;
  onClose: () => void;
  onRestoreBackup: (newState: AppStorageState) => void;
}

export function BackupModal({
  isOpen,
  appState,
  language,
  onClose,
  onRestoreBackup,
}: BackupModalProps) {
  const t = TRANSLATIONS[language];
  const [error, setError] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleDownloadBackup = () => {
    const json = exportBackupJson(appState);
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const dateStamp = new Date().toISOString().slice(0, 10);
    const a = document.createElement('a');
    a.href = url;
    a.download = `clash-tracker-backup-${dateStamp}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setError(null);
    setSuccessMsg(t.backupDownloadedMsg);
  };

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      try {
        const text = String(reader.result ?? '');
        const restored = parseBackupJson(text, language);
        onRestoreBackup(restored);
        setError(null);
        setSuccessMsg(t.backupRestoredMsg(restored.villages.length));
      } catch (err) {
        setSuccessMsg(null);
        setError(
          err instanceof Error ? err.message : t.backupGenericError
        );
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
    >
      <div className="w-full max-w-md overflow-hidden rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-2xl">
        <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 px-5 py-4">
          <h2 className="text-base font-bold text-slate-900 dark:text-white">
            {t.backupModalTitle}
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="space-y-4 p-5">
          <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
            {t.backupDesc(appState.villages.length)}
          </p>

          <div className="grid grid-cols-1 gap-3">
            <button
              type="button"
              onClick={handleDownloadBackup}
              className="flex items-center justify-center gap-2 rounded-xl bg-amber-500 px-4 py-2.5 text-sm font-semibold text-slate-950 transition hover:brightness-110 cursor-pointer"
            >
              <Download className="h-4 w-4" />
              {t.exportBackupButton}
            </button>

            <label className="flex items-center justify-center gap-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-4 py-2.5 text-sm font-medium text-slate-700 dark:text-slate-200 transition hover:border-slate-400 dark:hover:border-slate-600 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer">
              <Upload className="h-4 w-4 text-slate-500 dark:text-slate-400" />
              {t.restoreBackupButton}
              <input
                type="file"
                accept="application/json,.json"
                onChange={handleFileChange}
                className="hidden"
              />
            </label>
          </div>

          {error && (
            <div className="flex items-start gap-2 rounded-xl border border-red-400/50 dark:border-red-500/40 bg-red-50 dark:bg-red-500/10 p-3 text-xs text-red-700 dark:text-red-200">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-500 dark:text-red-400" />
              <span>{error}</span>
            </div>
          )}

          {successMsg && (
            <div className="flex items-start gap-2 rounded-xl border border-emerald-400/50 dark:border-emerald-500/40 bg-emerald-50 dark:bg-emerald-500/10 p-3 text-xs text-emerald-700 dark:text-emerald-200">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
              <span>{successMsg}</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
