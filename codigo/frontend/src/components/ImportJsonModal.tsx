import { useMemo, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  ClipboardPaste,
  FileJson,
  Sparkles,
  X,
} from 'lucide-react';
import { SAMPLE_TH11_EXPORT } from '../data/sampleExport';
import { TRANSLATIONS } from '../lib/i18n';
import { JsonImportError, parseOfficialGameExport } from '../lib/jsonImportParser';
import { Language, ParsedImportResult } from '../types/game';

interface ImportJsonModalProps {
  isOpen: boolean;
  activeVillageName: string;
  language: Language;
  onClose: () => void;
  onApplyToCurrent: (result: ParsedImportResult) => void;
  onCreateNewFromImport: (result: ParsedImportResult, villageName: string) => void;
}

export function ImportJsonModal({
  isOpen,
  activeVillageName,
  language,
  onClose,
  onApplyToCurrent,
  onCreateNewFromImport,
}: ImportJsonModalProps) {
  const t = TRANSLATIONS[language];
  const [rawJson, setRawJson] = useState('');
  const [importMode, setImportMode] = useState<'current' | 'new'>('current');
  const [newVillageName, setNewVillageName] = useState('');

  const { preview, error } = useMemo(() => {
    if (!rawJson.trim()) {
      return { preview: null, error: null };
    }
    try {
      const parsed = parseOfficialGameExport(rawJson, language);
      return { preview: parsed, error: null };
    } catch (err) {
      return {
        preview: null,
        error:
          err instanceof JsonImportError ? err.message : t.genericJsonError,
      };
    }
  }, [rawJson, language, t.genericJsonError]);

  if (!isOpen) return null;

  const handleLoadSample = () => {
    const freshSample = {
      ...SAMPLE_TH11_EXPORT,
      timestamp: Math.floor(Date.now() / 1000),
    };
    setRawJson(JSON.stringify(freshSample, null, 2));
    if (!newVillageName) {
      setNewVillageName(
        language === 'en' ? 'Sample TH 11 Village' : 'Vila Exemplo CV 11'
      );
    }
  };

  const handleConfirm = () => {
    if (!preview) return;
    if (importMode === 'current') {
      onApplyToCurrent(preview);
    } else {
      const fallbackPrefix = language === 'en' ? 'Village' : 'Vila';
      const name =
        newVillageName.trim() ||
        (preview.tag
          ? `${fallbackPrefix} ${preview.tag}`
          : `${fallbackPrefix} ${t.thShort} ${preview.townHallLevel}`);
      onCreateNewFromImport(preview, name);
    }
    setRawJson('');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
    >
      <div className="flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 px-5 py-4">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-amber-500/15 text-amber-600 dark:text-amber-400">
              <FileJson className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-slate-900 dark:text-white">
                {t.importModalTitle}
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {t.importModalSubtitle}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Body */}
        <div className="space-y-4 overflow-y-auto p-5">
          {/* Instructions */}
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/70 p-3.5 text-xs text-slate-700 dark:text-slate-300">
            <p className="font-semibold text-amber-700 dark:text-amber-300">
              {t.importHowToTitle}
            </p>
            <ol className="mt-1.5 list-inside list-decimal space-y-1 text-slate-600 dark:text-slate-400">
              {t.importSteps.map((step, i) => (
                <li key={i}>{step}</li>
              ))}
            </ol>
          </div>

          {/* Quick Actions */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <label
              htmlFor="json-export-input"
              className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400"
            >
              <ClipboardPaste className="h-3.5 w-3.5" />
              {t.jsonContentLabel}
            </label>
            <button
              type="button"
              onClick={handleLoadSample}
              className="inline-flex items-center gap-1.5 rounded-lg border border-amber-500/40 bg-amber-500/10 px-3 py-1.5 text-xs font-semibold text-amber-700 dark:text-amber-300 transition hover:bg-amber-500/20 cursor-pointer"
            >
              <Sparkles className="h-3.5 w-3.5" />
              {t.loadSampleButton}
            </button>
          </div>

          <textarea
            id="json-export-input"
            rows={7}
            value={rawJson}
            onChange={(e) => setRawJson(e.target.value)}
            placeholder='{"tag": "#...", "buildings": [...], "traps": [...], "heroes": [...], "units": [...], "spells": [...]}'
            className="w-full rounded-xl border border-slate-300 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-3 font-mono text-xs text-slate-800 dark:text-slate-200 placeholder:text-slate-400 dark:placeholder:text-slate-600 focus:border-amber-500/60 focus:outline-none"
          />

          {/* Error Feedback */}
          {error && (
            <div className="flex items-start gap-2 rounded-xl border border-red-400/50 dark:border-red-500/40 bg-red-50 dark:bg-red-500/10 p-3 text-xs text-red-700 dark:text-red-200">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-500 dark:text-red-400" />
              <span>{error}</span>
            </div>
          )}

          {/* Valid Preview */}
          {preview && (
            <div className="space-y-3 rounded-xl border border-emerald-400/40 dark:border-emerald-500/30 bg-emerald-50 dark:bg-emerald-500/10 p-3.5">
              <div className="flex items-center gap-2 text-xs font-semibold text-emerald-700 dark:text-emerald-300">
                <CheckCircle2 className="h-4 w-4" />
                {t.validJsonPreviewTitle}
              </div>

              <div className="grid grid-cols-2 gap-2 text-xs sm:grid-cols-5">
                <div className="rounded-lg bg-white/80 dark:bg-slate-950/70 p-2">
                  <span className="text-slate-500 dark:text-slate-400">
                    {t.previewTownHall}
                  </span>
                  <div className="mt-0.5 text-sm font-bold text-amber-600 dark:text-amber-300">
                    {t.thShort} {preview.townHallLevel}
                  </div>
                </div>
                <div className="rounded-lg bg-white/80 dark:bg-slate-950/70 p-2">
                  <span className="text-slate-500 dark:text-slate-400">
                    {t.previewBuilderHall}
                  </span>
                  <div className="mt-0.5 text-sm font-bold text-sky-600 dark:text-sky-300">
                    {preview.hasBuilderBase
                      ? `${t.bhShort} ${preview.builderHallLevel}`
                      : '—'}
                  </div>
                </div>
                <div className="rounded-lg bg-white/80 dark:bg-slate-950/70 p-2">
                  <span className="text-slate-500 dark:text-slate-400">
                    {t.previewTag}
                  </span>
                  <div className="mt-0.5 text-sm font-bold text-slate-900 dark:text-white">
                    {preview.tag ?? t.tagNotProvided}
                  </div>
                </div>
                <div className="rounded-lg bg-white/80 dark:bg-slate-950/70 p-2">
                  <span className="text-slate-500 dark:text-slate-400">
                    {t.previewRecognized}
                  </span>
                  <div className="mt-0.5 text-sm font-bold text-emerald-600 dark:text-emerald-300">
                    {preview.recognizedCount}
                  </div>
                </div>
                <div className="rounded-lg bg-white/80 dark:bg-slate-950/70 p-2">
                  <span className="text-slate-500 dark:text-slate-400">
                    {t.previewActiveTimers}
                  </span>
                  <div className="mt-0.5 text-sm font-bold text-sky-600 dark:text-sky-300">
                    {preview.activeTimersCount}
                  </div>
                </div>
              </div>

              {preview.ignoredCount > 0 && (
                <p className="text-[11px] text-slate-600 dark:text-slate-300">
                  {t.ignoredNotice(preview.ignoredCount)}
                </p>
              )}

              {/* Destination Mode */}
              <div className="flex flex-col gap-2 border-t border-emerald-500/20 pt-2.5 sm:flex-row sm:items-center">
                <label className="inline-flex items-center gap-2 text-xs text-slate-700 dark:text-slate-200 cursor-pointer">
                  <input
                    type="radio"
                    name="importMode"
                    checked={importMode === 'current'}
                    onChange={() => setImportMode('current')}
                    className="accent-amber-500"
                  />
                  {t.updateCurrentVillage(activeVillageName)}
                </label>
                <label className="inline-flex items-center gap-2 text-xs text-slate-700 dark:text-slate-200 cursor-pointer">
                  <input
                    type="radio"
                    name="importMode"
                    checked={importMode === 'new'}
                    onChange={() => setImportMode('new')}
                    className="accent-amber-500"
                  />
                  {t.createNewVillageOption}
                </label>
              </div>

              {importMode === 'new' && (
                <input
                  type="text"
                  value={newVillageName}
                  onChange={(e) => setNewVillageName(e.target.value)}
                  placeholder={t.newVillagePlaceholder}
                  className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-3 py-1.5 text-sm text-slate-900 dark:text-white focus:border-amber-500 focus:outline-none"
                />
              )}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-end gap-2 border-t border-slate-200 dark:border-slate-800 px-5 py-3.5">
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-4 py-2 text-sm font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
          >
            {t.cancelButton}
          </button>
          <button
            type="button"
            disabled={!preview}
            onClick={handleConfirm}
            className="rounded-lg bg-gradient-to-r from-amber-500 to-orange-500 px-4 py-2 text-sm font-semibold text-slate-950 shadow-md transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-40 cursor-pointer"
          >
            {t.applyImportButton}
          </button>
        </div>
      </div>
    </div>
  );
}
