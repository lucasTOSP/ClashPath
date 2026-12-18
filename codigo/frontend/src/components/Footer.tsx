export function Footer() {
  return (
    <footer className="mt-12 border-t border-slate-800/80 bg-slate-950/80 py-6">
      <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 text-center text-xs text-slate-500 sm:px-6">
        <p>
          Este material não é oficial e não é endossado pela Supercell. Para mais
          informações, consulte a{' '}
          <a
            href="https://supercell.com/en/fan-content-policy/pt/"
            target="_blank"
            rel="noreferrer"
            className="text-amber-400/90 underline decoration-amber-500/40 underline-offset-2 hover:text-amber-300"
          >
            Política de Conteúdo de Fãs da Supercell
          </a>
          .
        </p>
        <p className="text-[11px] text-slate-600">
          100% Client-Side • Dados salvos localmente no navegador • Sprites
          opcionais em <code>public/assets/</code>
        </p>
      </div>
    </footer>
  );
}
