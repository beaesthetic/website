---
type: wayfinder:research
status: closed
blocked_by: []
assignee: petretiandrea
---
## Question
Does the site need prerendering (static generation) for SEO and link previews, given that services and promos come from Firestore at runtime? Compare what a Vite SPA, a Vite prerender plugin or Vike, Next static export and Astro with React islands each do on GitHub Pages. Check the current Google guidance on JS-rendered content, and what the existing site already does (it is a client-rendered SPA today). Recommend one option.

## Resolution
Prerender at build time with React Router 7 framework mode (`ssr: false`, async `prerender` reading service slugs from Firestore). This keeps Vite, React 19, TypeScript and TanStack Query. A plain SPA would keep today's gaps: an empty HTML shell and no per-route meta or Open Graph tags. Details and sources: [research/01-prerender-seo-need.md](../research/01-prerender-seo-need.md).
Open items to verify later: the HTTP status of GitHub Pages' `404.html`, Firestore reads from a Node build (prototype), and stale prerendered data (keep the client refetch, consider a scheduled rebuild).
