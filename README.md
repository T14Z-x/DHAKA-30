# DHAKA 30: SURVIVAL SIMULATOR

**Can you make it through 30 days in Dhaka without going broke, burning out, or losing your peace of mind?**

DHAKA 30 is a bilingual, comic-book-style survival game. Choose a character, face the everyday chaos of the city, and make choices that affect your wallet, energy, mental peace, and street smarts.

## Screenshots

<p align="center">
  <img src="docs/screenshots/intro-trailer.png" alt="DHAKA 30 animated intro trailer" width="48%" />
  <img src="docs/screenshots/gameplay.png" alt="DHAKA 30 gameplay event card" width="48%" />
</p>

## Features

- **30-day survival runs** balancing Wallet, Energy, Mental Peace, and Street Smarts.
- **11 playable characters**, each with different starting resources, perks, drawbacks, and story events.
- **208 bilingual event cards** set around Dhaka, with choices that can trigger later consequences.
- **10 quick mini-games**, milestone boss events, and optional hardcore mutators.
- **Four ways to play:** Story Run, Daily Seed, 10-day Sprint, and Free Run with a custom hero.
- **Run variety and progression:** daily quests, unlockable heroes, stickers and themes, plus a pitstop shop with usable items.
- **Shareable scorecards and rival challenges** to compare runs with friends.
- **English and Bangla** interface and event text.

Player progress and custom cards are saved in the browser's local storage. No account is required; clearing site data will remove that local progress.

See the [complete card catalog](CARDS_CATALOG.md) for the event deck.

## Getting started

### Requirements

- Node.js 18.18 or newer (Node.js 20+ recommended)
- npm

### Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Production build

```bash
npm run build
npm start
```

## Controls

- Select a choice by clicking/tapping it, swiping the event card, or pressing **1**, **2**, or **3**.
- Choose a neighborhood route by clicking/tapping it or pressing **1**, **2**, or **3**.
- After an outcome, press **Enter** or **Space** to continue.
- On the menu, press **Enter** to start a run.

## Built with

- [Next.js](https://nextjs.org/) and [React](https://react.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Framer Motion](https://www.framer.com/motion/)

## Project structure

```text
src/
  app/          Next.js application and global styles
  components/   Game screens, event cards, mini-games, and modals
  data/         Characters, event packs, Bangla translations, and game content
  lib/          Game engine, persistence, audio, and scorecard helpers
  types/        Shared TypeScript game types
```
