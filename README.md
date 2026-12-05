
# Khadeeja's Little Universe — 22nd Birthday Experience

A deeply personal, mobile-first interactive digital birthday universe built by **Iraj** for her best friend **Khadeeja (Dejuu)**, celebrating her 22nd birthday on **8 December 2026** and their friendship since **8 October 2024**.

---

## ✨ Features Included

1. **Cinematic Birthday Opening**: Silk ribbon curves, drifting rose petals, champagne shimmer, and portrait arch spotlight — opening straight into her birthday experience.
2. **Universe Hub, Live Friendship Ticker & Progress Tracker**: Nine destinations + real-time friendship day counter since `8 October 2024`, saved in `localStorage`.
3. **Our Beginning (Timeline)**: Interactive 5-era friendship timeline starting `8 October 2024`.
4. **Our Memory Museum (Luxury Scrapbook)**: 7 personal memory Polaroids (with optional in-browser photo upload/swap) + **22 Moments for 22 Years** photo gallery showcasing all 22 real photographs.
5. **The Khadeeja Museum**: Seven curated exhibition wings (`Exhibit A` through `Exhibit G`).
6. **Things Only We Understand**: Six interactive classified detective dossiers with stamps and Roman Urdu + English field notes.
7. **Our Future & Interactive Dream House**: Six future dreams + architectural night-sky villa with 5 clickable rooms.
8. **A Letter From My Heart**: Wax-sealed ivory stationery unfolding into a heartfelt long-form letter in natural Roman Urdu and English.
9. **Open When... Pocket Notes & 100 Little Reasons**: Comfort notes for hard/quiet days + 100 personalized reasons with category filters, shuffle picker, and unseal tracker.
10. **The Wish Jar**: Animated glass jar with 12 glowing star duas to Allah.
11. **Official Birthday Certificate**: Ornamental certificate with instant **client-side PDF download** (`Khadeeja-Dejuu-Official-Certificate.pdf`).
12. **Promises Seal, Surprise Gift Box & Emotional Finale**: Interactive friendship promises, animated gift reveal, and night-sky finale with stars gathering into a heart constellation.
13. **Ambient Sound Toggle (Defaults OFF)**: Soft generative Web Audio music-box melody (or optional custom local MP3).

---

## 🚀 Running Locally

```bash
npm install
npm run dev
```

Open the local URL shown in your terminal (typically `http://localhost:5173`).

To create a production build:

```bash
npm run build
npm run preview
```

---

## 🖼️ Customizing Photos, Text & Audio

### 1. Edit Content Easily
Everything — names, dates, memories, museum exhibits, inside jokes, dream house rooms, letter paragraphs, pocket notes, promises, 100 reasons, and wishes — lives in:

- `src/data/content.js`

### 2. Where to Place or Replace Photographs
All 22 provided photographs are stored in:

- `public/images/photo-01.jpg` through `public/images/photo-22.jpg`

To replace or add photos:
1. Put your image file inside `public/images/` (e.g., `public/images/scooty-ride.jpg`).
2. Open `src/data/content.js` and update the `photo` path on that memory or timeline item.
3. You can also attach photos directly on mobile or desktop on any Memory Polaroid card (saved in `localStorage`).

### 3. Optional Custom Background Audio
Sound starts **OFF** by default. To use a custom local MP3 track, place it at:
- `public/audio/birthday-melody.mp3`

---

## 🌐 Deploying to Vercel

1. Push this folder to GitHub or import directly via Vercel CLI.
2. Framework preset: **Vite**, Build command: `npm run build`, Output directory: `dist`.
3. `vercel.json` is included for clean SPA routing and the custom 404 page.
