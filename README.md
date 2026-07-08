# Shyam ❤ Radha — Ring Ceremony Invitation

A premium, cinematic, single-page Indian Ring Ceremony invitation website built with **React + Vite + Tailwind CSS v4 + Framer Motion**.

## 🚀 Getting Started (VS Code)

1. Unzip the project and open the folder in VS Code.
2. Open a terminal in VS Code (`` Ctrl+` ``) and run:

```bash
npm install
npm run dev
```

3. Open the URL shown in the terminal (usually `http://localhost:5173`).

To build a production version:

```bash
npm run build
npm run preview
```

## ✏️ Customize Content

Almost all text (names, date, venue, family names, gallery images, dress code, timeline) lives in one file:

```
src/constants/data.js
```

Edit that file to personalize the invitation — no need to touch component code.

## 🎵 Background Music

Add your own royalty-free `.mp3` file at:

```
public/audio/bg-music.mp3
```

The floating music button (bottom-right) will play/pause it. Browsers block autoplay with sound until the user interacts with the page (this is standard browser behavior, not a bug) — the button always works on tap.

## 🖼️ Gallery Images

The gallery currently uses placeholder Unsplash images. Replace the URLs in `src/constants/data.js` (`GALLERY_IMAGES`) with your own photos, or drop images into `src/assets/` and import them.

## 🧩 Project Structure

```
src/
  components/     → All UI sections (Envelope, Hero, ScratchCard, Countdown, etc.)
  constants/       → data.js — all editable content
  hooks/           → useLenis.js — smooth scroll setup
  index.css        → Tailwind v4 theme tokens + custom animations
  App.jsx          → Assembles the full page flow
  main.jsx         → React entry point
```

## 🛠️ Tech Stack

- React 18 + Vite 6
- Tailwind CSS v4 (via `@tailwindcss/vite`)
- Framer Motion (scroll reveals, transitions)
- Lenis (smooth scrolling)
- React Icons
- React Countdown
- Canvas API (scratch card)
- canvas-confetti (confetti + fireworks)

## 📱 Notes

- Fully responsive (mobile / tablet / desktop).
- The Blessings guestbook stores messages in the browser's `localStorage` (per-device, no backend).
- No navigation bar — the page is a scroll-driven storytelling flow (as designed).

Enjoy, and congratulations to Shyam & Radha! 💍
