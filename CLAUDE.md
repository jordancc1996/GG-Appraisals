PROJECT: GG Appraisals, residential property appraisals in Pennsylvania. Astro static site on Vercel. Canonical host is https://www.ggappraisals.com with www and no trailing slash.
DESIGN: match the old site exactly. Do not change colors, fonts, spacing, section order or copy unless I approve it. Log approved changes in docs/approved-differences.md and docs/approved-differences.json.
CODE: no React. Use .astro components and small vanilla scripts. No page may need JavaScript to show its content.
URLS: never change an existing URL without a 301 redirect and my approval.
CANONICALS: never build one from Astro.url.pathname. With build.format "file" it ends in .html. Pass the path in explicitly.
PROCESS: (1) Show evidence first and wait for approval, unless the prompt says I already approved. (2) Run every check before committing. Parity is no longer a required check, because the migration is finished. (3) Show real command output, not claims. After a push, show that git rev-parse HEAD matches git rev-parse origin/main. (4) Run one dev server at a time. Stop others and clear node_modules/.vite and .astro first. (5) Update AGENTS.md and CLAUDE.md in the same commit.
NEW CONTENT: the target keyword goes in the title, meta title, meta description, URL and first sentence. Meta descriptions are 140 to 160 characters.
CURRENT: The Astro migration is finished. The live site is https://www.ggappraisals.com. gg-cred-craft is retired. Prompt 7.1 wording fixes are in progress on branch wording-fixes. Report turnaround is 2-3 days. Parity is no longer a required check.
