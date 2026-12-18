# Ambkeshwar Digital — Portfolio

The live portfolio for **Ambkeshwar Gupta**: an editorial, responsive digital-marketing portfolio with an interactive Three.js silk hero, selected client work, services, process, experience, About and Contact sections.

**Live website:** https://ambkeshwargupta.github.io/Ambkeshwardigital/

## Technology

- React 19 + Vite
- Three.js custom GLSL silk surface with pointer interaction and WebGL fallback
- GSAP + ScrollTrigger, Motion and Lenis for motion and scroll choreography
- Responsive media pipeline with Sharp (AVIF/WebP)
- Optional Node.js + Express 5 API
- MongoDB Atlas + Mongoose for project and contact-message persistence
- GitHub Pages deployment with GitHub Actions

## Open the live website

You do **not** need to run `localhost` to view the deployed portfolio. Open the Live website link above. GitHub Actions publishes the static frontend whenever a commit reaches `main`.

## Run the frontend locally (Windows, macOS or Linux)

Install Node.js 22 or newer, then in the repository folder:

```bash
npm install
npm run dev
```

Open the Vite URL shown in the terminal (normally `http://localhost:5173/Ambkeshwardigital/`). Keep the terminal open while previewing. Do not open `index.html` directly and do not use `localhost:3001` for the frontend.

Production build:

```bash
npm run build
npm run preview
```

## Optional backend API

The static GitHub Pages site cannot run a Node server itself. The Express API is provided in `server/` and is deployed separately (Render is configured through `render.yaml`).

### Local API setup

```bash
npm run server:install
```

Copy `server/.env.example` to `server/.env`, then set `MONGO_URI` to a MongoDB connection string. Start the API in a second terminal:

```bash
npm run server:dev
```

The API listens on `http://localhost:3001`. Run its tests with:

```bash
npm run server:test
```

For the frontend to use the local API, create a root `.env` file containing:

```bash
VITE_API_BASE_URL=http://localhost:3001
```

Restart the Vite dev server after changing environment variables. Without this setting the portfolio remains fully viewable with its bundled project data, and the contact form opens a pre-filled email draft as a fallback.

### API endpoints

- `GET /api/health` — service and database status
- `GET /api/projects` — published portfolio projects (seed data is used if MongoDB is not connected)
- `GET /api/projects/:slug` — one project
- `POST /api/contact` — validated contact enquiry; requires a connected MongoDB database

Contact messages are not silently discarded: the API returns a service error when MongoDB is unavailable, and the frontend then opens a pre-filled email draft.

### Deploy the API to Render + MongoDB Atlas

1. Create a MongoDB Atlas cluster and database user. Add the Render outbound access policy required by your Atlas network settings.
2. In Render, create a new Blueprint from this repository and select `render.yaml` (or create a Node Web Service with root directory `server`, build command `npm install`, and start command `npm start`).
3. In the Render service environment, set `MONGO_URI` to the Atlas connection string. Keep it private; never commit credentials.
4. Set `FRONTEND_ORIGINS` to `https://ambkeshwargupta.github.io,http://localhost:5173` (comma-separated exact origins; no trailing path).
5. After the API is live, copy its base URL (for example, `https://your-api.onrender.com`).
6. In GitHub repository **Settings → Secrets and variables → Actions → Variables**, create `VITE_API_BASE_URL` with that API base URL.
7. Push a commit to `main` or manually run **Deploy portfolio to GitHub Pages**. The workflow injects that variable into the Vite build so the project gallery and contact form can use the API.

If `VITE_API_BASE_URL` is not configured, the website remains usable with the static project data and email fallback.

## Security and data handling

- Helmet security headers, exact-origin CORS allowlist and a JSON body size limit
- Zod validation and bounded field lengths for contact submissions
- Rate limiting on the contact endpoint and a honeypot anti-spam field
- MongoDB credentials supplied only through environment variables
- No public login or admin dashboard is exposed
- Contact records are persisted only when MongoDB is connected

## Content integrity

The selected work section is based on the current public case studies already in this repository. Do not publish performance results without a source, exact metric and reporting period. Only publish client work, testimonials and campaign material after the client has approved public display.

Project copy and links are in `src/App.jsx`; the Three.js scene is in `src/SilkScene.jsx`; styling is in `src/styles.css`; backend API code is in `server/src/`.
