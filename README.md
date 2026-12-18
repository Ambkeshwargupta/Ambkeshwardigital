# Ambkeshwar Digital — Portfolio v3

A professional editorial portfolio for **Ambkeshwar Gupta** focused on digital marketing, content strategy and B2B business development.

**Live site:** https://ambkeshwargupta.github.io/Ambkeshwardigital/

## Portfolio content\n\nThe portfolio includes six independently managed brand pages (17,000+ combined followers, organically grown without paid advertising), product and AI prototypes including OfferShield, FasalSathi AI, PACKWISE AI and VayuGuard, plus selected platform work with OmniMedia and CogniCloud. Experience and reported outcomes are aligned to the latest supplied resume.\n\n## Creative direction

This edition moves away from a full-screen 3D/WebGL concept. The visual language is more credible and business-focused: confident typography, generous spacing, a disciplined cobalt-blue palette, real project imagery, editorial case studies and restrained motion. It remains readable and responsive on mobile.

## Stack

- React 19 + Vite
- GSAP + ScrollTrigger for purposeful entrance and scroll reveals
- Lucide icons
- Responsive AVIF/WebP media generated with Sharp
- Optional Express 5 + MongoDB/Mongoose API for projects and contact submissions
- GitHub Actions + GitHub Pages

There is no Three.js runtime, 3D canvas or WebGL requirement in this version.

## Run locally

Install Node.js 22 or newer.

```bash
npm install
npm run dev
```

Open the URL shown by Vite (normally `http://localhost:5173/Ambkeshwardigital/`). Do not open `index.html` directly. Keep the development terminal open while viewing.

Production build: `npm run build` then `npm run preview`.

## Optional API

The GitHub Pages frontend and Node backend are deployed separately. API source is in `server/`.

```bash
npm run server:install
```

Copy `server/.env.example` to `server/.env`, set `MONGO_URI`, and start the API:

```bash
npm run server:dev
npm run server:test
```

The API listens on `http://localhost:3001`. For the frontend to fetch projects and submit enquiries, create a root `.env` file with:

```bash
VITE_API_BASE_URL=http://localhost:3001
```

Restart Vite after changing environment values. If this variable is absent, the portfolio uses bundled project content and the contact form opens a pre-filled email draft.

### API routes

- `GET /api/health` — API and database status
- `GET /api/projects` — published case studies (seed fallback is available)
- `GET /api/projects/:slug` — one case study
- `POST /api/contact` — validated enquiry; requires MongoDB

### Deploy backend to Render

1. Create a MongoDB Atlas cluster and database user.
2. Create a Render Blueprint from this repository using `render.yaml` (or create a Web Service with root directory `server`, build command `npm install`, start command `npm start`).
3. Set `MONGO_URI` in Render. Keep credentials private.
4. Set `FRONTEND_ORIGINS` to `https://ambkeshwargupta.github.io,http://localhost:5173`.
5. Copy the deployed API base URL.
6. In GitHub **Settings → Secrets and variables → Actions → Variables**, add `VITE_API_BASE_URL`.
7. Push to `main` or manually run the Pages workflow.

The API uses Helmet, an explicit CORS allowlist, Zod validation, a JSON body limit, contact rate limiting and a honeypot. Contact submissions are only reported as successful after database persistence; otherwise the frontend falls back to email.

## Browser QA

Install Chromium once with `npx playwright install chromium`. Build and run `npm run test:browser`. The suite checks five viewport sizes, eager image loading, keyboard navigation, the case-study dialog, reduced motion and a throttled mobile connection.

## Content integrity

Client case studies use existing public profile captures and clearly labelled editorial covers where a source capture was not available. Reported follower and campaign figures are sourced from the supplied resume. Do not add further performance claims without a source and reporting period; publish client work only when approved.

- Page content: `src/App.jsx`
- Design system: `src/styles.css`
- Metadata: `index.html`
- Backend: `server/src/`
