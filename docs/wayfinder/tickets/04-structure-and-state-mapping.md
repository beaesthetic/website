---
type: wayfinder:grilling
status: closed
blocked_by: [02-current-versions-and-compat]
assignee: petretiandrea
---
## Question
What is the target project structure, and how does each Vue piece map across? Vuex becomes TanStack Query hooks, YAML data becomes typed modules, and each component and view gets a React counterpart. Settle the folder layout, the typing of Firestore documents, and the env and config approach (`.env-cmdrc` to Vite env).

## Resolution
Decided with the user (all recommendations accepted):
- **Layout:** the React app replaces the Vue project in place, on a migration branch, using the standard React Router framework-mode structure: `app/routes/` (home, service, promo, not-found), `app/components/ui/` (shadcn) and `app/components/`, `app/sections/`, `app/content/` (Firestore access, schemas, query hooks), `app/data/` (static TS modules). Git history keeps the Vue code.
- **Data flow:** one `content` module holds the Firestore reads. Route `loader`s call it at build time to prerender. On the client, TanStack Query hooks (`useServices`, `usePromos`) reuse it and are seeded from loader data. This replaces Vuex.
- **Typing:** zod schemas at the boundary; Timestamps become `Date`; malformed documents are skipped with a logged warning.
- **HTML from Firestore:** rendered only through one `RichText` component that sanitises first, using an isomorphic sanitiser that works in the Node prerender.
- **Static data:** the four YAML files become typed TS modules, with no YAML plugin. Contact icons become keys (`phone`, `instagram`, `whatsapp`) mapped to lucide icons. The nav list holds the anchor targets.
- **Config:** the Firebase web config stays in a typed module. The only env variable is `VITE_SITE_URL`, used for canonical links and the sitemap, replacing `.env-cmdrc`.
- **Promo expiry:** "active" means no `expiryDate`, or one in the future. The promo page lists active promos only, and the home banner shows the latest active one. This is a deliberate small behaviour change that fixes today's Timestamp-vs-Date comparison.
- **Fixed header:** the DOM-measuring `mounted()` hacks become one CSS variable for header height, shared by page content and the anchor scroll offset.
