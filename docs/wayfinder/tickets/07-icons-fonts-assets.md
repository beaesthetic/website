---
type: wayfinder:grilling
status: closed
blocked_by: []
assignee: petretiandrea
---
## Question
Which icon set and font setup does the React app use? Icons: keep the MDI look through `@mdi/js` (identical to today, already a dependency) or switch to lucide (thinner, and the shadcn default). Fonts: keep loading Montserrat 400 and 600 italic from Google Fonts, so light and bold are browser-synthesised as today, or self-host the full Montserrat files already in `public/fonts/` for correct weights (slight visual change, no third-party request). Also settle image handling for Firestore-hosted thumbnails and the local `public/img` assets.

## Resolution
Facts found: only six MDI icons are used (`calendar-clock`, `instagram`, `menu`, `newspaper`, `phone`, `whatsapp`); the `@yzfe/svgicon` setup is dead code; there is no `@font-face` anywhere; fonts come from a Google Fonts link that loads only Montserrat 400 and 600 italic, so "light" titles render at 400 and bold is synthesised; Roboto is never loaded, so body text is the device's Roboto or system sans-serif; the 18 TTFs in `public/fonts/` (3.5 MB) are unused; Firestore stores paths into `public/img/`, so those paths and filenames are a contract with the data; `public/img/services` is 3.8 MB, with `solarium.jpg` at 930 KB; lucide does not include brand logos (to verify when implementing).

Decided with the user (all recommendations accepted):
- **Icons:** `@mdi/js` for the six icons, through one tiny `Icon` component, with tree-shaken imports. The shadcn components used get MDI icons too, so there is one icon set.
- **Dead weight left out:** `@yzfe/*`, `@mdi/font`, unused `src/assets/` files (`my-avatar.jpeg`, `logo.png`) and the unused TTFs in `public/fonts/`.
- **Montserrat:** self-hosted from `@fontsource-variable/montserrat` (one latin variable woff2, no third-party request, kept current by Renovate), with weights at parity with today's rendering: titles at 400, nav at bold. True 300 is a possible later one-line change.
- **Body font:** keep the stack `Roboto, system-ui, sans-serif` and load nothing for it.
- **Image paths:** `public/img/` keeps its layout and filenames exactly, because Firestore documents point at them.
- **Image weight:** oversized originals are recompressed once, in place, with the same paths, names and formats. Components add `loading="lazy"`, `decoding="async"` and explicit aspect ratios, with `fetchpriority="high"` on the hero. No new image build pipeline. Done in the home and service-page slices.
- **Logo:** use `be-aesthetic-fit.svg` only if it passes the screenshot check as identical; otherwise keep the PNG.

## Amendment (found while building slice 4)
The decision "weights at parity with today's rendering: titles at 400, nav at bold" assumed the live site's bold is the browser's synthesised bold. Measured, it is not: for every Montserrat element the Vue CSS marks bold, the live rendering matches a regular 400 weight best (7 elements probed; true 700 was the worst match for all of them, with 11% to 29% of text pixels differing). So parity means regular 400 everywhere. The app uses `font-normal` for all Montserrat text. A real bold is a design change for later, not part of the migration.
