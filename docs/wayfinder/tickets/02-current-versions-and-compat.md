---
type: wayfinder:research
status: closed
blocked_by: []
assignee: petretiandrea
---
## Question
What are the current stable versions of React, Vite, TypeScript, React Router, Tailwind, shadcn/ui, TanStack Query, the Firebase modular SDK and Node LTS, from primary sources? Are there compatibility constraints between them? Which package replaces each of the current dependencies (Vuetify layout and components, `@yzfe` icons, `vue-custom-element`, `env-cmd`, `vue-cli-plugin-yaml`)?

## Resolution
Current stable (verified 2026-12-16): Node 26 LTS, React 19.3.1, Vite 8.4.4, TypeScript 7.0.2 (recommend `~6.0.2` because `typescript-eslint` doesn't support 7 yet), React Router 8.5.4, Tailwind 4.3.5, TanStack Query 5.108.7, Firebase 13.5.1. React Router 8 needs Node 22.22+ and React 19.2.7+, is ESM-only, and drops `react-router-dom`. Replacements: Vuetify becomes Tailwind and shadcn/ui, `@yzfe` icons become lucide-react, `vue-custom-element` and `env-cmd` are dropped, and the YAML plugin becomes `@modyfi/vite-plugin-yaml`. The CI Node 16.15.0 must be bumped. Full table and sources: [research/02-current-versions-and-compat.md](../research/02-current-versions-and-compat.md).
Open items: choose Radix or Base UI at `shadcn init`; confirm no host page uses the `vue-custom-element` registration.
