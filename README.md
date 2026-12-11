# TIMELESS Turf Restoration

Static site (Astro 7, no client framework) for the turf cleaning and restoration company on the Grand Strand. Built by To The Max Media.

## Run

```
nvm use         # Node 24, from .nvmrc
npm ci
npm run dev      # http://localhost:4321
npm run build    # -> dist/
npm run test:unit
```

Netlify: build `npm run build`, publish `dist` (declared in `netlify.toml`). Website lead forms post directly to the Make webhooks in `src/data/site.ts`; the Meta Instant Form feeder and email routing live in `automations/make/`.

## Current site and business confirmations

- The live website is `https://timelessturfrestoration.com`. `SITE_URL` and canonicals use the bare domain.
- `PRELAUNCH = false` has allowed indexing since September 15, 2026. Quote, ad and follow-up routes intentionally use `noindex`; they remain crawlable so search engines can read that instruction.
- `brand.name` and the logo match the current website. Logo files are generated from `brand/logo-source.png` by `python3 scripts/brand-assets.py`.
- `brand.phone` remains Brian's supplied `303-349-2368`. A separate local number and the correct business profile still need Brian's confirmation. Do not replace the number or send review requests to an assumed profile.
- Search Console, Bing Webmaster and listing ownership are account checks. Source files alone do not establish that they are verified or submitted.
- `research/QUESTIONS-FOR-BRIAN.md` records outstanding service and policy confirmations. In particular, confirm membership cancellation terms and Pet Turf ELITE's extra steps before promising them.

## Where things live

| What | Where |
|---|---|
| Business facts, pricing, memberships | `src/data/site.ts` |
| Services (10) | `src/data/services.ts` |
| Problem pages | `src/data/problems.ts`, `problems-2.ts`, `problems-3.ts` |
| How-to pages | `src/data/howtos.ts` |
| Guides and comparisons | `src/data/guides.ts`, `guides-2.ts`, `comparisons.ts` |
| Cost pages | `src/data/costs.ts` |
| Care by turf type | `src/data/care.ts` |
| Turf 101 explainers | `src/data/explainers.ts` |
| Commercial segments | `src/data/commercial.ts` |
| Town pages, each with `sources[]` | `src/data/towns.ts`, `towns-2.ts` |
| Service × town pages (hand-written local angle) | `src/data/local-services-1.ts`, `-2.ts` |
| Content registry (combines batches, builds routes, sitemap, search index) | `src/data/registry.ts` |
| Shared article schema | `src/data/types.ts` |
| Reading layout (TOC, takeaways, diagrams, FAQ, related) | `src/components/ArticleLayout.astro` |
| SVG diagrams | `src/components/Diagram.astro` |
| Writer rules for new content | `research/WRITER-BRIEF.md` |
| Layout, entity graph (one `#business` node) | `src/layouts/Base.astro` |
| Research notes | `research/` |
| Original static build | `archive/` |

Every page: unique title ≤60, description ≤160, self-canonical, breadcrumbs + `BreadcrumbList`, `WebPage` → `#business`, `FAQPage` mirroring the printed FAQ, an answer-box (`.answer-box__a`, speakable). Never `aggregateRating`.

## Audit

```
npm run build && python3 scripts/audit.py
```

Fails on: broken internal links, orphan pages, titles over 60 or descriptions over 160, missing H1 or tel link, more or fewer than one LocalBusiness node, rating markup, any page under 450 words of content, forbidden claims (licensed, insured, guarantee, #1, same-day service…), and sibling-page similarity at or above 0.6 within a tier (doorway risk). Search index: `/search.json`, built from the registry.

Content QA: `scripts/apply-fixes.py fixes.json` applies verified findings (each an exact, unique `quote` → `replacement`; a file that stops parsing is restored). `scripts/fix-quotes.py src/data/x.ts` repairs apostrophes inside single-quoted strings. `research/WRITER-BRIEF.md` is the rulebook for writing or reviewing any page: allowed facts, prices, methods and the Never list.

The weekly publisher catches unlogged due posts since `blog/PUBLISHED.md` began. A first run without a journal uses the last seven days. Already logged and future posts are excluded. Publication fixture tests run through `npm run test:unit`.

The December 2026 dependency update moves the build to Astro 7.5 and Node 24. The production site remains static. Recheck `npm audit` before release; the current four moderate transitive build-tool advisories are not resolved by forcing npm's suggested Astro downgrade.

## Adding content

- A new town: add an entry to `TOWNS` with at least three blocks that are true only of that town, each fact traceable to a URL in `sources[]`. The sitemap, footer, service pages and area index pick it up automatically.
- A new problem or guide: add to the array; link it from the service that fixes it (`problems[]`) so it is never orphaned.
- Job photos from Brian: drop into `public/assets/img/`, reference from the town, service or problem page. Before/after pairs replace the "our work" note on the homepage.

## SVG build dependency patch

The scoped npm override pins `css-what` to `8.1.0` below `svgo`. This addresses the selector parser advisories without downgrading Astro. Keep the checked-in lockfile and supported Node version. Remove the override when upstream accepts the patched version, then rerun the build and tests before release.

The weekly selector also verifies the latest journal batch with `--verify-live`, even after more than seven days. A journal entry records the deploy request, not proof that deployment succeeded. Missing or redirected articles are retried with an empty rebuild-trigger commit when needed; unavailable verification fails explicitly. A verified quiet week does not trigger a build.

### Mobile quote flow

On screens up to 760px wide, the main quote buttons open a full-screen five-step form; `/quote/` opens it directly. `public/mobile-quote.js` enhances the existing `QuoteForm` and keeps its field names, membership presets, Make delivery and success-only Lead tracking. Closing or switching to desktop restores the original form and preserves unfinished answers. If the enhancement fails to load, the original form remains available. `public/mobile-quote.css` keeps navigation on screen, adjusts for the visual viewport and fits the homepage hero above the first fold on phones. Extremely constrained or zoomed layouts retain accessible internal overflow.

Validate the five steps, required fields, Back/close, presets, a failed-send retry and successful submission with locally intercepted POSTs. Check phone and desktop, small viewports and script failure; do not send test leads to production.
