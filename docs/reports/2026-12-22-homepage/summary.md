# Homepage — 2026-12-22

Built `/` from the old `Home.tsx` sections. Waiting for owner approval before commit.

## Files

- `src/pages/index.astro`
- `src/layouts/Base.astro` (shared: empty `head` slot)
- `public/hero-background.mp4`
- `public/hero-background-poster.webp`

Original video copy: `C:\Users\jorda\AppData\Local\Temp\gg-appraisals-hero-original\hero-background.mp4` (18618428 bytes)

## Media

| File | Bytes | Notes |
|---|---|---|
| original `hero-background.mp4` | 18618428 | 1440x1840, 16.60s, H.264 + AAC |
| compressed `public/hero-background.mp4` | 3219272 | 1080x1380, 16.58s, H.264, no audio, moov at offset 36 |
| `public/hero-background-poster.webp` | 105754 | first frame, 1080x1380 |

## Checks

- `npm run build`: 27 pages
- `npm run check`: 0 errors, 0 warnings, 0 hints
- Official `npm run parity -- /`: FAIL on headings, internalLinks, mainText. Title, description, canonical, ogImage, jsonLdTypes, externalLinks PASS
- After stripping the Trends card and quick-link text, mainText matches the baseline
- Reduce motion: video `display: none`, poster `display: block`
- Built HTML vs main `c6350c6`: 26 of 27 pages identical after CSS-hash and line-ending normalize. Only `index.html` differs
- Hero and lower `btn-luxury` sizes match old at 1440 and 390

## Screenshots

`docs/reports/2026-12-22-homepage/`
- `old-home-390.png`, `new-home-390.png`, `old-home-390-top.png`, `new-home-390-top.png`
- `old-home-1440.png`, `new-home-1440.png`, `old-home-1440-top.png`, `new-home-1440-top.png`
- `new-home-1440-reduce-motion-top.png`
