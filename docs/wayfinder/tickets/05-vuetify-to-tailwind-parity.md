---
type: wayfinder:prototype
status: closed
blocked_by: [02-current-versions-and-compat]
assignee: petretiandrea
---
## Question
Can Tailwind v4 with shadcn/ui reproduce the Vuetify look closely enough? Prototype one representative section (the app bar plus a services section) and compare it side by side with the live Vue site. Decide how breakpoints, the navigation drawer, cards and spacing are mapped.

## Prototype notes
Prototype: `prototypes/tailwind-parity/` (see its README to run it). It renders the app bar, the mobile drawer and the services grid with real Firestore data, using Tailwind 4.3.5, Vite 8.4.4, React 19.3.1 and hand-written shadcn-style Button and Sheet components (Radix Dialog). Side-by-side screenshots against the live site were taken at 1440, 800 and 390px.

What I found:
- **Close match:** card x, width and height match the live site to the pixel at all three widths; header height (128px), title typography (24px, weight 300, 2.4px tracking, Montserrat) and the drawer (256px, logo, divider, list) match.
- **Breakpoints must be overridden:** Vuetify uses 600/960/1264/1904; Tailwind's defaults differ. Setting `--breakpoint-*` in `@theme` fixed this. The Vuetify container max-widths (900/1185/1785) need a small custom class.
- **Vuetify quirks to reproduce on purpose:** the dense row's −4px margin, the `row` margin that cancels the container padding on the app bar, and 12px extra column padding inside cards.
- **Deliberate deviation:** live uses `word-break: break-all`, so "TRATTAMENTI CORPO" breaks mid-word as "CORP / O" on a 390px phone. The prototype wraps at word boundaries.
- **Icons:** lucide's `Menu` looks thinner than the MDI one; `@mdi/js` (already a dependency) gives an identical icon. Icon set is a real choice.
- **Environment:** Vite 8 needs Node ≥22.12 and this machine defaults to 22.11, so local dev needs nvm Node 24. React Router 8 needs ≥22.22.
- **Not done:** the hero, partners, footer, promo and service-detail pages; the shadcn CLI was not used.
- **Side observation:** the Vue site only loads Montserrat 400 and 600 italic from Google Fonts, so weights 300 and bold are browser-synthesised. `public/fonts/` holds full Montserrat files, so React could self-host them for correct weights, which would change the look slightly.

## Resolution
The user reviewed the prototype and judged the parity good: Tailwind v4 with shadcn/ui reproduces the Vuetify look closely enough, so the approach is confirmed. Method to reuse: override `--breakpoint-*` in the Tailwind theme to Vuetify's 600/960/1264/1904, add a small container class (900/1185/1785), and keep a CSS variable for the 128px header. Fix the live site's mid-word title wrap by wrapping at word boundaries. Prototype: `prototypes/tailwind-parity/`, throwaway, not for main. Icon set and font self-hosting were asked but not answered, and moved to a new ticket.
