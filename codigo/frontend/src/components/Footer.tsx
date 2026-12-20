import { Github } from 'lucide-react';
import { TRANSLATIONS } from '../lib/i18n';
import { Language } from '../types/game';

interface FooterProps {
  language: Language;
}

export function Footer({ language }: FooterProps) {
  const t = TRANSLATIONS[language];

  return (
    <footer className="mt-12 border-t border-slate-200 dark:border-slate-800/80 bg-white/80 dark:bg-slate-950/80 py-6 transition-colors">
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-2 px-4 text-center text-xs text-slate-500 sm:px-6">
        <p>
          {t.fanContentPrefix}{' '}
          <a
            href={t.fanContentUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-amber-600 dark:text-amber-400/90 underline decoration-amber-500/40 underline-offset-2 hover:text-amber-700 dark:hover:text-amber-300"
          >
            {t.fanContentLinkText}
          </a>
          .
        </p>
        <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-[11px] text-slate-400 dark:text-slate-500">
          <span>{t.footerMeta}</span>
          <span aria-hidden="true">•</span>
          <a
            href="https://github.com/lucasTOSP"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-medium text-slate-600 dark:text-slate-300 transition hover:text-amber-600 dark:hover:text-amber-400"
          >
            <Github className="h-3.5 w-3.5" />
            github.com/lucasTOSP
          </a>
        </div>
      </div>
    </footer>
  );
}
