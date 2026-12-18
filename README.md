<p align="center">
  <a href="#english"><strong>🇺🇸 English</strong></a>
  &nbsp;&nbsp;|&nbsp;&nbsp;
  <a href="#portugues"><strong>🇧🇷 Português (Brasil)</strong></a>
</p>

<a id="english"></a>

# Clash of Clans Tracker

A **100% client-side** web application (no backend and no API key required) to track **Clash of Clans** village progression inspired by Clash Ninja, featuring official in-game JSON export import, completion percentage calculations, remaining resources and builder time estimates, and level-based Supercell Fan Kit sprites.

---

## Project Structure

```text
clash-of-clans-tracker/
├── codigo/
│   └── frontend/           # React + Vite + TypeScript + Tailwind CSS web app
│       ├── public/assets/  # Optional Supercell Fan Kit sprites (README_ASSETS.md)
│       └── src/            # UI, catalog, JSON parser, calculators, and unit tests
├── .gitignore              # Git ignore rules
├── LICENSE                 # Project license
└── README.md               # Main documentation (EN / PT-BR)
```

---

## Running Locally

Prerequisite: **Node.js 20+** installed.

```bash
cd codigo/frontend
npm install
npm run dev
```

Open the URL displayed in your terminal (usually `http://localhost:5173`).

### Run Tests & Production Build

```bash
cd codigo/frontend
npm test
npm run build
```

---

## How to Import Your Village from the Game

1. Open **Clash of Clans** on your phone or tablet.
2. Go to **Settings** (gear icon) → **More Settings**.
3. Scroll down to **Data Export** and tap **Copy**.
4. In Clash Tracker, click **Importar JSON do Jogo** and paste the content (or click **Testar com Vila CV 11** to try it immediately).

All data is saved automatically in your browser's `localStorage`, with multi-village support and **`.json` Backup / Restore**.

---

## Building Images (Supercell Fan Kit)

The app works out of the box with styled fallback icons. To display the official per-level sprites downloaded from [fankit.supercell.com](https://fankit.supercell.com/), follow the folder map in `codigo/frontend/public/assets/README_ASSETS.md`.

---

## Roadmap

- [x] **Client-Side MVP:** Dashboard, multi-village `localStorage`, official game JSON parser, sample village, manual editing (`-`, `+`, `Max`, and batch Wall controls), Gold Pass discount (`0%`–`20%`), JSON backup, sprite fallback, and unit tests.
- [ ] **Full Catalog (TH 1–19):** Merged defenses, Giga Bomb, Hero Hall, all 6 Heroes, Laboratory (Troops, Spells, and Siege Machines), and Pets.
- [ ] **Per-Level Sprites & Fan Kit:** Level-reactive image per instance and Town Hall + Fan Kit image organizer.
- [ ] **Builder Base (BH 1–10) & Planner:** Builder Base buildings, Star Laboratory, Builder Base Heroes, and builder/lab timeline planner.

---

## Legal Notice (Supercell Fan Content Policy)

This material is unofficial and is not endorsed by Supercell. For more information, see [Supercell's Fan Content Policy](https://supercell.com/en/fan-content-policy/).

---
---

<a id="portugues"></a>

<p align="right">
  <a href="#english">🇺🇸 Read in English</a>
</p>

# Clash of Clans Tracker (Português)

Aplicação web **100% client-side** (sem backend e sem necessidade de chave de API) para acompanhar a progressão de vilas no **Clash of Clans** no estilo do Clash Ninja, com importação do JSON oficial exportado pelo jogo, cálculo de porcentagem de conclusão, recursos e tempo restante, além de suporte aos sprites por nível do Supercell Fan Kit.

---

## Estrutura do Projeto

```text
clash-of-clans-tracker/
├── codigo/
│   └── frontend/           # Aplicação web em React + Vite + TypeScript + Tailwind CSS
│       ├── public/assets/  # Sprites opcionais do Supercell Fan Kit (README_ASSETS.md)
│       └── src/            # Interface, catálogo, parser JSON, cálculos e testes
├── .gitignore              # Regras de arquivos ignorados pelo Git
├── LICENSE                 # Licença do projeto
└── README.md               # Documentação principal (EN / PT-BR)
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

---

## Como Importar Sua Vila pelo Jogo

1. Abra o **Clash of Clans** no celular/tablet.
2. Vá em **Configurações** (engrenagem) → **Mais Configurações**.
3. Role até **Exportar dados** e toque em **Copiar**.
4. No Clash Tracker, clique em **Importar JSON do Jogo** e cole o conteúdo (ou clique em **Testar com Vila CV 11** para testar imediatamente).

Todos os dados são salvos automaticamente no `localStorage` do navegador, com suporte a múltiplas vilas e **Backup / Restauração em `.json`**.

---

## Imagens das Construções (Supercell Fan Kit)

O aplicativo já funciona com ícones estilizados em fallback. Para exibir os sprites reais de cada nível baixados em [fankit.supercell.com](https://fankit.supercell.com/), siga o mapa de pastas em `codigo/frontend/public/assets/README_ASSETS.md`.

---

## Roadmap

- [x] **MVP Client-Side:** Dashboard, múltiplas vilas no `localStorage`, parser do JSON oficial do jogo, vila de exemplo, edição manual (`-`, `+`, `Máx` e lote para Muros), Bilhete Dourado (`0%` a `20%`), backup JSON, fallback de sprites e testes unitários.
- [ ] **Catálogo Completo (CV 1–19):** Defesas fundidas, Giga Bomba, Salão de Heróis, todos os 6 Heróis, Laboratório (Tropas, Feitiços e Máquinas de Cerco) e Pets.
- [ ] **Sprites por Nível & Fan Kit:** Foto mudando por instância e no Centro de Vila + organizador de imagens do Fan Kit.
- [ ] **Base do Construtor (CC 1–10) & Planejador:** Construções, Laboratório Estelar, Heróis da Base do Construtor e linha do tempo de construtores/laboratório.

---

## Aviso Legal (Supercell Fan Content Policy)

Este material não é oficial e não é endossado pela Supercell. Para mais informações, consulte a [Política de Conteúdo de Fãs da Supercell](https://supercell.com/en/fan-content-policy/pt/).
