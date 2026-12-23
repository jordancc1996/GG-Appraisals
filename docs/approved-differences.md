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
17. On blog posts, the six social share buttons are real links. Parity allows only those six links, and only when they contain the correct page URL.
18. Each of the 10 FAQ meta descriptions is a complete sentence of 140 to 160 characters. The old descriptions were cut at 155 characters.
    - `/faq/how-long-does-residential-appraisal-take` old: "At GG Appraisals, we pride ourselves on our 24-hour turnaround time for residential appraisals. This rapid service ensures you can move forward with your r..." new: "GG Appraisals aims for a 24-hour turnaround on residential appraisals so a sale, refinance, or other need can move forward without unnecessary delay."
    - `/faq/what-areas-do-you-serve` old: "GG Appraisals provides professional residential appraisal services across Pennsylvania. In Pennsylvania, we serve Philadelphia, Delaware County, Chester Co..." new: "GG Appraisals provides residential appraisals across Pennsylvania, including Philadelphia, Delaware County, Chester County, and Bucks County."
    - `/faq/what-types-of-properties-do-you-appraise` old: "We specialize exclusively in residential real estate appraisals. This includes single-family homes, condominiums, townhouses, multi-family properties (2-4 ..." new: "We specialize in residential appraisals of single-family homes, condominiums, townhouses, 2-4 unit properties, and residential land in Pennsylvania."
    - `/faq/how-much-does-appraisal-cost` old: "Appraisal costs vary depending on the property type, size, location, and complexity of the assignment. During your initial consultation, we'll provide a tr..." new: "Appraisal costs vary by property type, size, location, and complexity. We provide a transparent quote in the first consultation. Call 267-632-3162."
    - `/faq/what-information-needed-for-appraisal` old: "To ensure an accurate and efficient appraisal, please provide: property address, square footage, number of bedrooms and bathrooms, lot size, year built, re..." new: "Provide the property address, square footage, bedrooms, bathrooms, lot size, year built, renovations, and documents such as surveys or prior appraisals."
    - `/faq/can-you-help-with-property-tax-appeals` old: "Yes! We provide specialized appraisal services for property tax appeals. Our accurate, detailed appraisals can support your case when you believe your prop..." new: "Yes. We prepare appraisals for property tax appeals, including Philadelphia cases, and offer a free Philadelphia tax appeal guide for owners."
    - `/faq/do-you-provide-estate-settlement-appraisals` old: "Absolutely. Estate settlement appraisals require precision and compliance with IRS regulations. We provide date-of-death valuations and retrospective appra..." new: "Yes. We provide date-of-death and retrospective estate appraisals used for IRS filings, probate proceedings, and distribution among heirs in PA."
    - `/faq/difference-between-appraisal-and-inspection` old: "An appraisal determines the market value of a property based on comparable sales, market conditions, and property characteristics. A home inspection evalua..." new: "An appraisal estimates market value. A home inspection checks physical condition. Lenders usually require an appraisal; buyers often get an inspection."
    - `/faq/can-i-be-present-during-appraisal` old: "While you're welcome to be available to provide access to the property and answer any questions about recent improvements or unique features, appraisers ty..." new: "You may be present to provide access, but the appraiser usually inspects independently. Share renovation details before or during the visit."
    - `/faq/do-you-offer-renovation-financing-referrals` old: "Yes! In addition to our appraisal services, we can connect you with renovation financing options for fix-and-flip projects, rental property rehabs, and pri..." new: "Yes. We can connect you with renovation financing for fix-and-flip projects, rental rehabs, and primary residence improvements in Pennsylvania."
19. On `/blogs`, each blog card image that pointed to `/api/placeholder/...` is replaced with an empty panel of the same size using `bg-muted`, marked `aria-hidden`. No images were added.
20. On `/blogs`, the Trends & Analysis related card is replaced with an FAQ card. Old heading: "Trends & Analysis". Old description: "Expert analysis of market trends and economic indicators affecting property values." Old link: `/trends-analysis`. New heading: "FAQ". New text: "Frequently asked questions about property appraisals and our services." New link: `/faq`.
21. On `/blog/2`, `/blog/3`, `/blog/4`, `/blog/5` and `/blog/6`, the Trends & Analysis related card is replaced with an FAQ card. Old heading: "Trends & Analysis". Old description: "Expert analysis of market trends and economic indicators affecting values." Old link: `/trends-analysis`. New heading: "FAQ". New text: "Frequently asked questions about property appraisals and our services." New link: `/faq`.
22. On `/blog/2`, `/blog/3`, `/blog/4`, `/blog/5` and `/blog/6`, the sentence "See our Market Insights and Trends & Analysis for additional context." becomes "See our Market Insights for additional context." The Market Insights link stays.
23. On `/tools`, the Market Trend Analyzer card links to `/market-insights` instead of `/trends-analysis`. The card text stays the same.
24. On `/contact`, the renovation form uses a native project type dropdown. The page text includes the options Fix & Flip, Rental Property Rehab, Primary Residence Renovation, and Other.
25. On `/request`, the request form uses native property type and appraisal purpose dropdowns. The page text includes those option labels.
26. On `/tax-appeals`, the guide form includes the screen-reader label "Email address" and the link text "Open the guide".
27. On `/tax-appeals`, the guide form includes the link `https://phillytaxappeals.com/philadelphia-property-tax-appeal`.
28. On `/blog/2`, `/blog/3`, `/blog/4`, `/blog/5` and `/blog/6`, the breadcrumb label stays "Blog". The visible breadcrumb link and the BreadcrumbList JSON-LD item now point to `/blogs` instead of `/blog`.
29. On `/`, the four hero buttons use `px-8 sm:px-16` instead of `px-16`, so the labels fit on a narrow phone. At 640px and wider the padding stays `px-16`.
