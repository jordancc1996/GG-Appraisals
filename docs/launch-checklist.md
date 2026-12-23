# Launch checklist

Move the live site on Vercel from the old project `gg-cred-craft` to a new project connected to the `GG-Appraisals` repo.

Canonical host: `https://www.ggappraisals.com`  
Old project: `gg-cred-craft`  
New project: connected to `GG-Appraisals`

Do not submit real forms during the preview checks.

## Before the domain move

1. Confirm `main` is pushed and `git rev-parse HEAD` matches `git rev-parse origin/main`.
2. In Vercel, create a new project from the `GG-Appraisals` repo. Do not attach `www.ggappraisals.com` or `ggappraisals.com` yet.
3. Copy the new project's `.vercel.app` preview URL.
4. On that preview URL, confirm:
   - all 51 pages return 200
   - every redirect in `vercel.json` returns the right status and destination, except the `ggappraisals.com` to `www` rule, which only works on the real domain
   - a made-up URL returns a real 404
   - `/about.html` and `/about/` redirect to `/about`
   - the security headers from `vercel.json` are present
5. The owner sends one real test through each of the four forms and checks that all four emails arrive.
6. The owner looks through the site on a phone.

## Move the domains

1. In Vercel, move `www.ggappraisals.com` from `gg-cred-craft` to the new `GG-Appraisals` project.
2. Move `ggappraisals.com` from `gg-cred-craft` to the new `GG-Appraisals` project.
3. DNS should not need to change, because both projects are on Vercel. If Vercel asks for a DNS change, follow what it shows.
4. Keep the old Vercel project for at least 30 days.

## After the domain move

Follow Prompt 6.2 on `https://www.ggappraisals.com`:

- all 51 pages return 200 and the HTML comes from the Astro build
- `https://ggappraisals.com` and `http://www.ggappraisals.com` reach `https://www.ggappraisals.com`
- every redirect in `vercel.json` works, with no chains or loops
- `/robots.txt` and `/sitemap-index.xml` load, and the sitemap has 51 URLs
- no page has `noindex` in its HTML or headers
- the Ahrefs script loads

If any of those checks fail, stop and decide whether to roll back.

## Rollback

If the new site is wrong after the domain move:

1. In Vercel, move `www.ggappraisals.com` from the new `GG-Appraisals` project back to the old `gg-cred-craft` project.
2. Move `ggappraisals.com` from the new `GG-Appraisals` project back to the old `gg-cred-craft` project.
3. DNS should not need to change. If Vercel asks for a DNS change, follow what it shows.
4. Confirm `https://www.ggappraisals.com` is serving the old project again.
5. Leave the new project in place until the problem is understood. Do not delete `gg-cred-craft`.
