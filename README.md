# Ambkeshwar Digital — Portfolio

An editorial portfolio for digital marketing, social media strategy and content work for local businesses.

## Stack

- React 19 and Vite
- GSAP and ScrollTrigger
- Motion
- Lenis
- Three.js silk shader
- Sharp image optimization
- GitHub Pages via GitHub Actions

## Local development

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
npm run preview
```

The production build converts the original JPEG source images into AVIF and WebP variants at 360px and 640px, generates the 1200×630 PNG share image from `public/og-image.svg`, and then builds the Vite site.

The original JPEG files remain as image fallbacks in `public/media`.

## Browser QA

Install Chromium once:

```bash
npx playwright install chromium
```

Then run:

```bash
npm run test:browser
```

The QA script serves the production build and checks 360, 390, 768, 1280 and 1920px viewports, menu keyboard behavior, case-dialog scrolling, reduced motion, no-WebGL fallback and a throttled 4G-like connection. It writes screenshots and a JSON summary to `artifacts/qa`.

The throttled run is a lab simulation, not a substitute for field Core Web Vitals from Search Console or a real Android device.

## GitHub Pages

The configured base path is `/Ambkeshwardigital/`.

The deployment workflow deploys pushes to `main`. Feature branches run the validation workflow and do not publish to the live site.

## Content integrity

Do not add public performance results without a source, exact metric and reporting period. Keep case results hidden until those details are supplied. Only publish client work, testimonials and campaign material after the client has approved public display.

Project copy and links live in `src/App.jsx`; styling is in `src/styles.css`; shared motion tokens are in `src/motion.js`.
