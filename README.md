# BeAesthetic website

Static site for beaesthetic.it: React 19, React Router 8 (framework mode, prerendered at build time),
Tailwind v4, TanStack Query, Firestore content. Hosted on GitHub Pages.

> Migrated from Vue 2 to React. The plan and every decision behind it are in
> [`docs/wayfinder/map.md`](docs/wayfinder/map.md).

## Develop

Needs Node 26 (`nvm use`, see `.nvmrc`).

```
npm install
npm run dev        # dev server
npm run build      # prerendered static site in build/client (needs network: reads Firestore)
npm run preview    # serve the build like GitHub Pages would
npm run check      # typecheck, lint, format check, unit tests
npm run test:e2e   # JavaScript-off prerender, SEO and not-found checks; run `npm run build` first
npm run test:visual -- shell home service promo   # screenshot diff against a reference site (see scripts/visual-targets.mjs)
node scripts/smoke.mjs [url] [--local]            # post-deploy smoke test (default: production)
```

`test:visual` and the smoke script need `npm run preview` running. `test:visual` was built to compare
against the old Vue site, which is gone after the cutover; it needs a reference deployment to be useful.

## Content

Services and promos live in Firestore (`website-services`, `website-promo`) and are read through
`app/content/`. Image paths in those documents point into `public/img/`, so that layout and its
filenames must not change.
