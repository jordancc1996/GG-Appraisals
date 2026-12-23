# GG Appraisals: Lovable to Astro prompts for Cursor

Old code: `github.com/jordancc1996/gg-cred-craft`. New project: `GG-Appraisals`. Live site: `https://www.ggappraisals.com`.

These are the 12 prompts that are left. Prompts 1.1 (Astro setup) and 1.2 (baseline of the old site) are finished. Run the rest in order, one at a time.

## How to run each one

This file is saved in the project as `docs/gg-appraisals-astro-prompts.md`. In Cursor, in Agent mode, paste one line and change the number each time:

```
Open docs/gg-appraisals-astro-prompts.md and carry out Prompt 2.1 only, exactly as written. Build it, do not stop at a plan, and show the real output of every check.
```

Prompts 2.1 to 3.3 already include your approvals. Cursor builds, shows you the results, then waits for your approval before it commits. From 4.1 on, Cursor shows you a table or list first.

| Order | Prompt | Status |
|---|---|---|
| 1 | 2.1 Layout, header, footer, 404 | Done |
| 2 | 2.2 Forms | Done |
| 3 | 3.1 Articles | Done |
| 4 | 3.2 FAQs and blog | Tables approved, not built |
| 5 | 3.3 Education pages | Done |
| 6 | 4.1 Homepage | Built, waiting for commit approval |
| 7 | 4.2 Other main pages | To do |
| 8 | 5.1 Redirects and sitemap | To do |
| 9 | 5.2 Full test | To do |
| 10 | 6.1 Preview | To do |
| 11 | 6.2 Live check | To do |
| 12 | 7.1 Wording fixes | About a week after launch |

Keep the site unchanged in Lovable, because later changes won't carry over.

## What moves

| Type | Pages |
|---|---|
| Main pages | 13 |
| Articles | 8 |
| Investment blog posts | 5 |
| FAQ pages | 10 |
| Education pages | 15 |
| **Total** | **51** |

`/trends-analysis` becomes a redirect. The new site also gets a proper 404 page.

## Choices already made

- **No React.** The site only needs JavaScript for the menu, the forms and the share buttons. Small scripts cover all three.
- **Tailwind 3, not 4.** Your current styles use version 3, and version 4 changes some defaults. The design is safer this way.
- **Every URL stays the same**, including `/blog/2` to `/blog/6`.
- **Copy stays the same** until the last prompt, which deals with wording problems separately.

---

## Phase 2: Shared parts

### Prompt 2.1: Layout, header, footer and 404

```
Follow AGENTS.md. ../gg-cred-craft is read only. If AGENTS.md or src does not exist in this folder, stop and tell me.

I have already approved the component table for this step. Build now, and wait for my approval only before committing.

Read these old files: src/components/SEO.tsx, Header.tsx, Footer.tsx, Breadcrumb.tsx, InternalLink.tsx, RelatedContent.tsx, ExternalResources.tsx, ShareButtons.tsx, src/components/ui/button.tsx, card.tsx, badge.tsx, breadcrumb.tsx, src/pages/NotFound.tsx, src/App.tsx and index.html.

Build .astro versions:

1. src/layouts/Base.astro. Port every tag from SEO.tsx: title with the " | GG Appraisals" suffix, description, robots, author, canonical, Open Graph, article tags and Twitter tags. Take "path" as a required prop for the canonical. Carry over from index.html: the Google Fonts links for EB Garamond, the Ahrefs analytics script with its data-key, and the LocalBusiness JSON-LD. Accept extra JSON-LD as a prop.
   - Fail the build if a meta description is over 160 characters. Do not cut it automatically.
   - Add a noindex prop, off by default. A noindex page has no canonical.
   - Leave a marked slot for the appraisal request form above the footer, with a prop to hide it on /contact. Do not build the form yet.
   - Non-home pages keep the old top padding (pt-16) on <main>.
2. Header.astro. On "/" it is transparent and turns solid after 100px of scroll. On other pages it is always solid. The mobile menu uses a small script, with aria-expanded, and closes on Escape. Use aria-current="page" only on an exact match. On child pages such as /articles/[slug], keep the active style on the parent menu item, as the old site does.
3. Footer.astro. Remove the "Trends & Analysis" link, because the footer already links to Market Insights. No component may link to /trends-analysis.
4. Breadcrumb.astro (with BreadcrumbList JSON-LD), InternalLink.astro, RelatedContent.astro, ExternalResources.astro, Button.astro, Card.astro and Badge.astro. The markup and classes must match the old rendered output.
5. ShareButtons.astro. Social buttons become real links that open in a new tab. Keep the brand hover colors. "Share to ChatGPT" and "Share to Claude" copy the same prompt text as before. After copying, change the label to "Copied!" for 2 seconds and show a small status line with aria-live="polite". If copying fails, say "Failed to copy. Please try again."
6. @lucide/astro has no Facebook, Twitter or LinkedIn icons. Copy those three as inline SVGs from the lucide-react version pinned in the old package-lock.json.
7. 404.astro with the same design as NotFound.tsx, set to noindex.
8. Replace the temporary index page with a test page that shows every component. Set it to noindex.

Log these as approved differences: the removed footer link, and the status line that replaces the old pop-up.

Verify and show real output:
- npm run build and npm run check
- on a normal page: exactly one title, one description, one canonical and one LocalBusiness JSON-LD, and no ".html" in the canonical
- a test description of 161 characters makes the build fail. Remove the test afterwards
- no link to /trends-analysis anywhere in src
- the mobile menu opens, closes, and closes on Escape
- screenshots of the header and footer, old and new, at 390px and 1440px wide, including the homepage header before and after scrolling

Wait for my approval, then commit and push.
```

### Prompt 2.2: The four forms

```
Follow AGENTS.md. ../gg-cred-craft is read only. If src/layouts/Base.astro does not exist in this folder, stop and tell me.

I have already approved the field tables for the four forms. Build now, and wait for my approval only before committing.

Read: src/components/AppraisalRequestForm.tsx, src/pages/Request.tsx, src/pages/Contact.tsx, src/pages/TaxAppeals.tsx, and src/components/ui/form.tsx, input.tsx, select.tsx, textarea.tsx, card.tsx and toast.tsx.

All four forms post to https://formcarry.com/s/kTs2MVrCcU9:
- Appraisal request form, above the footer on every page except /contact
- The form on /request. Same fields. Its sending label is "Submitting Request..." instead of "Submitting..."
- Renovation financing form on /contact (section id "renovation-financing"), with the hidden field subject = "Renovation Financing Inquiry"
- Email form on /tax-appeals, with the hidden fields form_type = "Philadelphia Tax Appeal Guide Download" and page = "Tax Appeals"

Build them as .astro components with plain HTML fields and one shared script. Use one component for the first two, with props for the id prefix and sending label.

1. Keep the same field names, labels, placeholders, options, hidden values, limits, error text and button text. Trim spaces before validating and sending.
2. Use native <select> elements styled to match the closed state of the old dropdowns, with the old placeholder as a disabled first option.
3. Show errors beside the field, linked with aria-describedby and aria-invalid. Move focus to the first field with an error.
4. Send with fetch and FormData, with the header Accept: application/json. Do not set Content-Type. Treat it as sent only when the response is ok AND the JSON status is "success". Use this rule for all four forms.
5. On success, clear the form. On failure, keep what the visitor typed. Show the result in a status box inside the form with aria-live, using the old titles and descriptions. Disable the button while sending.
6. Without JavaScript the form must still post normally. Put required, minlength, maxlength and type on the fields, and have the script turn on novalidate so our own error text shows.
7. Field ids must be unique on /request, which shows two forms.
8. Tax appeals form changes:
   - Add a label for screen readers: "Email address".
   - Empty: "Please enter your email address". Invalid: "Please enter a valid email address".
   - Success: title "Success!", text "Your Philadelphia Tax Appeal Guide is ready.", and a visible link "Open the guide" to https://philly-tax-appeal-guide.lovable.app/ in a new tab. Do not open it automatically.
   - Failure: "Failed to submit. Please try again or call us directly at (267) 632-3162."

Log as approved differences: status box instead of a pop-up, native dropdowns, the stricter success check, and the tax appeals changes.

Put the appraisal form in the Base.astro slot. Show the other three on the test page. The real pages come later.

Test every form with the network request mocked: empty, invalid, success, server error, status not "success", and offline. Do NOT send real submissions, because each one emails the business. Show me:
- the results table
- the exact fields and values each form would send
- proof that no ids repeat when both appraisal forms are on one page
- screenshots of each form, old and new, at 390px and 1440px wide
- npm run build and npm run check

Wait for my approval, then commit and push.
```

**Your check:** the fields and values should match the emails you get from Formcarry today.

---

## Phase 3: Content

### Prompt 3.1: The 8 articles

```
Follow AGENTS.md. ../gg-cred-craft is read only. If src/layouts/Base.astro does not exist in this folder, stop and tell me.

I have already approved the article table. Build now, and wait for my approval only before committing.

All 8 articles sit as HTML strings inside src/pages/BlogPost.tsx. The listing page is src/pages/Articles.tsx.

1. Create src/content.config.ts with an "articles" collection using the glob loader. Fields: title, listTitle (optional), excerpt (from Articles.tsx), description, date (real date), readTime, author, category, image (use the image() helper), imageAlt (the article title, as now) and order.
2. Write a one-time script that converts each article to src/content/articles/[slug].md. File names must equal the current slugs exactly. Use Markdown for headings, paragraphs, lists, bold and links.
   - Keep as HTML anything that needs its class: article-content-heloc, lead-text, pros-list, cons-list, pro-icon, con-icon, formula-box, author-bio, inline-link, and links with target="_blank".
   - Remove ALL leading spaces from HTML lines. Markdown turns HTML indented by 4 or more spaces after a blank line into a code block.
3. HELOC article decisions:
   - Title: keep both as they are. The article page keeps "Understanding Home Equity Lines of Credit and Bad Credit". The listing card keeps "Getting a HELOC with bad credit", using listTitle.
   - Date: use November 24, 2025 in both places. The old code history shows the article was added in November 2025, so March 20, 2024 is wrong. Log this as an approved difference.
4. Build src/pages/articles/[slug].astro and src/pages/articles.astro to match the old design: hero image, related articles (the first 4 others, in the same order), share buttons, call to action, and the "Back to Market Insights" link.
5. Article JSON-LD: ISO dates, an Organization named "GG Appraisals" as the author, and the article's own full image URL.
6. The old meta descriptions are cut mid-sentence. Write a complete one for each article: 140 to 160 characters, accurate to the article, no new claims. Log them as approved differences.

Verify and show real output:
- npm run build and npm run check
- npm run parity for /articles and all 8 articles
- no built article contains "astro-code"
- a table of old and new meta descriptions, with lengths
- screenshots of /articles, the HELOC article and one other, old and new, at 390px and 1440px wide

Wait for my approval, then commit and push.
```

### Prompt 3.2: The FAQs and the investment blog

```
Follow AGENTS.md. ../gg-cred-craft is read only. If src/content.config.ts does not exist in this folder, stop and tell me.

I have already approved the FAQ and blog tables. Build now, and wait for my approval only before committing.

Read: src/data/faqData.ts, src/data/investmentBlogData.ts, src/pages/FAQ.tsx, FAQDetail.tsx, Blogs.tsx, BlogDetail.tsx.

1. Add two content collections, "faqs" (10) and "blog" (5). Text must match exactly, including the visible author names and the "..." endings. The wording is reviewed later.
2. Build /faq, /faq/[slug], /blogs and /blog/[id] with the same design. Keep the FAQ category order and the related questions. Keep the URLs /blog/2 to /blog/6, with post 2 as the featured card.
3. Keep the FAQPage JSON-LD on /faq and each FAQ page, and BlogPosting on each blog post. Use ISO dates. In the JSON-LD only, use an Organization named "GG Appraisals" as the author.
4. The old FAQ meta descriptions are cut at 155 characters. Write a complete one for each: 140 to 160 characters, accurate to the answer, no new claims. Log them as approved differences.
5. The blog cards on /blogs point to images that do not exist (/api/placeholder/...). Replace each with an empty panel of the same size using the bg-muted class, marked aria-hidden. Log this as an approved difference. Do not add images.
6. /blogs and the blog posts link to /trends-analysis. Remove those links where a Market Insights link is beside them. Otherwise point them to /market-insights.

Verify and show real output:
- npm run build and npm run check
- npm run parity for all 17 pages
- no link to /trends-analysis or /api/placeholder in dist
- a table of old and new FAQ meta descriptions, with lengths
- screenshots of /faq, one FAQ page, /blogs and /blog/2, old and new, at 390px and 1440px wide

Wait for my approval, then commit and push.
```

### Prompt 3.3: The 15 education pages

```
Follow AGENTS.md. ../gg-cred-craft is read only. If src/layouts/Base.astro or src/content.config.ts does not exist, stop and tell me.

I approve this plan. Build now, and wait for my approval only before committing.

Read src/pages/Education.tsx, src/components/EducationDetailPage.tsx and all 15 files in src/pages/education/.

Build /education and these 15 pages under /education/: real-estate-terminology, understanding-real-estate, defining-good-real-estate, modeling, analyze-deal, how-properties-sold, learning-principles, cap-rate, replacement-cost, property-taxes, risk-management-101, risk-management-example, choose-market-part-1, choose-market-part-2, site-visit.

1. Keep every title, meta description, OG image, heading, link and word of copy the same.
2. Seven pages use EducationDetailPage and show a "Return to Education" link: real-estate-terminology, understanding-real-estate, defining-good-real-estate, modeling, analyze-deal, how-properties-sold and learning-principles. Keep that link on those seven only.
3. Keep analyze-deal, how-properties-sold and learning-principles as their own .astro files, because they use grid layouts. For the rest, use an "education" content collection where the page is plain headings, text and lists. Use an .astro file if Markdown would change how it looks.
4. Keep the Article JSON-LD on choose-market-part-1 and choose-market-part-2, with ISO dates. Do not add Article JSON-LD to the others.
5. Keep the formula boxes the same, including the one on cap-rate.
6. Remove leading spaces from HTML lines in Markdown files, so they do not become code blocks.
7. risk-management-101, risk-management-example and site-visit have only one paragraph each. Copy them as they are. Do not write new content.

Verify and show real output:
- npm run build and npm run check
- npm run parity for all 16 pages
- no built education page contains "astro-code"
- all 15 links on /education work
- screenshots, old and new, at 390px and 1440px wide: /education, analyze-deal, learning-principles, choose-market-part-1 and cap-rate
- a table of which pages use the collection and which are .astro files

Wait for my approval, then commit and push.
```

---

## Phase 4: Main pages

### Prompt 4.1: Homepage

```
Follow AGENTS.md. ../gg-cred-craft is read only.

Read src/pages/Home.tsx. First list every section in order, with its links and icons. Wait for my approval.

Then build src/pages/index.astro:
1. Same sections, order, copy, icons and classes. Keep the WebPage JSON-LD.
2. The background video is public/hero-background.mp4: 18.6 MB, 1440x1840, 16.6 seconds, with an audio track nobody hears because it is muted. Make a smaller version with no audio, 1080px wide, H.264, with faststart, under 4 MB. Keep a copy of the original outside the repo.
3. Make a poster image from its first frame, as WebP under 150 KB. Preload the poster, not the video.
4. When the visitor has "reduce motion" switched on, show only the poster.
5. Point links to /trends-analysis at /market-insights. Remove any that would sit beside an existing Market Insights link.

Verify: npm run build, npm run check and npm run parity for "/". Show the new file sizes. Screenshot old and new at 390px and 1440px. Commit after I approve.
```

### Prompt 4.2: The other eight main pages

```
Follow AGENTS.md. ../gg-cred-craft is read only.

Build these pages from the matching files in src/pages: /about, /appraisals, /contact, /request, /tax-appeals, /tools, /market-insights, /privacy.

First show me a table: page, sections in order, JSON-LD, which form it uses, and the hero image. Wait for my approval.

Then build them:
1. Same copy, order, classes and JSON-LD. Use the forms from src/components.
2. /contact must not show the appraisal request form above the footer.
3. /contact#renovation-financing must scroll to that section without the fixed header covering it.
4. Move hero images to src/assets and serve them with Astro's image tools as responsive WebP. Keep the same crop and dark overlay. Do not lazy-load hero images. The originals are 0.25 to 3 MB each. Aim for under 250 KB at desktop width.
5. On /tools, the Market Trend Analyzer card links to /trends-analysis. Point it at /market-insights.
6. Keep "Coming Soon" items as they are.
7. Do not fix wording. List any problems you notice in docs/content-review.md.

Do not port src/pages/TrendsAnalysis.tsx. The old site never displays it.

Verify: npm run build, npm run check and npm run parity for all 8 pages. Show real output and image sizes. Screenshot each page, old and new, at 390px and 1440px. Commit after I approve.
```

---

## Phase 5: SEO and testing

### Prompt 5.1: Redirects, sitemap and structured data

```
Follow AGENTS.md. ../gg-cred-craft is read only.

1. Create vercel.json with framework "astro", cleanUrls true and trailingSlash false.
2. Copy every redirect from the old vercel.json. Then add these permanent redirects:
   - /trends-analysis to /market-insights
   - /sitemap.xml to /sitemap-index.xml
   - /articles/1 to /articles/8, each to its article. The id-to-slug pairs are in the old BlogPost.tsx.
3. Copy the security headers, but NOT X-Robots-Tag. Pages are indexable without it, and it could override the noindex that Vercel puts on preview sites.
4. robots.txt: allow all, and point to https://www.ggappraisals.com/sitemap-index.xml.
5. The sitemap must list exactly the 51 pages, with no 404 page and no /trends-analysis.
6. Validate all JSON-LD on all 51 pages: it parses, dates are ISO, and URLs use https://www.ggappraisals.com.

Show me the full redirect table before writing it, and flag any chain or loop. Wait for my approval.

Verify with real output: sitemap URL count, unique titles, unique descriptions, and one canonical per page that equals its sitemap URL. No canonical may contain ".html". Commit after I approve.
```

### Prompt 5.2: Full test before launch

```
Follow AGENTS.md. Do a full check of the new site. Report first and fix nothing until I approve.

Run a clean install and build, then show real output for:
1. 51 pages plus 404.html in dist. npm run check has 0 errors.
2. npm run parity on all 51 pages. List anything not in approved-differences.
3. Every internal link and #anchor works. No link goes to a redirect.
4. Every external link responds. List failures, but do not change them.
5. Each page has one <h1>, one <main> and one site footer. The homepage also has a small <footer> inside its testimonial, which is correct.
6. With JavaScript off, every page shows its full text.
7. No React in the build. Show the total JavaScript per page.
8. Lighthouse mobile scores for /, /appraisals, /request, /articles/getting-heloc-with-bad-credit and /education/cap-rate. Compare with the live site.
9. Accessibility: labels, contrast, keyboard use of the menu and forms, and alt text.
10. Search the project for "lovable", "trends-analysis" and "placeholder". Explain each result. The tax guide link to philly-tax-appeal-guide.lovable.app is expected.

Finish with a table: check, pass or fail, and proposed fix. Wait for my approval.
```

---

## Phase 6: Launch

### Prompt 6.1: Preview

```
Follow AGENTS.md. Push main and show that git rev-parse HEAD matches git rev-parse origin/main.

Write docs/launch-checklist.md for a move on Vercel from the old project (gg-cred-craft) to a new project connected to GG-Appraisals. Include how to roll back: move both domains back to the old project.

Then ask me for the preview URL. When I give it to you, test on that URL and show real output for:
- 200 responses for all 51 pages
- every redirect: status code and destination. Skip the ggappraisals.com to www rule, which only works on the real domain
- a real 404 status for a made-up URL
- /about.html and /about/ redirecting to /about
- security headers

Do not submit any forms.
```

**You do this part:**

1. In Vercel, create a new project from the `GG-Appraisals` repo. Give Cursor its `.vercel.app` address.
2. Send one real test through each of the four forms. Check that all four emails arrive.
3. Look through the site on your phone.
4. In Vercel, move `www.ggappraisals.com` and `ggappraisals.com` from the old project to the new one. Your DNS should not need to change, since both are on Vercel. If Vercel asks for a DNS change, follow what it shows.
5. Keep the old Vercel project for at least 30 days, so you can switch back.

### Prompt 6.2: Check the live site

```
Follow AGENTS.md. The new site is live at https://www.ggappraisals.com. Test the live domain and show real output for:
1. All 51 pages return 200, and their HTML comes from the Astro build.
2. https://ggappraisals.com and http://www.ggappraisals.com reach https://www.ggappraisals.com.
3. Every redirect in vercel.json works, with no chains or loops.
4. /robots.txt and /sitemap-index.xml load, and the sitemap has 51 URLs.
5. No page has noindex in its HTML or headers.
6. The Ahrefs script loads.

If anything fails, stop and tell me whether to roll back. Then update AGENTS.md and CLAUDE.md to say the migration is finished and gg-cred-craft is retired. Delete .cursor/rules/astro-migration.mdc. Set alwaysApply back to true in cannibalization-guard.mdc and ai-writing-style.mdc. Ask me before switching design.mdc back on, because it bans parts of the current design.
```

**Then, in Google Search Console:** submit `https://www.ggappraisals.com/sitemap-index.xml`, and request indexing for the homepage, `/appraisals`, `/request` and `/tax-appeals`. Look at the Pages report again after two to four weeks.

---

## Phase 7: Wording fixes, after launch

Wait until the site has been live for about a week, so a ranking change can be traced to the right cause.

### Prompt 7.1: Content review

```
Follow AGENTS.md. Do not edit anything yet. Find every instance of the issues below, show me the file, the current text and a suggested replacement, and ask me the question where there is one. Never invent facts, figures, credentials or reviews.

1. Turnaround time. The site promises both 24 hours and 2-3 business days. Ask me which is true. Check FAQs, articles, education pages, meta titles and JSON-LD, including the /appraisals title "24-Hour Home Appraisals in Pennsylvania". Do not change "we'll contact you within 24 hours", which is about replying.
2. /market-insights shows figures such as a $325,000 median price and 8,750 active listings with no date or source. Ask me for a source and date, or propose removing them.
3. The HELOC article says a HELOC with bad credit is "100% possible". Propose accurate wording.
4. /tax-appeals says "We file your appeal and provide professional representation". Ask me if this is true, and remind me to check that it fits Pennsylvania rules and appraiser independence standards.
5. The 5 investment blog posts are one short paragraph each, end in "...", are dated 2024 and are credited to teams such as "Financial Analysis Team". Ask me, for each: expand it, or remove it with a redirect to /blogs.
6. /education/risk-management-101, /education/risk-management-example and /education/site-visit each have one paragraph describing a guide that isn't there. Ask me, for each: write it, or redirect it to /education.
7. /tools calls itself "Free Appraisal Tools & Calculators", but nothing on it calculates. Two cards say "Coming Soon". Propose an honest title and description.
8. The homepage testimonial from "Sarah M." Ask me to confirm it is a real client who agreed to be quoted. If not, remove it.
9. The footer says 2025. Show the current year automatically.

After I answer, make the approved changes in small commits, one topic each. Run npm run build and npm run check before each commit.
```
