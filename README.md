# Ambkeshwar Digital

A responsive, premium editorial portfolio for Ambkeshwar Gupta — focused on digital marketing, brand strategy, creative production and business development.

**Live site:** https://ambkeshwargupta.github.io/Ambkeshwardigital/

## Creative direction

The site's original ink, cream and gold identity has been retained and art-directed into a more cinematic editorial system. The visual approach draws on design principles seen in premium independent portfolios: restrained colour, expressive typography, art-directed image layouts, distinct project storytelling and intentional motion.

The result is original to Ambkeshwar Digital. It does not copy another studio's exact layout, brand identity or assets. It prioritises Ambkeshwar's supplied project images, page captures, creative work, documents and credentials over stock illustration or generic AI imagery.

## Portfolio contents

1. Seven selected brand and creator projects.
2. Six digital product and prototype initiatives, each with a custom homepage-style interface preview and a direct project link.
3. Six capabilities and a four-step working approach.
4. Six professional experiences.
5. Four campus ambassador selections/approvals: Naukri Campus, E-Summit ’27 at MNIT Jaipur, Avantika University and CampusCrew.
6. A separate Careers360 campus ambassador orientation invitation note (not represented as a confirmed selection).
7. About and education.
8. Four skill/toolkit groups.
9. Reels, research reports, campaign documents and page-growth archive.
10. Three original appointment and offer-letter previews.
11. Three testimonials reproduced from the previous portfolio.
12. A clearly labelled independent D2C strategy exercise.
13. Seven Canva practice concepts with a full-screen preview.
14. Six marketing field notes.
15. Résumé download and contact enquiry form.

## Digital product homepage previews

The product and prototype section uses six bespoke, responsive interface studies: OmniMedia creator studio, CogniCloud enterprise workspace, OfferShield due-diligence interface, FasalSathi field assistant, PACKWISE packaging flow and VayuGuard city-air desk. During deployment, Playwright attempts to capture each public homepage and layer the real capture into its card. When a destination blocks automated capture or is unavailable, the hand-built interface study remains as a fallback and is not presented as a screenshot. Each preview and its primary call-to-action links directly to the project homepage; source links are shown where a GitHub repository is available.

## Campus & community selections

The Campus & Community section records four selection/approval announcements received in December 2026. Each announcement includes its original uploaded email screenshot, displayed as a portfolio image preview and available in a click-to-enlarge lightbox. The Careers360 orientation invitation is also shown with its original email screenshot. The E-Summit ’27 MNIT Jaipur confirmation includes the referral code AMBKESHWAR50 and its referral URL. CampusCrew is labelled selected with portal onboarding/activation still requested. A Careers360 orientation-session reminder is explicitly labelled as an invitation, not a separate confirmed ambassador appointment. These distinctions are retained to keep the record accurate.

## Now & Next page

The portfolio includes a dedicated **Now & Next** page and homepage section. It spotlights StudentBuilder as the current build, keeps OfferShield and FasalSathi visible as independent prototypes, summarises current learning and campus work, and loads the four most recently updated public GitHub repositories through GitHub's public API. The repository panel requests public metadata only and falls back to the GitHub profile when the API is unavailable or rate-limited.

## Design details

- Ink-black, warm cream and muted gold palette.
- Cormorant Garamond editorial display typography, Manrope body text and DM Mono labels.
- Custom AG monogram, animated intro mark, contour-line ornament and social-preview artwork.
- Asymmetric project collage, category filtering and project case-study overlays.
- Subtle GSAP reveal motion, responsive navigation, desktop custom cursor and reduced-motion support.
- No Three.js or WebGL dependency.
- Original portfolio assets rather than generated stock graphics.

## Technology

- React 19 + Vite
- GSAP + ScrollTrigger
- Lucide icons
- Optional Express + MongoDB contact API
- GitHub Actions + GitHub Pages deployment

## Run locally

Install Node.js 22 or newer.

```bash
npm install
npm run dev
```

Open the Vite URL shown in the terminal. Do not open `index.html` directly.

Production build:

```bash
npm run build
npm run preview
```

## Optional contact API

The front end uses a mail-draft fallback when `VITE_API_BASE_URL` is not set. To use the Express contact API, install the server dependencies with `npm run server:install`, configure `server/.env` from `server/.env.example`, and set `VITE_API_BASE_URL` in the root `.env` file.

## Deploy

GitHub Actions publishes the static site to GitHub Pages on pushes to `main`. The optional Express API should be deployed separately.

## Browser QA

```bash
npx playwright install chromium
npm run build
npm run test:browser
```

The browser suite checks desktop/tablet/mobile widths, all project imagery, navigation focus handling, case-study modal behaviour, reduced-motion preferences and responsive layout overflow.

## Content notes

- Follower counts are historical snapshots from the supplied portfolio, not live analytics.
- Testimonials are reproduced from the previous portfolio, retaining the attribution shown there.
- Canva designs are independent practice concepts, not commissioned, endorsed or published brand campaigns.
- The D2C growth plan is a self-initiated strategy exercise, not a claimed client result.
- Project descriptions avoid unpublished client data and unsupported performance claims.


The Documents, Research & Reports archive includes six original, generated editorial thumbnails: market research, EvePaper planning, iLearnings calendar, Schola content plan, managed-page portfolio and video editing. The thumbnails are optimized WebP assets, have descriptive alt text, preserve the dark archive palette, and sit beside direct links to the corresponding original Google Drive or document files.

## Credentials and learning record

The Credentials section lists 18 course and skill credentials transcribed from the LinkedIn Licenses & Certifications screenshot supplied on 19 December 2026: eight MongoDB entries (issued December 2026) and ten Google Cloud entries (issued November 2026). Two provider-specific crops of the original screenshot are included as clickable proof images. The listed credential titles are shown as they appear in the uploaded screenshot; no unprovided credential URLs or IDs are invented. The three existing internship appointment-letter previews and résumé download are retained in a separate Professional Documents subsection.

The Toolkit, Experience and Approach layouts have additional responsive spacing rules. The custom gold cursor is now hidden over non-interactive page content, preventing it from obscuring section labels or headings.