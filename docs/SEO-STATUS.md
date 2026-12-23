# GG Appraisals — SEO status

Last updated: 2026-12-22. Main: 803a3c8.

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

## Education pages (2026-12-22)
- Affected pages: `/education` and the 15 `/education/` pages
- Files: `src/pages/education.astro`, `src/pages/education/`, `src/content/education/`, `src/content.config.ts`, `src/components/EducationDetail.astro`, `src/components/EducationSimple.astro`, `src/assets/services-hero-bg.jpg`
- Change: copied the old education listing and 15 education pages into Astro, keeping titles, descriptions, OG images, headings, links, and copy
- Why: Prompt 3.3 of the Astro migration
- Expected impact: these URLs can be served from the new site with the same copy as the old site
- Validation: `npm run build` 27 pages; `npm run check` 0 errors; official parity 0/16 because the form is not built yet and mobile nav links stay in the HTML; 0 built education pages contain `astro-code`; all 15 listing links return 200
- Actual results: not live yet
- Follow-up: Prompt 2.2 forms; later prompts for remaining pages

## Open items (in order)
1. Prompt 2.2 forms. Official education parity still fails on the missing appraisal request form and the always-present mobile nav links from Prompt 2.1.
2. Create staging branch when the first Tier 3 stage is needed
3. Sitemap currently lists the noindex test homepage; fix in Prompt 5.1

## Known exceptions
- Temporary noindex component test page is at `/` until the real homepage is built
- 404 meta description is the old 137-character sentence
