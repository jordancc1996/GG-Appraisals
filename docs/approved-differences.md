# Approved differences

These differences from the old gg-cred-craft site are approved. `scripts/check-parity.mjs` skips them.

1. Links to `/trends-analysis` now point to `/market-insights`, or are removed where that would duplicate a link beside them.
2. Asset file names in image URLs differ.
3. Breadcrumbs on article, FAQ and blog pages show the real page title instead of "Article", "FAQ Answer" or "Blog Post".
4. The footer "Trends & Analysis" link is removed, because the footer already links to Market Insights.
5. Share-to-ChatGPT and Share-to-Claude show a status line instead of the old pop-up.
6. The HELOC article date is November 24, 2025 on both the listing card and the article page. The old article page date March 20, 2024 is wrong. The old code history shows the article was added in November 2025.
7. Each of the 8 article meta descriptions is a complete sentence of 140 to 160 characters. The old descriptions were cut mid-sentence.
8. The mobile menu links are always in the HTML. The old site added them only when the menu was open. Parity ignores only the links inside `#mobile-menu`.
9. On article pages, the six social share buttons are real links. Parity allows only those six links, and only when they contain the correct page URL.
10. On article pages, `og:image` moved from `/assets/` to `/_astro/`. The image name before the hash must still match.
11. Form results appear in a status box inside the form instead of the old pop-up.
12. Form dropdowns are native `<select>` elements styled to match the old closed dropdowns.
13. A form counts as sent only when the response is ok and the JSON status is `"success"`.
14. Tax appeals form changes: a screen-reader label "Email address"; empty and invalid email messages; success title "Success!", text "Your Philadelphia Tax Appeal Guide is ready.", and a visible "Open the guide" link that does not open automatically; failure text "Failed to submit. Please try again or call us directly at (267) 632-3162."
15. On `/` only, the Trends & Analysis card is removed. Old heading: "Trends & Analysis". Old description: "Expert analysis of market trends, growth patterns, and economic indicators." Old button: "Read Analysis".
16. On `/` only, the Trends & Analysis quick link is removed. Old link text: "Trends & Analysis".
