# CrafoHab (`choco-radar-ua`) — Worklog

## Project Passport & Guardrails
- **Production URL:** `https://www.crafohab.com.ua` (Vercel auto-deploy from GitHub `main`)
- **Stack:** Next.js 15 App Router, TypeScript, Tailwind CSS, GA4 (`G-75E2P26L20`)
- **Boundaries:** Never modify legacy/production directories (`craftchoco-live`, `crafo-3d-intro`, `craft-choco` / `crafo.com.ua`). Never touch Telegram lead bot notifications unless explicitly requested. Never commit tokens, passwords, or `.git/config` URLs.

---

## Changelog

## 2026-12-05 — Expand Zefir Bouquet Makers Across All Ukrainian Cities (117 → 139)
- **What changed:**
  - `src/data/chocolateData.ts`: Added 22 verified local zefir bouquet makers across 9 Ukrainian cities under `segment: "craft-zefir-pastila"` and `categories: ["kraftovyi-zefir-ta-bukety"]`:
    - Харків (6): `befleur-kharkiv`, `lavrik-zefir-kharkiv`, `onelovezefir-kharkiv`, `the-zefiro-kharkiv`, `tort-np-kharkiv`, `zefirka-kharkiv`
    - Одеса (2): `lizefir-odesa`, `mari-flora-odesa`
    - Львів (2): `art-prezent-lviv`, `zefir-flowers-mariana-lviv`
    - Дніпро (2): `natalie-zefir-dnipro`, `astelia-flowers-dnipro`
    - Полтава (3): `lale-zefir-poltava`, `maryna-saltus-zefir-poltava`, `natalia-kozhevnyk-poltava`
    - Вінниця (1): `zefirni-kvity-tetyana-vinnytsia`
    - Івано-Франківськ (2): `zefirlove-if`, `sweet-bloom-if`
    - Луцьк (3): `sweets-in-bloom-lutsk`, `zefirna-estetyka-lutsk`, `tsezefir-lutsk`
    - Київ (1): `tortello-kyiv`
  - `src/data/blogData.ts`: Updated hardcoded `117` workshop count labels to `139`.
  - `src/lib/siteConfig.ts`: Bumped `SITE_LAST_UPDATED` to `2026-12-05`.
  - `WORKLOG.md`: Created project worklog at repository root.
- **Decisions & pitfalls avoided:**
  - Verified zero `id`/`slug` duplicates against all existing 117 makers (explicitly distinguished `@tort.np` from existing `np-kharkiv`).
  - Excluded marketplaces/aggregators (OLX, Prom, ProFlowers); included only verified local studios with websites or active Instagram ordering channels.
  - Stored `instagramHandle` without leading `@` to match profile link builders (`tuta_bakery` convention).
  - Left Telegram bot (`/api/lead`) untouched per explicit owner instruction.
  - Adding local zefir makers in Kharkiv, Odesa, and Lutsk activates local-first filtering in `computeLandingStats()` on `/misto/[city]/zefirni-bukety`.
- **Verification:**
  - Duplicate & count check (`check_makers.js`): `totalIds: 139`, `totalSlugs: 139`, `dupIds: []`, `dupSlugs: []`.
  - `npm run build`: Exited `0`, 426 static pages generated (139 `/maysternya/[slug]` routes).
- **GitHub & Deploy:**
  - Target branch: `main` (`https://www.crafohab.com.ua`).
