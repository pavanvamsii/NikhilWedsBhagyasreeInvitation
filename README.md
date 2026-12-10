# Nikhileshwar & Bhagyasri – Wedding Invitation Website

A static, mobile-first Telugu wedding invitation (plain HTML + CSS + JavaScript, built and served with Vite).
No backend, database or environment variables are needed.

## Requirements
- Node.js 20 LTS (18 or newer also works) – https://nodejs.org

## Run locally
```bash
npm install
npm run dev        # opens http://localhost:5173
```

## Production build
```bash
npm run build      # output goes to dist/
npm run preview    # test the built site locally
```

## Deploy to Netlify
- Build command: `npm run build`
- Publish directory: `dist`
(`netlify.toml` already contains these settings.) This is a single-page site, so no redirects are needed.

## Project structure
```
index.html                 page markup
src/styles/main.css        all styles
src/scripts/main.js        intro doors, petals, countdown, music, etc.
public/favicon.svg
public/assets/images/      all artwork and the Instagram QR code
public/assets/audio/       wedding.mp3 (background music)
```

## Notes
- Google Fonts (Cormorant Garamond, Great Vibes, Noto Serif Telugu) load from the internet; offline, fallback fonts are used.
- Wedding date for the countdown: 13 Dec 2026, 8:22 PM IST (set in `src/scripts/main.js`).
