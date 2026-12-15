---
title: Dark Souls Boss Ranker
summary: A community ranking site for all 280 FromSoftware bosses, from Demon's Souls to Elden Ring Nightreign, with tier lists, ratings and head-to-head matchups.
years: 2024 – present
role: Solo project
status: live
url: https://darksoulsbossranker.com
repo: https://github.com/jtschet1/DarkSoulsBossRanker
highlights:
  - "280 bosses across nine games, ranked three different ways"
  - "Painted portraits for 178 bosses, and five themes drawn from places in the games"
  - "FastAPI and SvelteKit served by one Cloudflare Worker, with D1 for data"
tags: [Python, FastAPI, Cloudflare Workers, D1 / SQLite, SvelteKit, OpenAI image API, GitHub Actions]
cover: ../../assets/projects/dark-souls-boss-ranker.jpg
coverAlt: The Boss Ranker tier list in its Yahar'gul theme, with a blood moon over a gothic city behind the page, empty S+ to E tiers on the left and painted portraits of unranked bosses on the right.
featured: true
order: 1
---

## What it does

Boss Ranker lets players rank every FromSoftware boss, across nine games and 280 bosses, three different ways:

- **Tier list:** drag bosses into tiers from S+ to F-, or tap a boss and then a tier on mobile.
- **Ratings:** score each boss from 0 to 10 in half steps.
- **Matchups:** pick the better of two bosses, head to head, with the arrow keys for quick voting.

The **Results** pages put your own rankings next to the community's, with charts by game and by boss trait (DLC, gank fights, humanoids, dragons, optional bosses, reskins, multi-phase fights).

The site wears the games' own scenery. Instead of light and dark mode there are five **location themes**, each with its palette taken from a painting of a place in the games: the Ringed City, Yahar'gul and Nokron for dark, Anor Londo and Fountainhead Palace for light. The painting sits behind the whole page under a veil tuned per theme, so text stays readable, and a header menu shows a thumbnail of each.

## How it's built

The whole thing runs on Cloudflare's edge, served by a **single Worker**:

- **API:** FastAPI running on Cloudflare **Python Workers**. Requests to `/api/*` go to FastAPI, and everything else is served straight from the static frontend build.
- **Frontend:** a SvelteKit client-side app, built to static files.
- **Database:** Cloudflare **D1** (SQLite), with numbered schema migrations. The boss list lives in a CSV file that's the source of truth. Seeding is an upsert, so editing a boss never breaks the votes that point at it.
- **Accounts:** username and password only, with no email or personal data. Passwords are hashed with PBKDF2-SHA256 (100,000 iterations, random salt) through the Workers runtime's WebCrypto. Sign-in attempts are rate-limited per IP and username with a Workers rate-limiting binding.
- **Deploys:** every push to `master` runs a GitHub Actions workflow that type-checks the frontend, applies any new D1 migrations to production and deploys the Worker.

## Details I'm happy with

- **Painted boss art.** A script repaints each boss from a reference image with OpenAI's image API, in one consistent painted style, and saves a 256×256 WebP. All 178 bosses from Demon's Souls, Dark Souls I–III, Bloodborne and Sekiro are done, and it skips anything already drawn, so Elden Ring can follow. Its image packages sit in a dev-only group, because anything in the main dependencies gets bundled into the Python Worker, and Pillow can't be.
- **Realistic demo data.** For testing the Results pages locally, a script creates 80 demo users whose votes follow popular community sentiment, with per-user taste and noise added. The charts look real before anyone has voted.
- **Working within the free tier.** A PBKDF2 password check takes about 25 ms of CPU, while the free Workers plan allows 10 ms per request. It's held up in practice, and the fallback (the $5 paid plan) is written down rather than discovered in an outage.
