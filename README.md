<p align="center">
  <strong>🇺🇸 English</strong>
  &nbsp;&nbsp;|&nbsp;&nbsp;
  <a href="./README.pt-BR.md">🇧🇷 Português (Brasil)</a>
</p>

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
├── README.md               # Documentation (English)
└── README.pt-BR.md         # Documentation (Português - Brasil)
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

### Update Official Game Costs & Upgrade Times

Whenever Supercell reduces upgrade costs or build times in a future game balance update, run the command below to automatically sync all official values into `src/data/officialGameData.json`:

```bash
cd codigo/frontend
npm run sync:data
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
