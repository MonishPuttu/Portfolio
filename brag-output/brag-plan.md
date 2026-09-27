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

## Voice-over version (38s)
The final `brag.mp4` is the extended cut with narration. Voice: Kokoro TTS (`af_heart`), generated locally. Each scene's timeline was stretched to fit its line (entrances and transitions keep their original speed; only the hold in the middle of each scene slows down), the soundtrack was re-timed to match, and the music ducks under the voice. Some spellings below are written for the voice, e.g. "Ani-Talk", "R-x Check".

| # | Time | Narration |
|---|------|-----------|
| 1 | 0.0–4.6s | This is Monish Puttu's portfolio, and it's built like a product. |
| 2 | 4.6–10.9s | Every project gets its own tile, with a video demo, and a full case study one click away. |
| 3 | 10.9–18.0s | Skills are backed by evidence, not adjectives, next to open source work, awards, and the full toolchain. |
| 4 | 18.0–27.2s | Behind it, a Node backend tracks each visit and emails a report: where visitors came from, what they read, and which projects they opened. |
| 5 | 27.2–31.9s | React and Vite on the front. Express and Postgres underneath. |
| 6 | 31.9–38.1s | Production systems, shipped end to end. Visit monish puttu dot com. |
