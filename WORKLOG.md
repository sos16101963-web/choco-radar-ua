# CrafoHab (`choco-radar-ua`) — Worklog

## Project Passport & Guardrails
- **Production URL:** `https://www.crafohab.com.ua` (Vercel auto-deploy from GitHub `main`)
- **Stack:** Next.js 15 App Router, TypeScript, Tailwind CSS, GA4 (`G-75E2P26L20`)
- **Boundaries:** Never modify legacy/production directories (`craftchoco-live`, `crafo-3d-intro`, `craft-choco` / `crafo.com.ua`). Never touch Telegram lead bot notifications unless explicitly requested. Never commit tokens, passwords, or `.git/config` URLs.

---

## Changelog

## 2026-12-07 — Expand Bento-Cake & Pastry Studios Across All Cities (139 → 159) & Upgrade Bento CTR
- **What changed:**
  - `src/data/chocolateData.ts`:
    - Added 20 verified local bento-cake & pastry studios across 10 cities (`Харків`: `tortonytusa-kharkiv`; `Дніпро`: `vanilla-fairy-dnipro`, `cafe-1920-dnipro`; `Одеса`: `vashtortgotov-odesa`, `cakedim-odesa`; `Полтава`: `tartalenka-poltava`, `guda-cake-poltava`, `minicake-plt-poltava`; `Львів`: `bilka-lviv`, `cheese-bakery-lviv`, `nebo-bakery-lviv`; `Вінниця`: `tortonytusa-vinnytsia`, `solodka-mriya-vinnytsia`; `Івано-Франківськ`: `delikates-if`, `cake-if-studio`; `Запоріжжя`: `konditoria-zp`, `tortiki-zp`; `Черкаси`: `neprostotort-cherkasy`; `Луцьк`: `dolce-lutsk`, `pur-pur-lutsk`).
    - Added `avtorski-torty-ta-deserty` to `shoco-lviv`.
    - Cleaned composite `regionCity` strings on `bellissimo-khm`, `desserty-mo-khm` (`Хмельницький`), `mon-cheri-vinnytsia` (`Вінниця`), and `larisa-bilovol-sumy` (`Суми`).
  - `src/data/programmaticSeo.ts`: Upgraded `bento-torty` SEO titles and meta descriptions across all 11 cities (weight `450–600 г`, price from `480 грн`, same-day inscription/order hooks for higher GSC CTR).
  - `src/data/sectionVariants.ts`: Added `tortonytusa-kharkiv` to `cakes-bento` `preferredMakerIds` and `customDirectUrls`.
  - `src/data/blogData.ts`: Updated hardcoded `139` workshop count labels to `159`.
  - `WORKLOG.md`: Added this entry.
- **Decisions & pitfalls avoided:**
  - Targeted high-impression, low-CTR `/misto/[city]/bento-torty` pages identified in GSC (320+ weekly impressions across Kharkiv, Dnipro, IF, Vinnytsia, Odesa, Zaporizhzhia, Cherkasy).
  - Used single-city `regionCity` labels and bare `instagramHandle` values without `@` to prevent regional bleed.
  - Kept titles free of `| CrafoHab` suffix (`layout.tsx` template handles branding) and left Telegram bot untouched.
- **Verification:**
  - `check_makers_159.js`: `totalIds: 159`, `totalSlugs: 159`, `dupIds: []`, `dupSlugs: []`.
  - `npm run build`: Exited `0`, 458 static pages generated (159 `/maysternya/[slug]` routes).
- **GitHub & Deploy:**
  - Target branch: `main` (`https://www.crafohab.com.ua`).

## 2026-12-07 — Fix City-Preserving Navigation & Per-City Zefir/Bouquet Filtering
- **What changed:**
  - `src/data/chocolateData.ts`: Separated composite `regionCity` labels for Sumy (`Суми`), Poltava (`Полтава`), and Vinnytsia (`Вінниця`) zefir makers to stop cross-city bleeding.
  - `src/data/blogData.ts`: Normalized `regionFilterId` for `odesa` (`Одеса`) and `lutsk-volyn` (`Луцьк`).
  - `src/data/programmaticSeo.ts`: Added `lutsk-volyn` to `PROGRAMMATIC_CITIES`, generating 12 bilingual geo-variant pages including `/misto/lutsk-volyn/zefirni-bukety`.
  - `src/app/misto/[citySlug]/page.tsx` & `src/app/ru/misto/[citySlug]/page.tsx`: Added `relatedLinks` pointing directly to all 6 local category pages (`zefirni-bukety`, `shokoladni-kvity`, `bento-torty`, etc.) and matched `cityMakers` by `city.regionFilterId`.
  - `src/components/ChocoRadarApp.tsx`: Added `getSectionHref` and city-aware `getVariantUrl` across top nav, hero section cards, Top-3 shortcuts, section tabs, and footer links; added `?city=` query param sync and `initialCity` prop sync; displayed live per-city maker counts on Home/CityHub section badges.
  - `src/components/ChocoModalsAndDrawers.tsx`: Updated City Selector modal to display per-rubric counts (`cityCountsForModal` / `activeRubricTotal`) and sort cities with available makers first.
  - `src/components/MakersDirectoryFilter.tsx`: Added `Полтава`, `Вінниця`, `Луцьк`, `Черкаси` to `FEATURED_CITIES` and parsed standalone city names into the `/maysternya` city filter dropdown.
  - `src/app/robots.ts`: Added `/*?city=` to `disallow` rules.
  - `src/lib/siteConfig.ts`: Bumped `SITE_LAST_UPDATED` to `2026-12-07`.
- **Decisions & pitfalls avoided:**
  - Prevented city reset when navigating from a selected city (on `/` or `/misto/poltava`) into `Зефір та букети`, `Торти`, or `Шоколад` by routing top-11 cities straight to `/misto/[citySlug]/[variantSlug]` and passing `?city=` for smaller cities.
  - Eliminated cross-region bleed between Poltava, Sumy, and Zaporizhzhia zefir makers.
  - Left Telegram bot (`/api/lead`) untouched.
- **Verification:**
  - `npm run build`: Exited `0`, 438 static pages generated cleanly (+12 for `lutsk-volyn` geo-variants).
- **GitHub & Deploy:**
  - Target branch: `main` (`https://www.crafohab.com.ua`).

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
