# Ambkeshwar Digital

A responsive, editorial portfolio for Ambkeshwar Gupta — focused on digital marketing, brand growth, creative production and business development.

**Live site:** https://ambkeshwargupta.github.io/Ambkeshwardigital/

## Design direction

Warm paper, deep ink and muted brass. The portfolio prioritises original project captures, clear project storytelling, generous spacing and quiet motion. Its design takes cues from high-end editorial and photography-led portfolios without copying another studio's identity or exact layouts.

The site deliberately avoids a 3D/WebGL hero, animated gradients, stock 3D objects and generic AI-styled illustration. It uses original portfolio material supplied with the previous website.

## Portfolio contents

1. Seven selected pages/projects: six managed business pages and HER VOICE Media.
2. Product and prototype work: OmniMedia, CogniCloud, OfferShield, FasalSathi, PACKWISE and VayuGuard.
3. Capabilities and working approach.
4. Six professional experiences.
5. A short About section and a separate marketing/creative/research/toolkit section.
6. Archive: two edited brand reels, a HER VOICE carousel, campaign documents, a 30-page research report and managed-pages portfolio.
7. Three original appointment/offer-letter previews with a document lightbox.
8. Selected testimonials from the previous portfolio.
9. A clearly labelled independent D2C strategy exercise.
10. Seven Canva practice concepts with a full-screen image preview and a clear non-commissioned-work disclaimer.
11. Marketing field notes, final CTA and contact enquiry form.
12. Downloadable résumé.

## Technology

- React 19 + Vite
- GSAP + ScrollTrigger for restrained reveal motion
- Lucide icons
- Optional Express + MongoDB contact API
- GitHub Actions + GitHub Pages deployment

There is no Three.js runtime or WebGL canvas.

## Run locally

Install Node.js 22 or newer.

```bash
npm install
npm run dev
```

Open the Vite URL shown in the terminal. Do not open `index.html` directly. Keep the development terminal running while previewing the site.

Production build:

```bash
npm run build
npm run preview
```

## Optional contact API

The front end uses a mail-draft fallback when `VITE_API_BASE_URL` is not set. To use the Express contact API:

```bash
npm run server:install
```

Copy `server/.env.example` to `server/.env`, set `MONGO_URI`, then run:

```bash
npm run server:dev
npm run server:test
```

Create a root `.env` file with the deployed API base URL:

```bash
VITE_API_BASE_URL=https://your-api.example.com
```

Restart Vite after changing environment values.

## Deploy

The static site is deployed by GitHub Actions to GitHub Pages on pushes to `main`. The optional Express API should be deployed separately (for example, Render) with MongoDB Atlas. See `render.yaml` and `server/.env.example`.

## Browser QA

Install Chromium once with:

```bash
npx playwright install chromium
npm run build
npm run test:browser
```

The browser suite checks desktop/tablet/mobile widths, navigation focus handling, image loading, the case-study modal, reduced-motion preferences and layout overflow.

## Content and attribution

- Follower counts are historical snapshots from the original portfolio, not live analytics.
- Testimonials are reproduced from the previous portfolio and retain the attribution shown there.
- Canva designs are practice concepts, not commissioned, endorsed or published brand campaigns.
- The D2C growth plan is a self-initiated strategy exercise, not a claimed client result.
- Project descriptions avoid unpublished client data and unsupported performance claims.

## Main files

- `src/App.jsx` — portfolio sections and content
- `src/styles.css` — editorial design system and responsive rules
- `index.html` — SEO and social metadata
- `public/media/` — original portfolio images, captures, documents and creative work
- `server/src/` — optional contact API
