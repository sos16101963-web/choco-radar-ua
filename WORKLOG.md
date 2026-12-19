# CrafoHab (`choco-radar-ua`) — Worklog

## Project Passport & Guardrails
- **Production URL:** `https://www.crafohab.com.ua` (Vercel auto-deploy from GitHub `main`)
- **Stack:** Next.js 15 App Router, TypeScript, Tailwind CSS, GA4 (`G-75E2P26L20`)
- **Boundaries:** Never modify legacy/production directories (`craftchoco-live`, `crafo-3d-intro`, `craft-choco` / `crafo.com.ua`). Never touch Telegram lead bot notifications unless explicitly requested. Never commit tokens, passwords, or `.git/config` URLs.

---

## Changelog

## 2026-12-19 — Connect /api/lead & /api/analytics to Directus Backend
- **What changed:**
  - `src/lib/directus.ts`: Added Directus REST client (`directusRequest`, `getAppSettings` with safe `BETA_FREE` fallback) using `DIRECTUS_URL` and `DIRECTUS_STATIC_TOKEN`.
  - `src/app/api/analytics/route.ts`: Switched `POST` to persist events into Directus `/items/analytics_events` (accepts `event_type`, `eventType`, and legacy `type` from `src/utils/analytics.ts`).
  - `src/app/api/lead/route.ts`: Switched `POST` to persist leads into Directus `/items/leads` using `app_settings` (`monetization_stage`, `b2c_lead_price`, `b2b_lead_price`, `max_unlocks_per_tender`), keeping honeypot `hp` protection, camelCase/snake_case field compatibility, and `GET` health check (`directusConfigured`).
- **Verification:**
  - `tsc --noEmit`: Exited `0`.
- **GitHub & Deploy:**
  - Local only (awaiting push command). Remember to set `DIRECTUS_URL` and `DIRECTUS_STATIC_TOKEN` in Vercel Environment Variables.

## 2026-12-18 — Restrict GA4 to Production Domain & Add ?no_ga=1 Opt-Out
- **What changed:**
  - `src/components/GoogleAnalytics.tsx`: Added `isAllowedAnalyticsHost()` guard (loads GA4 `G-75E2P26L20` only when `NODE_ENV === 'production'` on `www.crafohab.com.ua` / `crafohab.com.ua`, excluding `localhost:3200` and `*.vercel.app`) and persistent `localStorage` opt-out (`crafohab_no_ga`) toggled via `?no_ga=1` / `?no_ga=0` for owner/team visits on production (even with dynamic IPs).
  - `src/app/robots.ts`: Added `'/*?no_ga='` to `disallow`.
- **Reason / Decision:**
  - GA4 intraday audit on 2026-12-18 showed live `Organic Search` at 13.6–25% bounce rate and `AI Assistant` (`chatgpt.com`) driving 39% of 7-day traffic (78/200 sessions, 47 key events), while `Direct` (80% bounce, 2s) and `choco-radar-ua.vercel.app / referral` (90.9% bounce over 7 days) were inflated by local/preview testing.
- **Verification:**
  - `tsc --noEmit`: Exited `0` (`/api/lead` untouched).
- **GitHub & Deploy:**
  - Target branch: `main` (`https://www.crafohab.com.ua`).

## 2026-12-18 — Fix 7 Broken Maker Links, p-14 Product Relation & Section Variant 404s
- **What changed:**
  - `src/data/chocolateData.ts`:
    - Fixed broken product relation `p-14` (`makerId: 'sweets-net-ua'` → `'sweets-kharkiv'`) and added `"priceMin": 590` on `sweets-kharkiv` (preserving partner's updated `/images/catalog/artisan-bonbons-box.jpg` image).
    - Replaced 404 category/website URLs on `bakerstreet-kyiv` (`https://bakerstreet.ua/` + verified `/catalog/bento-torti`, `/catalog/dityachi-torti`) and `chebakery-kharkiv` (`https://chebakery.com.ua/` + verified `/minicake`).
    - Replaced dead `choiceqr.com/prod-eat-cafe-purpur` on `pur-pur-lutsk` with verified `https://cafe-purpur.choiceqr.com/` + `instagramHandle: "@cafe.purpur"` / `instagramUrl: "https://www.instagram.com/cafe.purpur/"`.
    - Replaced dead DNS/timeout/HTTP links on `tortiki-zp` (verified Google Maps bakery link + second phone `+38 (098) 030-10-73`), `golden-fruit-zakarpattia` (verified `https://www.facebook.com/LtdGoldenFruit`), and `superpechenushka-zp` (verified HTTPS `https://www.instagram.com/spechenushka_centerzp/`).
    - Left `manzhosova-patisserie` (`https://manzhosova.com`) untouched (Cloudflare WAF 403 for automated bots only).
  - `src/data/sectionVariants.ts`: Replaced matching 404 `customDirectUrls` (`chebakery.com.ua/cake-gallery`, `bakerstreet.ua/catalog/torty`, `bakerstreet.ua/catalog/deserty`) with verified HTTP `200` destinations.
- **Verification:**
  - All replacement URLs (`bakerstreet.ua/`, `chebakery.com.ua/`, `chebakery.com.ua/minicake`, `cafe-purpur.choiceqr.com/`, `instagram.com/cafe.purpur/`, `instagram.com/spechenushka_centerzp/`, `facebook.com/LtdGoldenFruit`, Google Maps for `tortiki-zp`) verified HTTP `200`.
  - Grep across `src/` confirmed `0` remaining occurrences of old broken URLs or `makerId: 'sweets-net-ua'`.
  - `npx.cmd next typegen`, `npx.cmd tsc --noEmit`: Exited `0`.
  - `npm.cmd run build`: Exited `0`, 669/669 static pages generated (`/api/lead` untouched).
- **GitHub & Deploy:**
  - Target branch: `main` (`https://www.crafohab.com.ua`).

## 2026-12-17 — Full UI Redesign, P0–P3 UX/i18n Audit, Technical SEO/GEO & Content Sprints 1–3
- **What changed:**
  - **UI Redesign & P0–P3 (`1b8ded4`):**
    - Applied the *Champagne, Deep Belgian Cocoa & Warm Gold* editorial design system across the homepage and all 37 route templates (`tailwind.config.mjs`, `src/app/globals.css`, Playfair Display italic + Inter, crisp 1px borders, removed legacy peach gradients/glows).
    - Compressed homepage first screen (desktop & mobile horizontal `84×84` cards), added 7 circular Occasion Stories, interactive 4-tab product showcase, balanced Editorial Choice trio, and honest CTA split (`Профіль та ціни →` / `На сайт ↗`).
    - **P0 (Chrome & UK/RU Parity):** Created unified `SubpageHeader.tsx`, `SubpageHeaderTools.tsx` (lazy Search + Favorites badge), and `SubpageFooter.tsx` across all standalone pages; added missing `/ru/for-makers`, `/ru/privacy`, and localized all 19 `/ru/katalog/[slug]` routes (`src/data/katalogRu.ts`); fixed hardcoded UK links dropping `/ru`.
    - **P1 (UX & Bounce Rate):** Compressed category first screen so maker cards start above the fold (`y = 328 px`), added pagination (`9` + load more on sections, `24` + load more on `/maysternya`), 0-results Nova Poshta fallback, sticky mobile CTA bar on maker profiles, and launched `/tovary` + `/ru/tovary` (`ProductsCatalogClient.tsx`) sorted by price/100g.
    - **P2 (Data & Media):** Added 6 bespoke catalog photos in `public/images/catalog/`, removed all `crafo-collage` references, deduplicated 146 maker & product photos (`9/9` unique in top-9 per section), fixed phone truncation (`"(Viber"`), and added honest `Прайс на сайті / Прайс на сайте` pill for makers without `priceMin`.
    - **P3 (Analytics & Bundle):** Verified lazy loading of `ChocoModalsAndDrawers` / `CommandPaletteModal` (`159 kB` First Load JS) and enabled the missing `generate_lead` Key Event in GA4 (`G-75E2P26L20`) alongside the 5 active `maker_*_click` events.
  - **Technical SEO, i18n & AI Search (`6e86bd0`):**
    - Split root layout into Next.js route groups `src/app/(uk)/` and `src/app/(ru)/` sharing `RootDocument.tsx` so all 319 `/ru/*` pages emit `<html lang="ru">`, Russian skip-link, and `inLanguage: 'ru-UA'` while keeping full SSG; added `src/app/(uk)/not-found.tsx`.
    - Replaced monolithic `src/app/sitemap.ts` with a 2026-standard Sitemap Index (`/sitemap.xml` → 5 content-type child sitemaps under `/sitemaps/{pages,catalog,geo,makers,blog}.xml`, `src/lib/sitemapData.ts`) with reciprocal `xhtml:link hreflang` pairs and without ignored `<priority>` / `<changefreq>`.
    - Fixed reciprocal `hreflang` on `/for-makers` & `/privacy`, removed double `| CrafoHab` `<title>` on `/tovary`, injected `DEFAULT_OG_IMAGE` across all 22 routes missing `og:image`, and removed obsolete `<meta name="keywords">`.
    - Upgraded `src/utils/seoSchema.ts`: removed maker domain `crafo.com.ua` from aggregator `Organization.sameAs`, switched logo to `/icon`, added `knowsAbout`, fixed `/ru/` links in `ItemList`, replaced synthetic `highPrice` with honest `Offer`, omitted fallback `AggregateRating` when `reviewsCount` is absent, cleaned `telephone` strings, added `Product` + `UnitPriceSpecification` (price/100g) schema to `/tovary` & `/ru/tovary`, and added `BreadcrumbList` to `/ru/for-makers`.
    - Updated `/llms.txt`, created `/llms-full.txt` (full Markdown tables for all 164 makers & 21 products), and updated `robots.ts` (disallowed `?fav=`, `?sort=`, `/ru/for-makers?*`; explicitly listed AI crawlers).
  - **Content SEO Sprints 1–3 (this push):**
    - **Sprint 1 (E-E-A-T & Hygiene):** Created `/pro-nas` & `/ru/pro-nas` (`AboutPageView.tsx` with 4 verification criteria & live stats) and `EditorialTeamBox.tsx` («Команда редакції / редакции CrafoHab»); removed all raw `crafo.com.ua` self-promo mentions from `blogData.ts` (16 → 0) & `cityCategorySeo.ts` (4 → 0); fixed 4 missing `hrefRu` in `blogData.ts`; added `noindex, follow` and excluded 8 empty 0-local-maker geo pages (`shokoladni-kvity` in Dnipro/Lviv/Poltava/Vinnytsia) from `sitemaps/geo.xml`; shortened `MakerProfileView.tsx` `title`/`description` to `≤ 60/155` chars; extended `BlogArticle` with `tldr`, `table`, `checklist`, `updatedAt`, and honest `estimateReadTimeMinutes`.
    - **Sprint 2 (Blog Depth):** Rewrote and expanded all **9/9** blog articles (UK + RU, ~520–1,014 words per language) with Answer-First TL;DR, comparison tables, checklists, 5 FAQs each, verified database stats, and `updatedAt: '2026-12-17'`.
    - **Sprint 3 (Seasonal & Niche Landings):** Added 5 bilingual pages (10 new SSG routes): `/podarunky/na-14-liutoho`, `/podarunky/na-den-materi`, `/podarunky/na-velykden`, `/katalog/makarons`, `/katalog/chizkeiky` (with RU translations in `src/data/katalogRu.ts`).
    - Added workspace rule `.agents/rules/worklog.md` requiring all future changes to be logged in `WORKLOG.md` and enforcing push/guardrail boundaries.
    - Updated `scripts/ping-indexnow.mjs` to recursively parse `<sitemapindex>` and its 5 child sitemaps (otherwise it would have sent only the 5 `.xml` URLs instead of all 640 page URLs).
    - **Sprint 4 (Maker Descriptions & Verified Prices):** Added **21** verified `priceMin` entries (9 from official websites via web search on 2026-12-17: `piolli-zefir`, `charivnyi-zefir`, `bakerstreet-kyiv`, `chebakery-kharkiv`, `honey-zavertailo`, `ecojoy`, `sisters-a`, `yandmi`, `lviv-workshop`; plus 12 existing verified `PRODUCTS` prices) raising `priceMin` coverage from `47 → 68 / 164` without fabricating any prices. Expanded **28 / 28** key and shortest maker descriptions (UK in `chocolateData.ts` + RU in `makersRuPart1/2.ts`) so `0` makers remain under 15 words.
- **Verification:**
  - `tsc --noEmit`: Exited `0`.
  - `next build`: Exited `0`, **669/669** static pages generated (`/api/lead` untouched).
  - Automated audit across all built HTML & XML files: `0` `html lang` mismatches, `0` missing `og:image`, `0` double `| CrafoHab` titles, `0` missing `hreflang`, `0` invalid JSON-LD, `9/9` blog articles with TL;DR + table + editorial box, `sitemaps/catalog.xml` = 72 URLs, `sitemaps/geo.xml` = 176 URLs, `sitemaps/pages.xml` = 46 URLs, `sitemaps/blog.xml` = 18 URLs (`2026-12-17`).
- **GitHub & Deploy:**
  - Target branch: `main` (`https://www.crafohab.com.ua`).

## 2026-12-15 — SEO Crawl Budget Fix: Block Parameterized /for-makers?* Duplicates
- **What changed:**
  - `src/app/robots.ts`: Added `'/for-makers?*'` to both `disallow` rule lists (`*` and AI search bots) so Googlebot stops crawling parameterized owner-update URLs while keeping `/for-makers` itself open for indexing.
  - `src/components/MakerProfileOwnerBanner.tsx`: Added `rel="nofollow"` and `prefetch={false}` on the `<Link href={updateHref}>` owner-update button across all 328 bilingual maker profiles.
- **Reason / Decision:**
  - Google Search Console (`Вариант страницы с тегом canonical` validation report) showed 4 `/for-makers?mode=update&maker=...` URLs failing validation because crawlers repeatedly followed parameterized links from maker profiles. Blocking `/for-makers?*` + `nofollow` frees crawl budget for the 59 discovered-not-indexed pages and new `/ru/maysternya/...` routes.
- **Verification:**
  - `npx.cmd tsc --noEmit`: Exited `0`.
  - `npm.cmd run build`: Exited `0`, 628/628 static pages generated (`/for-makers` static `○`, `/robots.txt` static `○`, `/api/lead` untouched).
- **GitHub & Deploy:**
  - Target branch: `main` (`https://www.crafohab.com.ua`).

## 2026-12-14 — Sprint 2: Bilingual Maker Profiles (/ru/maysternya), Enriched 15 City Combos & Sitemap Hreflang
- **What changed:**
  - `src/lib/siteConfig.ts`: Added `'/maysternya'` to `RU_SUPPORTED_PREFIXES` and bumped `SITE_LAST_UPDATED` to `2026-12-14`.
  - `src/utils/seoSchema.ts`, `src/components/MakerProfileActions.tsx`, `src/components/MakerProfileOwnerBanner.tsx`: Localized `generateMakerProfileSchema` (`uk`/`ru`, localized URL/breadcrumbs/entity metadata) and added `lang` prop across profile actions and owner self-claim banner.
  - `src/components/MakerProfileView.tsx`, `src/app/maysternya/[slug]/page.tsx`, `src/app/ru/maysternya/[slug]/page.tsx`: Built shared bilingual profile component (`buildMakerProfileMetadata` + `MakerProfileView`) launching 164 pure Russian maker profiles with `УКР | РУС` switcher, `hreflang`, high-CTR `<title>` (*«цены, отзывы, контакты и аналоги»*), and *"Сравнение цен и 4 альтернативы"* with per-card prices.
  - `src/components/MakersDirectoryFilter.tsx`, `src/app/maysternya/page.tsx`, `src/app/ru/maysternya/page.tsx`: Launched Russian 164-maker directory `/ru/maysternya`, localized city chips/sorting/labels, added `УКР | РУС` switcher and `hreflang`, and wired `/ru/maysternya/` internal links across `ChocoRadarApp.tsx`, `ChocoModalsAndDrawers.tsx`, and `CommandPaletteModal.tsx`.
  - `src/data/cityCategorySeo.ts`, `src/lib/seoPageBuilder.ts`: Rewrote all 5 `zefir` city combos to clearly target craft zefir/chocolate/pastila (eliminating cannibalization with `/misto/[city]/zefirni-bukety`), upgraded Lviv `torty` meta copy, and enriched all 15 `CITY_SECTION_COMBOS` in `buildGeoSectionPageData` with local studio names, `regionCity` matching, and 4 local FAQs synced to `FAQPage` JSON-LD.
  - `src/app/sitemap.ts`: Made `/maysternya` and all 164 `/maysternya/[slug]` entries bilingual `uk/ru` pairs with `hreflang` alternates.
  - `src/data/profileExtrasRu.ts`, `src/components/MakerProfileView.tsx`: Added complete 499-entry Russian translation map (`PROFILE_PHRASES_RU`) covering 100% of `cacaoOrigin[]`, `badges[]`, and `PRODUCTS` (`title`, `expertVerdict`, `sweetener`) strings and passed localized product fields into `generateMakerProfileSchema` so `/ru/maysternya/[slug]` and JSON-LD contain 0 Ukrainian character or lexical leaks.
- **Verification:**
  - `audit_profile_extras.js`: 164/164 makers and 21/21 products verified (499 dict entries, `0` missing keys, `0` `[іїєґІЇЄҐ]` chars, `0` lexical leaks).
  - `npx.cmd tsc --noEmit`: Exited `0`.
  - `npm.cmd run build`: Exited `0`, 628/628 static pages generated (`/for-makers` static `○`, `/api/lead` untouched).
- **GitHub & Deploy:**
  - Target branch: `main` (`https://www.crafohab.com.ua`, commits `92e2e65` + follow-up RU dictionary polish).

## 2026-12-13 — Sprint 1 SEO & Conversion Overhaul (159 → 164 Makers)
- **What changed:**
  - `src/data/chocolateData.ts`, `src/data/makersRuPart2.ts`: Added 5 verified local makers targeting GSC Page 2 / high-impression gaps (`doubledecker-dnipro`, `berry-avenue-dnipro`, `chokodel-kyiv` for Dubai chocolate in Dnipro/Kyiv; `orikhivska-lviv`, `solchik-cake-lviv` + added `avtorski-torty-ta-deserty` to `art-prezent-lviv` for custom cakes in Lviv). Updated `MAKERS_RU_PART_2` with clean Russian translations (0 Ukrainian chars).
  - `src/lib/seoPageBuilder.ts`, `src/app/shokolad/page.tsx`, `src/app/ru/shokolad/page.tsx`, `src/app/torty/page.tsx`, `src/app/ru/torty/page.tsx`, `src/app/zefir/page.tsx`, `src/app/ru/zefir/page.tsx`, `src/app/maysternya/page.tsx`: Built `buildMacroSectionHubData()` adding `ItemList` + `FAQPage` + `BreadcrumbList` JSON-LD, `statsBanner`, buying guide copy, 4-question FAQ, and direct links across all variants + all 11 cities on all 6 section hubs; added section/11-city internal link bar on `/maysternya`.
  - `src/components/BentoWeightCalculator.tsx`, `src/app/blog/[slug]/page.tsx`, `src/app/ru/blog/[slug]/page.tsx`, `src/data/blogData.ts`, `src/lib/homePreviewData.ts`: Created interactive Bento Weight, Diameter & Price Calculator (`400–600 г`, `1–8` guests + comparison table + direct city CTAs) embedded on `bento-tort-na-zamovlennia-vaha-tsina-napys`, added `УКР | РУС` header toggle to UK blog post template, updated maker count labels (`159 → 164`), and rewrote high-impression blog titles/excerpts for higher CTR (`bento-tort-na-zamovlennia-vaha-tsina-napys`, `polunytsia-ta-malyna-v-shokoladi-yak-obraty`, `zefirnyi-buket-skilky-zberihaietsia-tsina-i-yak-obraty`).
  - `src/data/programmaticSeo.ts`: Enriched `GEO_VARIANT_LANDINGS` metadata, lead copy, editorial paragraphs, and a 4th city-specific FAQ with verified local studio names (`localNamesUk`/`localNamesRu`) and upgraded CTR titles for `zefirni-bukety` and `dubaiskyi-shokolad`.
  - `src/lib/siteConfig.ts`: Bumped `SITE_LAST_UPDATED` to `2026-12-13`.
  - Follow-up UI copy polish (`src/components/BentoWeightCalculator.tsx`, `src/lib/seoPageBuilder.ts`): Added explicit `shortWeight: '1–1,2 кг'` so the 5–8 guest preset no longer renders `'1 г'`, and removed redundant `cityLabelUk/Ru` from nationwide macro hub `statsBanner` so it displays clean `"73 проверенных мастерских"` / `"58 перевірених майстерень"`.
- **Verification:**
  - `dump_makers.js` + `audit_ru.js`: 164/164 makers covered, `0` missing IDs/fields, `0` Ukrainian `[іїєґ]` chars, `0` word leaks.
  - `npx.cmd tsc --noEmit`: Exited `0`.
  - `npm.cmd run build`: Exited `0`, 463 static pages generated cleanly (`/for-makers` static `○`, `/api/lead` untouched).
- **GitHub & Deploy:**
  - Target branch: `main` (`https://www.crafohab.com.ua`, commits `357cb50` + follow-up polish).

## 2026-12-09 — Buyer Quick Filters, Full 159-Maker RU Localization & Owner Profile Update CTA
- **What changed:**
  - `src/data/makersRu.ts`, `src/data/makersRuPart1.ts`, `src/data/makersRuPart2.ts`: Created full idiomatic Russian translations (`MAKERS_RU`) for all 159 catalog makers (`name`, `city`, `specialty`, `description`, `address`, `shippingNote`, `priceUnit`) with zero Ukrainian characters or surzhyk.
  - `src/lib/homePreviewData.ts`, `src/lib/catalogData.ts`: Added `MakerRuTranslation`, `getLocalizedMakerField()`, expanded `localizeText()` regional rules, resolved fallback `priceMin`/`priceMax` from `PRODUCTS`, and precomputed quick-filter flags (`isSameDay`, `hasNovaPoshta`, `isUnder1000`, `isSugarFree`).
  - `src/components/ChocoRadarApp.tsx`, `src/components/ChocoModalsAndDrawers.tsx`, `src/components/CommandPaletteModal.tsx`, `src/utils/analytics.ts`: Added 4 buyer quick-filter chips with live counts (`⚡ Терміново / Срочно`, `📦 Нова Пошта / Новая Почта`, `💰 До 1000 грн`, `🌿 Без цукру / Без сахара`) + GA4 `quick_filter_click`, wired `getLocalizedMakerField` across cards/modals/search, and enabled Russian search across `MAKERS_RU`.
  - `src/components/MakerProfileOwnerBanner.tsx`, `src/app/maysternya/[slug]/page.tsx`, `src/app/for-makers/ForMakersAuditForm.tsx`: Added owner self-claim / update banner (`Ви власник майстерні «...»?`) with CTA buttons (`form` + `mailto:` + `@crafohab_ua`) + GA4 `maker_claim_click` on all 159 maker profiles, and added `?mode=update` pre-fill support + update notes field in `ForMakersAuditForm` (keeping `/for-makers` static SSG and `/api/lead` untouched).
  - Visual polish follow-up (`src/data/chocolateData.ts`, `src/data/blogData.ts`, `src/lib/homePreviewData.ts`, `src/components/ChocoRadarApp.tsx`): Replaced off-subject banana Unsplash photo (`photo-1587132137056-bfbf0166836e`) across 14 chocolate/blog entries with dark craft chocolate bar (`photo-1549007994-cb92caebd54b`), guarded collapsed card `tel:` links with `phoneNum` so non-numeric phone labels display `"Доставка по Украине"` cleanly, localized `Онлайн-замовлення`, and hid Step 1 `"Выбрано"` pill below `sm` to keep mobile spacing clean.
- **Verification:**
  - `audit_ru.js`: 159/159 makers covered, `0` missing entries/fields, `0` Ukrainian `[іїєґ]` chars, `0` Ukrainian word leaks.
  - `npx.cmd tsc --noEmit`: Exited `0`.
  - `npm.cmd run build`: Exited `0`, 458 static pages generated (`/for-makers` static `○`).
- **GitHub & Deploy:**
  - Target branch: `main` (`https://www.crafohab.com.ua`, commits `0b20bf8` + polish commit).

## 2026-12-09 — Package 1+2+3 UX/UI, Media, Price & Localization Overhaul
- **What changed:**
  - `public/images/catalog/`: Added 6 bespoke photorealistic editorial bakery photos (`zefir-bouquet-peonies.jpg`, `zefir-bouquet-tulips.jpg`, `zefir-bouquet-roses.jpg`, `zefir-box-berries.jpg`, `bento-cake-minimal.jpg`, `bento-cake-berries.jpg`).
  - `src/data/chocolateData.ts`, `src/data/sectionVariants.ts`, `src/data/blogData.ts`: Replaced all 74 broken/off-subject image URLs (21 `z-cdn.chatglm.cn` ORB-blocked URLs, 10 404 Unsplash URLs, and 43 crepes/breakfast/wrong-category photos) with verified working chocolate, bento cake, and bespoke zefir bouquet photos; cleaned `"італійська шоколадна глазур"` contradiction on `choco-milars-kharkiv`.
  - `src/app/globals.css`, `src/components/ChocoRadarApp.tsx`, `src/components/MakerProfileActions.tsx`, `src/app/maysternya/[slug]/page.tsx`, `src/app/maysternya/page.tsx`:
    - Added `overflow-x: clip` / `overflow-x-clip` to eliminate mobile `390px` horizontal overflow.
    - Simplified sticky top header so desktop nav pills fit cleanly on one line and `УКР / РУС` language switcher + dark-mode toggle remain visible and clickable on `390px` mobile.
    - Fixed long bento CTA button overflow (`flex-1 min-w-0` + concise `"Перейти у каталог / в каталог"`), removed duplicate hero emojis, removed legal scraping disclaimer from inside expanded maker cards, and fixed truncated phone display (`+38` → `+38 (066) 004-62-41`).
  - `src/lib/homePreviewData.ts`, `src/lib/catalogData.ts`, `src/components/ChocoModalsAndDrawers.tsx`, `src/data/programmaticSeo.ts`, `src/lib/seoPageBuilder.ts`:
    - Exposed `priceMin`/`priceMax`/`priceUnit` on `CatalogMaker` and rendered price badges on maker cards and `/maysternya/[slug]` profiles.
    - Aligned Hero `statsBanner` price ranges with FAQ ranges (`preferVariantPrices = true` for `GEO_VARIANT_LANDINGS`).
    - Upgraded `localizeText()` to fix surzhyk (`Харківськ*`, `Київськ*`, etc.), translated hardcoded `'Інфо'` and `'CrafoHab Україна'`, added `formatMakersPlural()` in City Selector modal (`1 мастерская / 2 мастерские / 5 мастерских`), and fixed subtitle when a city has `<= 3` makers.
    - Fixed duplicate city suffix `(Харків) (Харків)` in `/maysternya/[slug]` `<title>` and prevented false Viber/Telegram FAQ copy on phone-less maker profiles.
  - `src/lib/siteConfig.ts`: Bumped `SITE_LAST_UPDATED` to `2026-12-09`.
  - Follow-up fixes (from live browser verification):
    - `src/utils/imageOptimizer.ts`: Scoped `.jpg/.png -> .webp` rewrite strictly to legacy root images (`/^\/images\/(crafo-|sisters-a)/`) so `/images/catalog/*.jpg` loads with HTTP 200 instead of HTTP 400 (`INVALID_IMAGE_OPTIMIZE_REQUEST`).
    - `src/data/chocolateData.ts`: Replaced the remaining 13 unreliable/mixed-content third-party image URLs (`stranger`, `vatsak`, `stimul`, `wander`, `spell`, `una-luna`, `lviv-workshop`, `craftchocolate-ua`, `sweet-chef`, `marshmallow-com-ua`, `millennium-chocolate`, `pure-taste`, `ineo-chocolate`) with verified local `/images/catalog/*.jpg` or HTTP-200 Unsplash URLs (100% of 159 makers now use reliable sources).
    - `src/lib/homePreviewData.ts`: Upgraded `localizeText()` Russian adjective case rules (`-ька -> -ская`, `-ькі -> -ские`, `-ької/-ькій -> -ской`, `-ькому -> -ском`) and added exact Russian translations for flagship (`crafo-kharkiv`, `chebakery-kharkiv`, `piolli-zefir`), Kharkiv zefir/bento cards (`befleur-kharkiv`, `lavrik-zefir-kharkiv`, `onelovezefir-kharkiv`, `tortonytusa-kharkiv`, `tortiya-kharkiv`, `the-zefiro-kharkiv`).
- **Verification:**
  - `npm run build`: Exited `0`, 458 static pages generated cleanly.
  - Live browser verification on `https://www.crafohab.com.ua`: `159/159` catalog images on `/maysternya` loaded with `0` HTTP errors and `0` broken image boxes, mobile `390px` layout had `0` horizontal overflow and visible `УКР/РУС` switcher, Kharkiv zefir/bento pages and `befleur-kharkiv` profile verified.
- **GitHub & Deploy:**
  - Target branch: `main` (`https://www.crafohab.com.ua`, commits `74db93f`, `121a1b2`, and follow-up RU description sync).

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
