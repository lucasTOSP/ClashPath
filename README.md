<p align="center">
  <strong>🇺🇸 English</strong>
  &nbsp;&nbsp;|&nbsp;&nbsp;
  <a href="./README.pt-BR.md">🇧🇷 Português (Brasil)</a>
</p>

# Clash of Clans Tracker

A **100% client-side** installable PWA (no backend and no API key required) to track **Clash of Clans** village progression inspired by Clash Ninja, featuring official in-game JSON export import, completion percentage calculations, remaining resources and builder/lab/pet time estimates, shareable progress cards, and **1,031 integrated per-level WebP sprites**.

---

## Project Structure

```text
clash-of-clans-tracker/
├── codigo/
│   └── frontend/           # Web app ready for Vercel deploy (React + Vite + TS + Tailwind)
│       ├── public/         # PWA manifest, Service Worker, favicons & 1,031 optimized WebP sprites
│       └── src/            # UI, catalog, JSON parser, calculators, share card & unit tests
├── docs/                   # Auxiliary documentation (excluded from deploy)
│   ├── GAME_IDS.md         # Official JSON IDs reference (English)
│   ├── GAME_IDS.pt-BR.md   # Official JSON IDs reference (Portuguese)
│   └── README_ASSETS.md    # Folder and slug map for sprites
├── scripts/                # Local maintenance scripts (excluded from deploy)
│   ├── syncOfficialData.mjs
│   ├── importHomeVillageAssets.py
│   └── importBuilderBaseAssets.py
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

All data is saved automatically in your browser's `localStorage` with multi-account support. You can also **install the app to your phone's home screen** (PWA with offline sprite caching) and export a **Shareable Progress Card (`.png` or text summary)** for your clan.

---

## Implemented Features

- [x] **Client-Side MVP & PWA:** Dashboard, multi-account `localStorage`, official game JSON parser, sample village, manual edit lock toggle (`-`, `+`, `Max`, batch Wall controls), Gold Pass discount (`0%`–`20%`), light/dark theme, EN/PT-BR switcher, installable mobile PWA (`manifest.webmanifest` + Service Worker cache), and unit tests.
- [x] **Full Home Village Catalog (TH 1–19):** Merged defenses, Giga Bomb, Hero Hall, Blacksmith (up to Lv. 11), Squad Barracks + 12 Squads, all 6 Heroes, Laboratory (Troops, Spells, Siege Machines, Squads with quick subfilters), 12 Pets, and official upgrade costs/times synced via `scripts/syncOfficialData.mjs`.
- [x] **Builder Base (BH 1–10) & 6th Builder (B.O.B):** All Builder Base buildings (including broken Level 0 Gem Mine & Clock Tower sprites), Star Laboratory, Heroes, 1–3 builder counts, and automatic B.O.B unlock progress tracking.
- [x] **Hero Equipment, Live Timers, Helpers & Sorting:** All 44 Hero Equipment (Common, Epic, and Legendary Blizzard Axe) with Ore tracking, live upgrade countdowns with **Next Free Builder** indicator and **1-click Apply Level** on finished timers, Builder/Lab/Pets remaining time estimates, 3 Village Helpers with avatars, separate Wall cost summary, and smart sorting.
- [x] **1,031 Integrated Per-Level WebP Sprites & Shareable Progress Card:** Dynamic level-accurate sprites across Home Village, Builder Base, and Helpers (~9.15 MB total), plus one-click formatted clan summary copy and PNG card download.

---

## Legal Notice (Supercell Fan Content Policy)

This material is unofficial and is not endorsed by Supercell. For more information, see [Supercell's Fan Content Policy](https://supercell.com/en/fan-content-policy/).
