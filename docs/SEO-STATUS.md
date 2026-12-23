# GG Appraisals — SEO status

Last updated: 2026-12-22. Main: bb5aa52.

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

## Open items (in order)
1. Education pages are built on main and waiting for owner approval to commit and push. Last committed SHA is bb5aa52. Official parity still fails on the missing appraisal request form (Prompt 2.2) and the always-present mobile nav links (Prompt 2.1).
2. Prompt 2.2 forms
3. Create staging branch when the first Tier 3 stage is needed
4. Sitemap currently lists the noindex test homepage; fix in Prompt 5.1

## Known exceptions
- Temporary noindex component test page is at `/` until the real homepage is built
- 404 meta description is the old 137-character sentence
