# Education pages — 2026-12-22

Built `/education` and 15 `/education/` pages. Waiting for owner approval before commit.

## Collection vs .astro

| Page | Source |
|---|---|
| `/education/real-estate-terminology` | education collection |
| `/education/defining-good-real-estate` | education collection |
| `/education/risk-management-101` | education collection |
| `/education/risk-management-example` | education collection |
| `/education/site-visit` | education collection |
| `/education/understanding-real-estate` | `.astro` file |
| `/education/modeling` | `.astro` file |
| `/education/analyze-deal` | `.astro` file |
| `/education/how-properties-sold` | `.astro` file |
| `/education/learning-principles` | `.astro` file |
| `/education/cap-rate` | `.astro` file |
| `/education/replacement-cost` | `.astro` file |
| `/education/property-taxes` | `.astro` file |
| `/education/choose-market-part-1` | `.astro` file |
| `/education/choose-market-part-2` | `.astro` file |

## Checks

- `npm run build`: 27 pages
- `npm run check`: 0 errors, 0 warnings, 0 hints
- Official `npm run parity` for 16 education pages: 0 passed, 16 failed. Title, description, canonical, OG image, JSON-LD types, and main text match. Remaining diffs are the missing appraisal request form headings and links (Prompt 2.2) and the extra mobile nav links (Prompt 2.1).
- No built education page contains `astro-code`
- All 15 listing links are present on `/education` and return 200 on the preview server
- Screenshots: `docs/reports/2026-12-22-education/`
- Full official parity output: `docs/reports/2026-12-22-education/parity-official.txt`
