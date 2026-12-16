# Build log

What building the slices taught us, where it differs from or confirms the plan. Newest last.

## Slice 1: scaffold and prerender pipeline (branch `slice/1-scaffold`)

Confirmed:
- Firestore reads work from a Node build with the web SDK, and the process exits cleanly once `terminate()` is called after the read.
- React Router 8 framework mode with `ssr: false` prerenders `/` with the Firestore content in the HTML (verified with JavaScript off).
- The build also emits `__spa-fallback.html`, a client-only shell. A `postbuild` step copies it to `404.html`, which is the SPA fallback decided in Deploy and CI. Still to prove with real routes: a valid but unprerendered service slug resolving through it (slice 4) and the not-found page (slice 6).
- The build fails, and so never deploys, on a failed read (Firestore denied an unknown collection; exit code 1, no `index.html`) and on an empty read (unit-tested guard).
- `public/` is copied as is, so the legal pages and `public/img/` paths survive.

Differences from the plan:
- ESLint 9.39 instead of 10 (see the amendment on the tooling ticket).
- `public/index.html` (Vue template, includes the Cookiebot script) is deleted; React generates the document. The Cookiebot script still has to be added to the root in slice 2.
- Unused `public/fonts/` removed here rather than later.
- The deploy workflow also triggers on PRs into `react-migration`, not just `main`.

Not done in slice 1 on purpose: the app bar, real home, other routes, sitemap, robots.txt and meta (later slices); the Pages source switch (cutover).

## Slice 2: shell (branch `slice/2-shell`)

Built: app bar with scroll shadow, mobile drawer (Radix dialog, shadcn-style Sheet), footer, the Cookiebot script in `<head>`, one `Icon` component with the six MDI icons, typed `nav` / `contacts` / `business` data.

Visual check (`npm run test:visual shell`, needs `npm run build` and `npm run preview` running): app bar and footer match the live site at 1440, 800 and 390px, with box differences of 0px and pixel diffs of 0.06% to 0.71% against the 1% limit.

What the comparison taught us (keep for later slices):
- Vuetify's `row` has negative margins that cancel the `container` padding, but column padding stays: copying both paddings doubles the inset.
- `v-card__text` is 14px, 22px line height, 60% black, with 0.0071em letter-spacing. Text inside Vuetify cards inherits all of that.
- `v-layout` items are `flex: 1 1 auto`: wrapped rows grow and centre their content.
- The preview server must not cache its file list (`sirv --dev`), or a rebuild serves a stale index with missing assets.
- The comparison tolerates a ±1px vertical shift in the pixel diff (fractional layout offsets); box geometry is compared exactly.
- The vertical position of a region anchored to the page bottom (footer) is not compared, because page heights differ while other sections are stubs.
- `eslint-plugin-react-hooks` v7 forbids `setState` inside an effect: close the drawer from the link's click handler.

Differences from the live site (accepted): bold text is a true 700 from the variable font, where the live site uses the browser's synthesised bold. It shows up as slightly heavier "Contatti" in the footer.

## Slice 3: home (branch `slice/3-home`)

Built: hero with the contact bar, services grid (real links), "where I am" with the lazy map, timetable, partners strip with arrows, typed `timetable` and `partners` data, a shared `SectionTitle`.

Visual check (`npm run test:visual home`): every region matches the live site at 1440, 800 and 390px, with box differences of 0px and pixel diffs of 0.00% to 0.68%. The contact bar's promo column is masked on both sides until slice 5 builds the banner (see `mask` in `scripts/visual-targets.mjs`; remove it then).

What the comparison taught us:
- **Margin collapse:** Vuetify columns are flex items, so a title's bottom margin never collapses into the content below. In plain block layout it does (16px vs 12px, or 16px vs 32px). Give titles that sit in their own column `flow-root`; leave titles that share a column with their content alone (the timetable).
- **Dense rows:** `row--dense` has -4px margins, so a dense grid needs `-mx-1 -mb-1` (and the column padding is 4px where `pa-0` is not set).
- **Vuetify typography wins:** `.text-h5` forces weight 400 with `!important`, so a plain `font-weight: bold` in the Vue styles never took effect. "Marchi Selezionati" renders regular; "Dove Sono" and "Orari" use `!important` and render bold. Check the computed weight on the live page, not the Vue source.
- **Weights:** the live site only loads Montserrat 400, so a requested 300 or 500 renders 400. Use `font-normal` wherever Vuetify asked for 300 or 500 (timetable included).
- **Icon sizes are in `em`:** the contact bar icons are 1.4em and 1.5em of an 11.2px font, about 16px, not 24px.
- **Tables:** Tailwind's reset removes the default 2px `border-spacing`; the live timetable keeps it.
- **Image masks:** the live site's `.v-image__image` includes the gradient; mark our gradient overlays with `data-mask` so both sides hide the same things.
- `margin-top` on the first child of the hero collapses through it; use `padding-top` for the header offset.

Assets: `public/img/services/solarium.jpg` re-encoded in place, 4032 px wide and 907 KB down to 1280 px and 217 KB, same path, name and format. The other JPEGs (100 to 220 KB, at most 1620 px) were left alone, and PNGs were not touched.
Findings for later slices: the Vue promo page defines an expiry filter (`promotions`) but its template loops over the unfiltered `promo`, so expired promos currently show; listing only active ones in slice 5 is a visible behaviour change, as decided.

## Slice 4: service page (branch `slice/4-service-page`)

Built: `/services/:serviceName` (header image, title, descriptions), a `RichText` component that sanitises Firestore HTML (`isomorphic-dompurify`, unit-tested), `useService`, prerendering of every service slug from Firestore, and a `clientLoader` for runtime loads.

Confirmed:
- **The SPA fallback works.** A valid slug that was not prerendered (a service added after the last build), served through `404.html`, boots the app, runs the `clientLoader` and renders the page (e2e test simulates Pages answering with `404.html`). This closes the open item from the Deploy and CI ticket.
- The six services (`body`, `epilation`, `face`, `feet`, `hands`, `solarium`) prerender to static HTML with title, h1 and descriptions, with JavaScript off.

Visual check: all 37 regions across shell, home and service match at 1440, 800 and 390px: box differences 0px, pixel diffs 0.00% to 0.80%.

Corrections to earlier assumptions (important):
- **Montserrat "bold" is regular on the live site.** Probed on 7 elements: the live rendering matches weight 400 best and a true 700 worst (11% to 29% of text pixels differ). So parity means `font-normal` everywhere; slices 2 and 3 had used real bold. See the amendment on the icons, fonts and assets ticket.
- **Live deep links 404.** The comparison tool must load the live home and navigate with the Vue router, because GitHub Pages returns its own 404 for `/services/face`.
- **Vacuous comparisons.** Masking images to white made white-on-photo text invisible on both sides, so title checks passed trivially. Masked areas are now solid grey. Check that a comparison can actually fail before trusting it.
- **Element screenshots of tall elements are unreliable** when the page has `scroll-padding-top`; the tool now captures by page-coordinate clip.
- Pixel diff of a whole section is insensitive to small text changes. For text weight or size, probe the text rectangle itself.

Bugs found by the comparison and fixed:
- The partners strip used `justify-center` in a scroll container, which pushed the first logos to x = -287px where scrolling cannot reach them. An inner `mx-auto` box fixes it.
- The logo shrinks to 155px on phones (it shares free space with the spacer) and the menu button is 48px, not 36px.

Vuetify facts: columns of `row`s are percentages of the row (viewport + 24px) when the row is not inside a container; the Vue template's divider condition (`descriptions.size`) is always false, so the service page has no dividers; image placeholders are blurred 2px unless the mask removes the filter.
Accepted deviation, excluded from the pixel diff: service card titles wrap at words instead of breaking mid-word ("CORP / O").

## Slice 5: promo page and home banner (branch `slice/5-promo`)

Built: `/promo` (prerendered, with a `clientLoader` so a promotion that expired since the last build disappears on load), the `PromoCard`, the home banner in the contact bar, the `promoSchema` (Firestore `Timestamp` to `Date` at the boundary), and the active-promo rules in `content/promo.ts` (11 unit tests across slices 5's rules, schema and date formatting).

Behaviour changes, deliberate:
- "Active" is no `expiryDate`, or one still ahead. The Vue site listed every promotion including expired ones, and its banner picked the latest by `insertDate` regardless of expiry. Today Firestore has two promotions; "Promo Solarium" expired on 2022-05-21, so the new page shows only "Tessera Solarium".
- An empty page shows "Al momento non ci sono promozioni attive." (the Vue page was blank).
- Expiry dates format in the `Europe/Rome` zone so the prerendered HTML and the browser agree near midnight.

Visual check: 49 regions (shell, home, service, promo) match at 1440, 800 and 390px: boxes within 0.4px, pixel diffs 0.00% to 0.80%. For promo the comparison hides the expired card on the live page (accepted deviation) and masks the banner text (the live banner can show a different promotion).

Lessons: Vuetify utilities such as `d-flex` use `!important`, so a comparison that hides live elements must set `display` with `important`. `v-container` has 12px padding that `.vcontainer` does not; the promo list needs `p-3`.

## Slice 6: SEO and not-found (branch `slice/6-seo`)

Built:
- `pageMeta()` in `app/lib/seo.ts`: title, description, canonical link (www host, trailing slash), Open Graph and Twitter tags for the home, `/promo` and every service (description from the service text, cut at a word boundary to 160 characters; image from its thumbnail).
- `scripts/postbuild.mjs`: copies the SPA fallback to `404.html` and writes `robots.txt` and `sitemap.xml`. The sitemap is built from the pages that were actually prerendered, so it needs no second Firestore read and can never list a page that does not exist. It lists 9 pages: home, promo, six services and the privacy policy; `admin-app-privacy-policy` is excluded.
- A not-found page inside the shell (app bar and footer), `noindex`, for unknown URLs (catch-all route) and unknown service slugs (the loader's 404 reaches the root `ErrorBoundary`). The same boundary has a generic "something went wrong" state.
- `scripts/smoke.mjs`: the post-go-live check from the Cutover and rollback ticket.

Deviation from the plan, on purpose: the plan said `404.html` would be "the prerendered not-found page". It stays the SPA shell instead. The shell must boot the app and resolve the URL client-side, otherwise a service added to Firestore after the last build would show "not found" until the next rebuild. The not-found page is rendered by the client once the router knows the path is unknown. Consequence: a crawler that requests a truly unknown URL gets GitHub's 404 status (correct) with the shell as the body.

Verification: 35 e2e tests, 25 unit tests, `npm run check` clean, 49 of 49 visual regions unchanged. The Lighthouse SEO and accessibility scores the plan said to report were not run (no Lighthouse available in this environment); the JavaScript-off metadata assertions cover the SEO content.

Smoke script: 17 of 17 against the local build. Against today's production (still Vue) it fails 7 of 14, exactly on the things the migration changes (sitemap, robots, prerendered content, the app shell for unknown URLs, Firestore content in the new build). Cookiebot draws no banner for an automated browser, so the script checks that its script loads and initialises; **seeing the banner remains a manual step at cutover**.

## First CI run (PR "Migrate the website from Vue 2 to React 19")

Failed on the runner, passed locally: `SITE_URL` came from `.env`, which is git-ignored and so absent in CI, and `new URL(path, undefined)` threw while prerendering `/`. Fixed by giving `SITE_URL` (app and `scripts/postbuild.mjs`) the production default, with `VITE_SITE_URL` as an optional override. Lesson: a green local build proves nothing about files that are git-ignored; reproduce CI by building with them moved away.

## Cutover commit

Deleted `src/` (the Vue code, 26 files) and its ignore entries; README no longer says "migration in progress". Also brought `renovate.json` in line with the Deploy and CI decision, which had been missed in slice 1: `config:recommended`, and TypeScript capped below 6.1 until `typescript-eslint` supports 7. Pages source confirmed as "GitHub Actions" (`build_type: workflow`, custom domain `www.beaesthetic.it` kept).

## Redesign "Argilla" (branch `redesign/argilla`)

New look from the approved draft A: Fraunces + DM Sans (self-hosted via fontsource), cream/clay
palette, sticky header, arch hero, numbered service cards, promo panel, "Il centro" with the brand
logos, timetable plus dark contact card. Monday is now shown as closed (the old data said 14-19).
Kept from the current site: Firestore content, URLs, anchors for tests, Cookiebot, the lazy map embed.
`scripts/visual-compare.mjs` compares against the old Vue site and no longer applies.
