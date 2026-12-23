# GG Appraisals — SEO status

Last updated: 2026-12-22. Main: 69d1a0f.

## Site facts
- Preferred host: https://www.ggappraisals.com · Stack: Astro static on Vercel · Staging: not set up yet
- Business details (this site only): GG Appraisals, Pennsylvania, (267) 632-3162
- Facts file: none yet · Navigation data: header and footer components · Photo registry: none yet

## Protected facts and wording
- Match the old gg-cred-craft site unless a change is logged in docs/approved-differences.md
- Canonical host is www, no trailing slash
- Phone (267) 632-3162

## Waiting on
- none

## Baseline and target keywords (dated, from Search Console)
| Page | Keyword | Monthly searches | Baseline position (date) |
|---|---|---|---|
| none yet | | | |

## Change log
| Date | Change | Result | PR / SHA |
|---|---|---|---|
| 2026-12-22 | Prompt 1.1 Astro scaffold | pushed | 7469403 |
| 2026-12-22 | Prompt 2.1 layout, header, footer, 404 | pushed | 2e7939b |
| 2026-12-22 | Prompt 3.1 articles collection, listing, and 8 article pages | pushed | f522b89 |
| 2026-12-22 | Education listing and 15 education pages | pushed | 803a3c8 |
| 2026-12-22 | Prompt 2.2 forms and approved parity differences | pushed | 69d1a0f |

## Education pages (2026-12-22)
- Affected pages: `/education` and the 15 `/education/` pages
- Files: `src/pages/education.astro`, `src/pages/education/`, `src/content/education/`, `src/content.config.ts`, `src/components/EducationDetail.astro`, `src/components/EducationSimple.astro`, `src/assets/services-hero-bg.jpg`
- Change: copied the old education listing and 15 education pages into Astro, keeping titles, descriptions, OG images, headings, links, and copy
- Why: Prompt 3.3 of the Astro migration
- Expected impact: these URLs can be served from the new site with the same copy as the old site
- Validation: `npm run build` 27 pages; `npm run check` 0 errors; official parity 0/16 because the form is not built yet and mobile nav links stay in the HTML; 0 built education pages contain `astro-code`; all 15 listing links return 200
- Actual results: not live yet
- Follow-up: Prompt 2.2 forms; later prompts for remaining pages

## Homepage (2026-12-22, waiting for commit approval)
- Affected pages: `/`
- Files: `src/pages/index.astro`, `src/layouts/Base.astro`, `public/hero-background.mp4`, `public/hero-background-poster.webp`
- Change: replaced the temporary noindex test page with the old homepage sections, compressed the hero video, added a poster, and removed the Trends & Analysis card and quick link that sat beside Market Insights
- Why: homepage prompt of the Astro migration
- Expected impact: `/` can be served from the new site with the old homepage copy, minus the later request form and the approved Trends removals
- Validation: `npm run build` 27 pages; `npm run check` 0 errors; official parity for `/` fails on headings, internalLinks, and mainText because the form is not built yet, mobile nav links stay in the HTML, and the Trends card and link were removed; after stripping those Trends text blocks, mainText matches the baseline
- Actual results: not committed, not live
- Follow-up: owner commit approval. Prompt 2.2 forms are now in Base.astro; official `/` parity still needs a separate run after the homepage commit.

## Prompt 2.2 forms (2026-12-22)
- Affected pages: every page that uses `Base.astro` except `/contact`; temporary `/component-test`; `/articles`, the 8 articles, `/education`, and the 15 education pages for parity
- Files: `src/components/AppraisalRequestForm.astro`, `src/components/RenovationFinancingForm.astro`, `src/components/TaxAppealGuideForm.astro`, `src/scripts/forms.ts`, `src/layouts/Base.astro`, `src/pages/component-test.astro`, `astro.config.mjs`, `scripts/check-parity.mjs`, `docs/approved-differences.md`, `docs/approved-differences.json`
- Change: added the four Formcarry forms, put the appraisal request form above the footer, and taught parity to ignore only the four approved expected differences
- Why: Prompt 2.2 of the Astro migration
- Expected impact: visitors can request an appraisal from the same pages as the old site; `/request`, `/contact`, and `/tax-appeals` still come later
- Validation: `npm run build` 28 pages; `npm run check` 0 errors; official parity 25/25 for `/articles`, the 8 articles, `/education`, and the 15 education pages; mocked form tests sent no real Formcarry requests
- Actual results: not live yet
- Follow-up: `/request`, `/contact`, and `/tax-appeals` pages come later

## Open items (in order)
1. Homepage commit approval. Official `/` parity still needs a separate run after the homepage commit.
2. Create staging branch when the first Tier 3 stage is needed
3. Prompt 5.1 sitemap work

## Known exceptions
- 404 meta description is the old 137-character sentence
