<p align="center">
  <a href="./README.md">🇺🇸 English</a>
  &nbsp;&nbsp;|&nbsp;&nbsp;
  <strong>🇧🇷 Português (Brasil)</strong>
</p>

# Clash of Clans Tracker

Aplicação web **100% client-side** (sem backend e sem necessidade de chave de API) para acompanhar a progressão de vilas no **Clash of Clans** no estilo do Clash Ninja, com importação do JSON oficial exportado pelo jogo, cálculo de porcentagem de conclusão, recursos e tempo restante, além de suporte aos sprites por nível do Supercell Fan Kit.

---

## Estrutura do Projeto

```text
clash-of-clans-tracker/
├── codigo/
│   └── frontend/           # Aplicação web para deploy na Vercel (React + Vite + TS + Tailwind)
│       ├── public/assets/  # Apenas sprites PNG do Supercell Fan Kit (publicados no site)
│       └── src/            # Interface, catálogo, parser JSON, cálculos e testes
├── docs/                   # Documentação auxiliar (não incluída no deploy)
│   ├── GAME_IDS.md         # Referência oficial de IDs do JSON (Inglês)
│   ├── GAME_IDS.pt-BR.md   # Referência oficial de IDs do JSON (Português)
│   └── README_ASSETS.md    # Mapa de pastas/nomes para os sprites do Fan Kit
├── scripts/                # Scripts locais de manutenção (não incluídos no deploy)
│   ├── syncOfficialData.mjs
│   └── organizeFanKitAssets.mjs
├── .gitignore              # Regras de arquivos ignorados pelo Git
├── LICENSE                 # Licença do projeto
├── README.md               # Documentação (Inglês)
└── README.pt-BR.md         # Documentação (Português - Brasil)
```

---

## Como Executar Localmente

Pré-requisito: **Node.js 20+** instalado.

```bash
cd codigo/frontend
npm install
npm run dev
```

Abra o endereço exibido no terminal (normalmente `http://localhost:5173`).

### Rodar Testes e Build de Produção

```bash
cd codigo/frontend
npm test
npm run build
```

### Atualizar Preços e Tempos Oficiais do Jogo

Sempre que a Supercell reduzir preços ou tempos de melhoria em uma atualização futura, execute o comando abaixo na raiz do projeto para sincronizar automaticamente todos os valores oficiais em `codigo/frontend/src/data/officialGameData.json`:

```bash
node scripts/syncOfficialData.mjs
```

### Deploy na Vercel

O projeto já está organizado para hospedagem direta na **Vercel**, separando scripts e documentação em pastas próprias fora do app:

- **Root Directory:** `codigo/frontend`
- **Framework Preset:** `Vite`
- **Build Command:** `npm run build`
- **Output Directory:** `dist`

---

## Como Importar Sua Vila pelo Jogo

1. Abra o **Clash of Clans** no celular/tablet.
2. Vá em **Configurações** (engrenagem) → **Mais Configurações**.
3. Role até **Exportar dados** e toque em **Copiar**.
4. No Clash Tracker, clique em **Importar JSON do Jogo** e cole o conteúdo (ou clique em **Testar com Vila CV 11** para testar imediatamente).

Todos os dados são salvos automaticamente no `localStorage` do navegador, com suporte a múltiplas vilas e **Backup / Restauração em `.json`**.

---

## Imagens das Construções (Supercell Fan Kit)

O aplicativo já funciona com ícones estilizados em fallback. Para exibir os sprites reais de cada nível baixados em [fankit.supercell.com](https://fankit.supercell.com/), siga o mapa de pastas em `docs/README_ASSETS.md` ou use o script organizador automático na raiz do projeto:

```bash
node scripts/organizeFanKitAssets.mjs "C:\caminho\para\fankit" --dry-run
node scripts/organizeFanKitAssets.mjs "C:\caminho\para\fankit"
```

---

## Roadmap

- [x] **MVP Client-Side:** Dashboard, múltiplas vilas no `localStorage`, parser do JSON oficial do jogo, vila de exemplo, trava de edição manual (`-`, `+`, `Máx` e lote para Muros), Bilhete Dourado (`0%` a `20%`), backup JSON, tema claro/noturno, alternador PT-BR/EN e testes unitários.
- [x] **Catálogo Completo (CV 1–19) e Preços Oficiais:** Defesas fundidas, Giga Bomba, Salão de Heróis, todos os 6 Heróis, Laboratório (Tropas, Feitiços e Máquinas de Cerco), 12 Pets e custos/tempos oficiais sincronizados via `scripts/syncOfficialData.mjs`.
- [x] **Base do Construtor (CC 1–10) e 6º Construtor (B.O.B.):** Todas as construções, Laboratório Estelar, Heróis da Base do Construtor, 1–3 construtores e rastreamento automático do B.O.B.
- [x] **Equipamentos, Timers ao Vivo, Ajudantes e Ordenação:** Todos os 44 Equipamentos de Heróis (Comuns, Épicos e Lendário Machado Nevado) com cálculo de Minérios, contagem regressiva ao vivo, Ajudantes da Vila no tempo restante, custo de Muros separado e ordenação inteligente.
- [x] **Sprites por Nível e Organizador Fan Kit:** Resolução automática de sprites por nível com fallback + `scripts/organizeFanKitAssets.mjs`.
- [ ] **Próximas Ideias:** PWA instalável no celular (`manifest.json`), suporte a Defesas Artesanais / Quartel de Esquadrão e linha do tempo visual (Gantt) de construtores/laboratório.

---

## Aviso Legal (Supercell Fan Content Policy)

Este material não é oficial e não é endossado pela Supercell. Para mais informações, consulte a [Política de Conteúdo de Fãs da Supercell](https://supercell.com/en/fan-content-policy/pt/).
