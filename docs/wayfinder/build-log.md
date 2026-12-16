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
