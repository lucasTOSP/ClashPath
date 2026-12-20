<p align="center">
  <strong>🇺🇸 English</strong>
  &nbsp;&nbsp;|&nbsp;&nbsp;
  <a href="./README.pt-BR.md">🇧🇷 Português (Brasil)</a>
</p>

<p align="center">
  <img src="./docs/images/banner.png" alt="Clash Tracker — Clash of Clans Progress Planner" width="100%" />
</p>

<h1 align="center">Know exactly how close your village is to max — in 10 seconds.</h1>

<p align="center">
  <strong>No accounts. No passwords. No API keys. No spreadsheets.</strong><br />
  Paste the official JSON exported straight from Clash of Clans and watch your entire <strong>Home Village (TH 1–19)</strong> and <strong>Builder Base (BH 1–10)</strong> come to life.
</p>

---

## The Problem

If you play Clash of Clans seriously, you've probably asked yourself:
- *"How many days until my builders actually finish this Town Hall?"*
- *"Is my Laboratory or Pet House going to bottleneck my upgrade to the next TH?"*
- *"How many Shiny, Glowy, and Starry Ores do I still need for my Hero Equipment?"*
- *"How close am I to unlocking the 6th Builder (B.O.B)?"*

Existing trackers often force you to create accounts, manually update dozens of buildings one by one, or deal with cluttered screens. **Clash Tracker** was built to remove every bit of friction: open the page, paste your game's official export, and immediately get the full picture of your village — privately, right inside your browser.

---

## Every Level, Visually Alive

Every building, defense, trap, wall, Town Hall, and Builder Hall automatically updates its real in-game artwork the moment its level changes — including the **ruined (`broken`)** visuals for unbuilt Gem Mine and Clock Tower in Builder Base.

<p align="center">
  <img src="./codigo/frontend/public/assets/town_hall/lvl_1.webp" height="62" alt="TH 1" />
  &nbsp;➜&nbsp;
  <img src="./codigo/frontend/public/assets/town_hall/lvl_9.webp" height="62" alt="TH 9" />
  &nbsp;➜&nbsp;
  <img src="./codigo/frontend/public/assets/town_hall/lvl_14.webp" height="62" alt="TH 14" />
  &nbsp;➜&nbsp;
  <img src="./codigo/frontend/public/assets/town_hall/lvl_19.webp" height="62" alt="TH 19" />
  &nbsp;&nbsp;&nbsp;&nbsp;|&nbsp;&nbsp;&nbsp;&nbsp;
  <img src="./codigo/frontend/public/assets/defenses/cannon/lvl_1.webp" height="54" alt="Cannon Lv 1" />
  &nbsp;➜&nbsp;
  <img src="./codigo/frontend/public/assets/defenses/cannon/lvl_10.webp" height="54" alt="Cannon Lv 10" />
  &nbsp;➜&nbsp;
  <img src="./codigo/frontend/public/assets/defenses/cannon/lvl_16.webp" height="54" alt="Cannon Lv 16" />
  &nbsp;➜&nbsp;
  <img src="./codigo/frontend/public/assets/defenses/cannon/lvl_21.webp" height="54" alt="Cannon Lv 21" />
</p>

<p align="center">
  <img src="./codigo/frontend/public/assets/builder_base/resources/gem_mine/lvl_0.webp" height="48" alt="Broken Gem Mine" />
  &nbsp;➜&nbsp;
  <img src="./codigo/frontend/public/assets/builder_base/resources/gem_mine/lvl_10.webp" height="48" alt="Gem Mine Lv 10" />
  &nbsp;&nbsp;&nbsp;&nbsp;•&nbsp;&nbsp;&nbsp;&nbsp;
  <img src="./codigo/frontend/public/assets/heroes/archer_queen/default.webp" height="58" alt="Archer Queen" />
  <img src="./codigo/frontend/public/assets/heroes/dragon_duke/default.webp" height="58" alt="Dragon Duke" />
  <img src="./codigo/frontend/public/assets/equipment/blizzard_axe/default.webp" height="52" alt="Blizzard Axe" />
  <img src="./codigo/frontend/public/assets/helpers/builder_apprentice/default.webp" height="54" alt="Builder's Apprentice" />
  <img src="./codigo/frontend/public/assets/helpers/lab_assistant/default.webp" height="54" alt="Lab Assistant" />
  <img src="./codigo/frontend/public/assets/helpers/alchemist/default.webp" height="54" alt="Alchemist" />
</p>

---

## Why Players Love It

| Feature | What It Does For You |
| :--- | :--- |
| **⚡ 1-Click Official JSON Import** | Reads the game's native export and fills both Home Village and Builder Base automatically — buildings, walls, traps, heroes, lab, pets, equipment, helpers, gear-ups, and active timers. |
| **⏱️ Real Time & Resource Estimates** | Splits **Builders**, **Laboratory**, and **Pets** into clear parallel queues, separates **Wall costs** from building costs, applies **Gold Pass** discounts (`0%`–`20%`) only where they belong, and factors in **Builder's Apprentice** & **Lab Assistant**. |
| **🔔 Live Upgrade Timers** | Counts down every active upgrade in real time, tells you when your **Next Builder** will be free, and lets you apply finished upgrades in **1 click**. |
| **⚔️ Complete Up to TH 19 & BH 10** | Includes Merged Defenses, Giga Bomb, Hero Hall, Blacksmith Lv. 11, Squad Barracks & all 12 Squads, Dragon Duke, quick **Laboratory subfilters**, and all **44 Hero Equipment** (including the Legendary **Blizzard Axe**) with Ore tracking kept separate from your overall village %. |
| **🤖 Automatic 6th Builder (B.O.B)** | Tracks all 4 B.O.B unlock milestones automatically from your Builder Base & Gear-Ups — and supports up to 6 Home Village builders and 3 Builder Base builders. |
| **🏆 Clan Share Cards & Mobile PWA** | Copy a clean summary for Discord/WhatsApp or download a high-res **PNG Progress Card**. Install it to your phone's home screen to open instantly offline with all sprites cached. |
| **🌍 Bilingual & Multi-Account** | Full **English** and **Brazilian Portuguese (PT-BR)** support using official localized game names, **Dark & Light** modes, and unlimited accounts saved privately on your device. |

---

## How It Works (3 Steps)

1. In **Clash of Clans**, open **Settings → More Settings → Data Export → Copy**.
2. Open **Clash Tracker**, click **Import Game JSON**, and paste (or try the built-in **Sample Village** in 1 click).
3. Plan your next upgrades, track active timers, filter by what's pending, and share your progress card with your clan.

---

## How It Was Built

Clash Tracker was designed from day one around two principles: **instant speed** and **zero server dependency**.

- **100% Client-Side Web App:** Built with **React, TypeScript, Vite, and Tailwind CSS**. Everything runs locally in your browser using `localStorage` — no backend servers, no external databases, and no user tracking.
- **Official Game Data Pipeline:** Upgrade costs, build times, and Town Hall / Builder Hall caps are synced from official datamined Clash of Clans data via a maintenance script, keeping numbers accurate across balance updates.
- **Ultra-Light Sprite Optimization:** Over **1.8 GB** of raw high-resolution Supercell Fan Kit artwork (4K/10K PNGs) was processed through custom Python/Pillow pipelines — trimming empty margins, cleaning opaque backgrounds, and converting everything into **1,031 crisp WebP sprites totaling just ~9 MB**.
- **Installable PWA:** Equipped with a Web App Manifest and a custom Service Worker that caches sprites locally for instant repeat loads and offline browsing.

<details>
<summary><strong>For developers: running locally & deploying on Vercel</strong></summary>

```bash
# Run locally (Node.js 20+)
cd codigo/frontend
npm install
npm run dev

# Run unit tests & production build
npm test
npm run build
```

- **Vercel Deploy:** Set **Root Directory** to `codigo/frontend` (Framework: `Vite`, Build: `npm run build`, Output: `dist`). Maintenance scripts (`scripts/`) and documentation (`docs/`) stay cleanly outside the deployed frontend.
- **Refresh official game costs/times:** `node scripts/syncOfficialData.mjs`

</details>

---

## Legal Notice

This material is unofficial and is not endorsed by Supercell. For more information, see [Supercell's Fan Content Policy](https://supercell.com/en/fan-content-policy/).
