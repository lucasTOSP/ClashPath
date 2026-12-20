<p align="center">
  <a href="./README.md">🇺🇸 English</a>
  &nbsp;&nbsp;|&nbsp;&nbsp;
  <strong>🇧🇷 Português (Brasil)</strong>
</p>

# Clash of Clans Tracker

Aplicação web **100% client-side** e instalável como **PWA** (sem backend e sem necessidade de chave de API) para acompanhar a progressão de vilas no **Clash of Clans** no estilo do Clash Ninja, com importação do JSON oficial exportado pelo jogo, cálculo de porcentagem de conclusão, recursos e tempo restante (Construtores, Laboratório e Pets), card compartilhável de progresso e **1.031 sprites `.webp` integrados por nível**.

---

## Estrutura do Projeto

```text
clash-of-clans-tracker/
├── codigo/
│   └── frontend/           # Aplicação web para deploy na Vercel (React + Vite + TS + Tailwind)
│       ├── public/         # Manifesto PWA, Service Worker, favicons e 1.031 sprites WebP otimizados
│       └── src/            # Interface, catálogo, parser JSON, cálculos, card compartilhável e testes
├── docs/                   # Documentação auxiliar (não incluída no deploy)
│   ├── GAME_IDS.md         # Referência oficial de IDs do JSON (Inglês)
│   ├── GAME_IDS.pt-BR.md   # Referência oficial de IDs do JSON (Português)
│   └── README_ASSETS.md    # Mapa de pastas e slugs dos sprites
├── scripts/                # Scripts locais de manutenção (não incluídos no deploy)
│   ├── syncOfficialData.mjs
│   ├── importHomeVillageAssets.py
│   └── importBuilderBaseAssets.py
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
4. No Clash Tracker, clique em **Importar JSON do Jogo** e cole o conteúdo (ou clique em **Testar com Exemplo (CV 11 / CC 7)** para testar imediatamente).

Todos os dados são salvos automaticamente no `localStorage` do navegador, com suporte a múltiplas contas. Também é possível **instalar o site na tela inicial do celular** (PWA com cache offline dos sprites) e gerar um **Card de Progresso compartilhável (texto ou `.png`)** para enviar no clã.

---

## Funcionalidades Implementadas

- [x] **App Client-Side & PWA:** Dashboard, múltiplas contas no `localStorage`, parser do JSON oficial do jogo, vila de exemplo, trava de edição manual (`-`, `+`, `Máx` e lote para Muros), Bilhete Dourado (`0%` a `20%`), tema claro/noturno, alternador PT-BR/EN, PWA instalável no celular (`manifest.webmanifest` + Service Worker com cache dos sprites) e testes unitários.
- [x] **Catálogo Completo da Vila Principal (CV 1–19):** Defesas fundidas, Gigabomba, Salão dos Heróis, Ferreiro (até Nv. 11), Quartel das Equipes + 12 Equipes, todos os 6 Heróis, Laboratório (com subfiltros rápidos para Tropas Elixir, Negras, Feitiços, Cerco e Equipes), 12 Pets e custos/tempos oficiais sincronizados via `scripts/syncOfficialData.mjs`.
- [x] **Base do Construtor (CC 1–10) e 6º Construtor (B.O.B.):** Todas as construções (incluindo visuais quebrados `Nv. 0` da Mina de Gemas e Torre de Relógios), Laboratório Estelar, Heróis, 1–3 construtores e rastreamento automático do B.O.B.
- [x] **Equipamentos, Timers ao Vivo, Ajudantes e Ordenação:** Todos os 44 Equipamentos de Heróis (Comuns, Épicos e Lendário Machado Nevado) com cálculo de Minérios, contagem regressiva ao vivo com indicador de **Próximo Construtor Livre** e botão **Aplicar Nv. X** em 1 clique ao concluir, tempo restante de Construtores + Laboratório + Pets no topo, 3 Ajudantes da Vila com avatares, custo de Muros separado e ordenação inteligente.
- [x] **1.031 Sprites WebP por Nível e Card Compartilhável:** Imagens que atualizam automaticamente conforme o nível em toda a Vila Principal, Base do Construtor e Ajudantes (~9,15 MB no total), além de cópia de resumo formatado e download de card em `.png`.

---

## Aviso Legal (Supercell Fan Content Policy)

Este material não é oficial e não é endossado pela Supercell. Para mais informações, consulte a [Política de Conteúdo de Fãs da Supercell](https://supercell.com/en/fan-content-policy/pt/).
