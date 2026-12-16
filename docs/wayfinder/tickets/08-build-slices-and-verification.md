---
type: wayfinder:grilling
status: closed
blocked_by: []
assignee: petretiandrea
---
## Question
In what order is the React app built, and how is "looks the same" verified for each slice? Propose slices (scaffold and prerender pipeline, shell and app bar, home sections, service page, promo page, not-found, SEO files) and a repeatable check: the Playwright screenshot comparison at 1440, 800 and 390px against the live site that the parity prototype used, plus a Lighthouse or SEO check of the prerendered HTML. Decide what counts as "good enough" for each slice.

## Resolution
Decided with the user (all recommendations accepted):
- **Slices, riskiest first:** (1) scaffold and prerender pipeline, including proving Firestore reads from a Node build; (2) shell: app bar, drawer, footer, header-height variable; (3) home: hero and contact bar, services, where I am, partners; (4) service detail page; (5) promo page and home banner; (6) SEO and not-found: per-route meta, `sitemap.xml`, `robots.txt`, not-found page and `404.html`.
- **Landing:** each slice is its own PR into a long-lived `react-migration` branch, not `main`; the Vue site keeps deploying from `main` until cutover.
- **"Looks the same":** a committed Playwright script screenshots the live site and the new build at 1440, 800 and 390px, compares element boxes within 2px, and requires a screenshot diff under 1% after masking Firestore images. The live site is the reference, with no stored baselines.
- **Accepted deviations:** titles wrap at word boundaries, promo expiry is fixed, descriptions are sanitised, and font weights follow the icons-and-fonts ticket. This list lives in the PR template, and the check ignores those areas. Everything else is a bug.
- **SEO check:** each slice is also tested with JavaScript off, asserting that title, meta description, heading and Firestore content are in the built HTML. Lighthouse SEO and accessibility are reported, not blocking at first.
- **Unit tests:** Vitest for the zod schemas, the active-promo rule and the sanitiser only. No component tests.
- **Done means:** typecheck, lint, unit tests, prerendered build, screenshot check and JS-off check pass, and the PR build is green.

Amended by the cutover decision: slice 2 (shell) must include the Cookiebot consent script from the current `public/index.html`.
