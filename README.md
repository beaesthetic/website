# BeAesthetic website

Static site for beaesthetic.it: React 19, React Router 8 (framework mode, prerendered at build time),
Tailwind v4, TanStack Query, Firestore content. Hosted on GitHub Pages.

> Migration from Vue 2 in progress on `react-migration`. The plan and every decision behind it are
> in [`docs/wayfinder/map.md`](docs/wayfinder/map.md). `src/` is the old Vue code, kept only as a
> porting reference until the cutover PR removes it.

## Develop

Needs Node 26 (`nvm use`, see `.nvmrc`).

```
npm install
npm run dev        # dev server
npm run build      # prerendered static site in build/client (needs network: reads Firestore)
npm run preview    # serve the build like GitHub Pages would
npm run check      # typecheck, lint, format check, unit tests
npm run test:e2e   # JavaScript-off prerender, SEO and not-found checks; run `npm run build` first
npm run test:visual -- shell home service promo   # screenshot diff against the live Vue site
node scripts/smoke.mjs [url] [--local]            # post-deploy smoke test (default: production)
```

`test:visual` and the smoke script need `npm run preview` running (and, for `test:visual`, the live
Vue site still deployed as the reference).

## Content

Services and promos live in Firestore (`website-services`, `website-promo`) and are read through
`app/content/`. Image paths in those documents point into `public/img/`, so that layout and its
filenames must not change.
