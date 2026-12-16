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
