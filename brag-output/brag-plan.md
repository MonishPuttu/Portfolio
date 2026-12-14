# /brag plan — Portfolio

**What it is:** Monish Puttu's personal site — a dark bento-grid portfolio (React + Vite) backed by a Node/Express + PostgreSQL API for projects, contact and visitor analytics.
**Who it's for:** Recruiters, hiring managers and collaborators.
**What sets it apart:** It's built like a product: API-driven project tiles with video demos, evidence-based skills, and a backend that emails a report for every visit.
**Most impressive claim:** It tells its owner who visited, from where, and what they opened.
**Visual hook:** The real bento grid assembling tile by tile.
**Tone:** polished — dark, confident, lime-on-black.
**Share caption:** "A portfolio built like a product."

## Everything on screen is the real site
- The site was run locally (`vite` dev server) with the `/api/projects` response served from `backend/seed.js`, and each `.tile` was captured at 2× — hero, metrics, now, experience, featured AniTalk video tile, project tiles, skills, open source, awards, toolchain
- The visitor email is the real output of `backend/services/visitReport.js#buildVisitReport` for a sample visit (LinkedIn referral, 2m 14s, 4 pages)
- Colors from `tailwind.config.js` / `src/styles/index.css`: ground `#0a0a0a`, brand `#5B4BE8`, spark `#CBF23E`; fonts Bricolage Grotesque + Inter (from `index.html`)
- Headline "Production systems, shipped end to end." from `src/config/profile.js`

## Storyboard (21s, 1920×1080 @ 30fps)
| # | Time | Scene | On screen |
|---|------|-------|-----------|
| 1 | 0.0–4.0 | **Hook** | Real bento grid assembles; "A portfolio built like a product."; camera pushes into the featured tile |
| 2 | 4.0–8.0 | **Work** | Six real project tiles — "Every project, demo-ready." |
| 3 | 8.0–11.6 | **About** | Skills / open source / awards tiles + scrolling toolchain — "Evidence, not adjectives." |
| 4 | 11.6–15.6 | **Backend** | Mail notification + the real visit-report email — "It emails me when someone visits." |
| 5 | 15.6–18.4 | **Stack** | "React front. Node back. Postgres underneath." + stack chips |
| 6 | 18.4–21.0 | **Outro** | Logo + "Production systems, shipped end to end." + monishputtu.com |

## Recruiter cut (36 s, no narration)
The current `brag.mp4` is aimed at recruiters and hiring managers: the product story above, then an engineering segment and a "Built by" end card. No voice-over.

| Time | Segment |
|------|---------|
| 0–18.4 s | Product cut (scenes above) |
| 18.4–30.0 s | **Under the hood**: architecture (React + Vite → Express API / Visit tracker → JWT admin / Cloudinary / Report builder → Drizzle ORM / PostgreSQL) → **Why it's built this way** (3 decisions) → **Stack** |
| 30.0–32.4 s | Product outro |
| 32.4–end | **Built by Monish Puttu**: Software engineer · full-stack, AI & ML systems · this project shows Product engineering, API design, Web performance, Analytics pipelines · github.com/monishputtu · monishputtu.com |

Engineering decisions shown:
1. **Content as data** — Projects live in Postgres behind an API, so adding one is a data change, not a redeploy.
2. **Analytics I own** — The backend groups page views into sessions and emails a report when each visit ends.
3. **Performance budget** — Thumbnails moved to capped WebP and lazy loading instead of 2.6 MB of eager PNGs.

Stack: React 18, Vite, Tailwind, Framer Motion, Express, Drizzle ORM, PostgreSQL, Cloudinary, JWT
Metrics: none (no measured numbers to show)

Sources for re-rendering are in `brag-output/src/` (composition, `tech.config.js`, `audio.json`); rebuild with the `project-showcase` skill's `recruiter_cut.py`.
