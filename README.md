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
│   └── frontend/           # Web app ready for Vercel deploy (React + Vite + TS + Tailwind)
│       ├── public/assets/  # Supercell Fan Kit PNG sprites only (deployed with the site)
│       └── src/            # UI, catalog, JSON parser, calculators, and unit tests
├── docs/                   # Auxiliary documentation (excluded from deploy)
│   ├── GAME_IDS.md         # Official JSON IDs reference (English)
│   ├── GAME_IDS.pt-BR.md   # Official JSON IDs reference (Portuguese)
│   └── README_ASSETS.md    # Folder and filename map for Fan Kit sprites
├── scripts/                # Local maintenance scripts (excluded from deploy)
│   ├── syncOfficialData.mjs
│   └── organizeFanKitAssets.mjs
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

Whenever Supercell reduces upgrade costs or build times in a future game balance update, run the command below from the repository root to automatically sync all official values into `codigo/frontend/src/data/officialGameData.json`:

```bash
node scripts/syncOfficialData.mjs
```

### Deploy on Vercel

The repository is structured for direct hosting on **Vercel**, keeping maintenance scripts and docs in separate folders outside the web app:

- **Root Directory:** `codigo/frontend`
- **Framework Preset:** `Vite`
- **Build Command:** `npm run build`
- **Output Directory:** `dist`

---

## How to Import Your Village from the Game

1. Open **Clash of Clans** on your phone or tablet.
2. Go to **Settings** (gear icon) → **More Settings**.
3. Scroll down to **Data Export** and tap **Copy**.
4. In Clash Tracker, click **Import Game JSON** and paste the content (or click **Try Sample (TH 11 / BH 7)** to try it immediately).

All data is saved automatically in your browser's `localStorage`, with multi-village support and **`.json` Backup / Restore**.

---

## Building Images (Supercell Fan Kit)

The app works out of the box with styled fallback icons. To display the official per-level sprites downloaded from [fankit.supercell.com](https://fankit.supercell.com/), follow the folder map in `docs/README_ASSETS.md` or run the automatic organizer script from the repository root:

```bash
node scripts/organizeFanKitAssets.mjs "C:\path\to\fankit" --dry-run
node scripts/organizeFanKitAssets.mjs "C:\path\to\fankit"
```

---

## Roadmap

- [x] **Client-Side MVP:** Dashboard, multi-village `localStorage`, official game JSON parser, sample village, manual edit lock toggle (`-`, `+`, `Max`, batch Wall controls), Gold Pass discount (`0%`–`20%`), JSON backup, light/dark theme, EN/PT-BR switcher, and unit tests.
- [x] **Full Catalog (TH 1–19) & Official Costs:** Merged defenses, Giga Bomb, Hero Hall, all 6 Heroes, Laboratory (Troops, Spells, Siege Machines), 12 Pets, and official upgrade costs/times synced via `scripts/syncOfficialData.mjs`.
- [x] **Builder Base (BH 1–10) & 6th Builder (B.O.B):** All Builder Base buildings, Star Laboratory, Heroes, 1–3 builder counts, and automatic B.O.B unlock progress tracking.
- [x] **Hero Equipment, Live Timers, Helpers & Sorting:** All 44 Hero Equipment (Common, Epic, and Legendary Blizzard Axe) with Ore tracking, live upgrade countdowns, Village Helpers time boosts, separate Wall cost summary, and smart sorting.
- [x] **Per-Level Sprites & Fan Kit Organizer:** Automatic per-level sprite resolution with fallback + `scripts/organizeFanKitAssets.mjs`.
- [ ] **Future Ideas:** Installable mobile PWA (`manifest.json`), Crafted Defenses / Squad Barracks tracking, and visual Builder/Lab Gantt timeline planner.

---

## Legal Notice (Supercell Fan Content Policy)

This material is unofficial and is not endorsed by Supercell. For more information, see [Supercell's Fan Content Policy](https://supercell.com/en/fan-content-policy/).
