---
label: wayfinder:map
---
# Map: Migrate the website from Vue 2 to React (current stack)

**Status: complete.** All tickets are closed and nothing is left in the fog. The way to the destination is clear.

## Destination

A locked migration plan: stack, UI approach, routes, data, deploy, and an ordered list of build slices. Someone can start building from it with nothing left to decide. This effort writes no React code.

## Notes

- Domain: small Italian marketing site for a beauty centre (beaesthetic.it). 3 routes (Home, `/services/:serviceName`, `/promo`), Firestore-backed services and promos, YAML-backed contacts, timetable, partners and nav.
- Current stack: Vue 2.7, Vuetify 2.7, Vuex, Vue Router 3 (history mode), Vue CLI 4, Firebase 9, GitHub Pages, Node 16.
- Standing preferences, agreed with the user:
  - Default target: Vite, React 19, TypeScript, React Router (framework mode, prerendered; see Decisions), Tailwind v4 with shadcn/ui, Montserrat kept, TanStack Query.
  - Visual fidelity: the migrated site looks the same. A redesign is out of scope.
  - Hosting: stay on GitHub Pages at beaesthetic.it. Modernise the workflow (current Node LTS, current action versions) and add a 404 fallback for history-mode routes.
  - Firestore: keep the same collections and Firebase project (shared). Use the modular SDK.
  - Legal pages: leave the static HTML and Markdown sync untouched.
  - Tracker: local Markdown, no GitHub issues, nothing pushed to the org repo without the user's say-so.
- Ticket types: `research` is AFK, `prototype`, `grilling` and `task` are HITL unless noted.

## Decisions so far

<!-- one line per closed ticket -->

- [Prerender SEO need](tickets/01-prerender-seo-need.md): prerender at build time with React Router 7 framework mode (`ssr: false`); a plain SPA is not enough. This replaces the Vite SPA default in Notes.
- [Current versions and compatibility](tickets/02-current-versions-and-compat.md): React 19.3, Vite 8, React Router 8 (framework mode needs Node 22.22+), Tailwind 4.3, Firebase 13, TypeScript `~6.0.2`; CI Node 16 must go. The prerender decision names React Router 7, so read it as React Router 8.
- [Routing and URL parity](tickets/03-routing-and-url-parity.md): URLs unchanged, real links, anchors kept with a header offset, a not-found page, per-route titles and meta, generated sitemap and robots.txt, no redirects.
- [Structure and state mapping](tickets/04-structure-and-state-mapping.md): React app replaces Vue in place; Firestore behind one `content` module (loaders at build, TanStack Query on the client, zod-parsed); sanitised `RichText`; YAML becomes typed TS; promo expiry fixed; header height as a CSS variable.
- [Vuetify to Tailwind parity](tickets/05-vuetify-to-tailwind-parity.md): the user judged the prototype's parity good, so Tailwind v4 with shadcn/ui is confirmed. Override Tailwind breakpoints to Vuetify's, keep a header-height CSS variable, wrap titles at word boundaries.
- [Build slices and verification](tickets/08-build-slices-and-verification.md): six slices, riskiest first, each a PR into `react-migration`; checked with a Playwright screenshot comparison against the live site, a JS-off SEO check and Vitest for the real logic.
- [Deploy and CI](tickets/06-deploy-and-ci.md): official Pages Actions deploy on Node 26, SHA-pinned actions, PR checks without deploy, build fails on empty Firestore, daily rebuild, `404.html` as SPA fallback (verify in slice 1), canonical `https://www.beaesthetic.it` with trailing slashes, Trivy unchanged, Renovate on `config:recommended`.
- [Cutover and rollback](tickets/09-cutover-and-rollback.md): one merge-commit PR from `react-migration` on a Sunday morning; switch Pages source to Actions just before merging; instant rollback by flipping the source back to the untouched `gh-pages` branch (kept 30 days); Vue project deleted, legal files kept, Cookiebot carried into the shell slice; post-live smoke script.
- [Icons, fonts and assets](tickets/07-icons-fonts-assets.md): `@mdi/js` for the six icons, self-hosted variable Montserrat at today's rendered weights, body font stack unchanged, `public/img` paths frozen (Firestore references them), oversized images recompressed in place, SVG logo only if identical, dead dependencies and assets dropped.
- [Lint, format and type-check tooling](tickets/10-lint-format-tooling.md): ESLint 10 flat config with typescript-eslint, react-hooks and jsx-a11y plus Prettier; TypeScript `~6.0.2` strict; a `check` script for CI; no pre-commit hooks; npm and Node 26.

## Not yet specified


## Out of scope

- Redesign or new features.
- Changing the Firestore schema or the shared Firebase project.
- The legal documents sync (privacy-policy pages).
