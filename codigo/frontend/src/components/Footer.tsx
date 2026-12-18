import { TRANSLATIONS } from '../lib/i18n';
import { Language } from '../types/game';

interface FooterProps {
  language: Language;
}

export function Footer({ language }: FooterProps) {
  const t = TRANSLATIONS[language];

  return (
    <footer className="mt-12 border-t border-slate-200 dark:border-slate-800/80 bg-white/80 dark:bg-slate-950/80 py-6 transition-colors">
      <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 text-center text-xs text-slate-500 sm:px-6">
        <p>
          {t.fanContentPrefix}{' '}
          <a
            href={t.fanContentUrl}
            target="_blank"
            rel="noreferrer"
            className="text-amber-600 dark:text-amber-400/90 underline decoration-amber-500/40 underline-offset-2 hover:text-amber-700 dark:hover:text-amber-300"
          >
            {t.fanContentLinkText}
          </a>
          .
        </p>
        <p className="text-[11px] text-slate-400 dark:text-slate-600">
          {t.footerMeta}
        </p>
      </div>
    </footer>
  );
}
