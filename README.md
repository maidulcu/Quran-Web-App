# Al-Quran — Quran Web & Mobile App

[![Next.js](https://img.shields.io/badge/Next.js-14-000000?logo=nextdotjs&logoColor=white)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=black)](https://reactjs.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3-06B6D4?logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Capacitor](https://img.shields.io/badge/Capacitor-8-119EFF?logo=capacitor&logoColor=white)](https://capacitorjs.com/)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

An offline-first, cross-platform Quran reading and listening application built with **Next.js 14 (App Router)**, **React 18**, **Tailwind CSS**, and **Capacitor 8**. Ships as both a standalone web application and a static-export Android app.

**Live Web App:** [quran.learntrueislam.com](https://quran.learntrueislam.com)

---

## Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Scripts Reference](#scripts-reference)
- [Offline-First Architecture](#offline-first-architecture)
- [Android Build (Capacitor)](#android-build-capacitor)
- [Docker Deployment](#docker-deployment)
- [Configuration](#configuration)
- [Data Sources & Attribution](#data-sources--attribution)
- [License](#license)

---

## Features

### Reading & Study
- **All 114 Surahs** with Arabic text and English translations
- **Mushaf Page View** — 604-page Quran reader with Cream, White, Sepia, and Dark themes plus keyboard arrow navigation
- **Juz Index** — Browse all 30 Juzs with verse references
- **Multiple Translations** — Compare Saheeh International, Abdullah Yusuf Ali, Muhammad Asad, Marmaduke Pickthall, and Hilali & Khan side-by-side
- **Word-by-Word Translation** — Batch-loaded inline word-by-word Arabic and English meanings per ayah
- **Script & Typography Controls** — Switch between Uthmanic (`UthmanicHafs1`) and Indo-Pak (`PDMS_Saleem_QuranFont`) scripts and adjust font size
- **Full-Text Search** — Search across Quran translations and jump directly to matching verses

### Audio Recitation
- **High-Quality Recitation** — Verse-by-verse audio recitation (Mishary Rashid Alafasy)
- **Persistent Bottom Player Bar** — Play/pause, seekable progress slider, playback speed (`0.5×` to `2×`), and repeat modes (`Off`, `1×`, `3×`, `5×`, `∞`)
- **Playback Queue** — Auto-advance through surah ayahs and inspect or remove upcoming items
- **Active Ayah Highlighting** — Automatically highlights and scrolls to the currently playing ayah
- **Offline Audio Caching** — Streamed recitations are cached in IndexedDB for repeat offline playback

### Tafsir & Tajweed
- **5 Tafsir Editions** — Tafsir al-Jalalayn, Tafsir al-Muyassar, Tafsir al-Qurtubi (Arabic), plus Tafsir Ibn Kathir and Ma'arif al-Qur'an (English)
- **Color-Coded Tajweed** — Toggleable tajweed rules covering Madd, Ghunnah, Idgham, Qalqalah, Ikhfa, Ham Wasl, Lam Shamsiyya, and Pause / Tafkheem with a collapsible color guide

### Personalization & Progress
- **Bookmarks** — Save favorite Surahs and Ayahs on `/bookmarks`
- **Personal Notes** — Write and manage per-ayah reflections, browsable at `/notes`
- **Reading Progress** — Per-surah progress tracking with a stats dashboard at `/progress` and header progress indicator
- **Last Read & Verse of the Day** — Resume where you left off and view a daily verse on the home screen

### UI, Accessibility & SEO
- **Dark Mode** with system preference detection and anti-FOUC initialization script
- **Responsive Navigation** — Sticky desktop header and mobile bottom navigation bar
- **SEO Ready** — Dynamic per-surah and per-page metadata, Open Graph / Twitter cards, JSON-LD structured data, dynamic XML sitemap (`/sitemap.xml`), and `/robots.txt`

---

## Tech Stack

| Layer | Technology | Purpose |
|-------|------------|---------|
| Framework | [Next.js 14](https://nextjs.org/) | App Router, SSR/SSG (`standalone` web & static `export` mobile) |
| UI | [React 18](https://react.dev/) | Component architecture and context-split audio state |
| Styling | [Tailwind CSS 3](https://tailwindcss.com/) | Utility-first styling, dark mode, custom typography |
| Mobile | [Capacitor 8](https://capacitorjs.com/) | Android native shell (`Preferences`, `Network`, `SplashScreen`, `StatusBar`) |
| Offline Storage | IndexedDB + Capacitor Preferences | Cached API responses, audio blobs, and persistent user preferences |
| Testing | [Vitest](https://vitest.dev/) + Testing Library | Unit and hook tests (`jsdom` environment) |
| APIs | [AlQuran Cloud](https://alquran.cloud/api) & [Quran.com](https://quran.com) | Arabic text, audio, translations, tafsir, tajweed, and word-by-word data |

---

## Project Structure

```text
├── app/
│   ├── components/            # Reusable UI components (AudioPlayerBar, Header, Footer, BottomNav, etc.)
│   ├── context/               # AudioPlayerContext (split state, controls, and progress contexts)
│   ├── hooks/                 # Custom hooks (bookmarks, notes, progress, fonts, tafsir, tajweed, network, etc.)
│   ├── lib/                   # API client, offlineStore (IndexedDB), audioCache, storage, tajweed, surahInfo
│   ├── mushaf/[number]/       # 604-page Mushaf reader
│   ├── surah/[id]/            # Surah reading view with dynamic metadata & JSON-LD
│   ├── surahs/                # All 114 Surahs index
│   ├── juzs/                  # 30 Juz index
│   ├── search/                # Quran search page
│   ├── bookmarks/             # Saved bookmarks view
│   ├── notes/                 # Personal ayah notes view
│   ├── progress/              # Reading progress dashboard
│   ├── privacy/               # Privacy policy page
│   ├── layout.js              # Root layout, anti-FOUC theme script, providers
│   ├── sitemap.js             # Dynamic XML sitemap (static pages, 114 surahs, 604 mushaf pages)
│   └── robots.js              # Crawler directives
├── docs/
│   ├── ANDROID_BUILD.md       # Android build & Google Play submission guide
│   └── FONT_SUBSETTING_GUIDE.md
├── public/
│   ├── fonts/                 # Bundled Uthmanic & Indo-Pak WOFF2 fonts
│   └── data/                  # Generated pre-baked offline JSON (gitignored)
├── scripts/
│   ├── build-offline-data.mjs # Fetches and bakes core Quran JSON into public/data/
│   ├── build-android.sh       # End-to-end offline data + mobile export + Gradle build
│   └── convert-images-to-webp.js
├── tests/
│   ├── hooks/                 # Hook tests (useBookmarks, useLastRead, useNotes, useReadingProgress, useSettings)
│   ├── unit/                  # Utility tests (storage, performance)
│   └── setup.js               # Vitest/jsdom & Capacitor mocks
├── capacitor.config.ts        # Capacitor configuration
├── next.config.js             # Dual-mode Next.js config (standalone vs mobile static export)
├── Dockerfile                 # Multi-stage production container build
└── vitest.config.js           # Vitest configuration
```

---

## Getting Started

### Prerequisites

- **Node.js** `20+` (recommended; matches the Docker image)
- **npm** `9+`

### Installation & Local Development

```bash
# 1. Clone the repository
git clone https://github.com/maidulcu/Quran-Web-App.git
cd Quran-Web-App

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production Web Build

```bash
npm run build
npm start
```

---

## Scripts Reference

| Command | Description |
|---------|-------------|
| `npm run dev` | Start Next.js development server |
| `npm run build` | Build Next.js web app (`output: 'standalone'`) |
| `npm run start` | Start production Next.js server |
| `npm run build:mobile` | Build static export (`out/`) with `NEXT_PUBLIC_BUILD_TARGET=mobile` |
| `npm run build:offline-data` | Pre-bake core Quran surahs, Mushaf pages, and tafsir into `public/data/` |
| `npm run build:android` | Run offline data generation, mobile build, Capacitor sync, and debug APK build |
| `npm run build:android:release` | Build signed Android App Bundle (`.aab`) for Play Store release |
| `npm run lint` | Run ESLint (`next lint`) |
| `npm run test` | Run Vitest in watch mode |
| `npm run test:run` | Run Vitest suite once |
| `npm run test:coverage` | Run Vitest with V8 coverage report |

---

## Offline-First Architecture

API requests in `app/lib/api.js` and `app/lib/offlineStore.js` follow a layered fallback strategy:

1. **In-memory cache** (`Map`) for instant repeat reads within a session
2. **Pre-baked static JSON** in `/data/...` (generated via `npm run build:offline-data`) so core surahs, Mushaf pages, and Jalalayn tafsir work offline from first launch
3. **IndexedDB** (`quran-offline`) for persistent caching of API payloads and downloaded recitation MP3s
4. **Network fetch** from AlQuran Cloud / Quran.com, persisting responses for subsequent offline use

User preferences, bookmarks, notes, and reading progress use `app/lib/storage.js`, which delegates to `@capacitor/preferences` on native platforms and `localStorage` on the web.

---

## Android Build (Capacitor)

The repository supports dual-target builds configured in `next.config.js` and `capacitor.config.ts`.

Prerequisites for Android builds:
- Java JDK 21+
- Android Studio / Android SDK

```bash
# Optional: generate/resume pre-baked offline dataset
npm run build:offline-data -- --resume

# Build static export and sync Capacitor Android project
npm run build:mobile
npx cap sync android

# Or run the full automated debug build script
npm run build:android
```

See [docs/ANDROID_BUILD.md](docs/ANDROID_BUILD.md) for keystore setup, release `.aab` builds, and Google Play submission details.

---

## Docker Deployment

```bash
# Build the production image
docker build -t quran-app .

# Run the container
docker run -d -p 3000:3000 --name quran-app quran-app
```

---

## Configuration

No environment variables are required to run the web app. Key configuration points:

- `next.config.js` — Switches between `standalone` (web) and `export` (mobile) via `NEXT_PUBLIC_BUILD_TARGET=mobile`
- `app/layout.js` & `app/sitemap.js` & `app/robots.js` — Canonical URL (`SITE_URL` / `BASE_URL`), metadata, and SEO directives
- `capacitor.config.ts` — App ID (`com.dynamicweblab.quran`), app name (`Al-Quran`), splash screen, and status bar settings

---

## Data Sources & Attribution

- **[AlQuran Cloud API](https://alquran.cloud/api)** — Quran text, tajweed markup, translations, Arabic tafsirs, and audio recitations
- **[Quran.com API v4](https://quran.com)** — English tafsirs (Ibn Kathir, Ma'arif al-Qur'an) and word-by-word translations

---

## License

This project is licensed under the **MIT License**.
