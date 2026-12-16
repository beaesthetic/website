# 02 - Current versions and compatibility for the React migration

Ticket: `docs/wayfinder/tickets/02-current-versions-and-compat.md`
Verified: 2026-12-16, live against the npm registry (`registry.npmjs.org`), nodejs.org `dist/index.json`, endoflife.date, and first-party release notes/docs. Version numbers are the `latest` dist-tag unless noted.

## 1. Current stable versions

| Tool | Latest stable | Published | Engines / key peer constraints | Source |
|---|---|---|---|---|
| Node.js LTS | **26.15.0 "Lithium"** (Active LTS since 2026-10-28, EOL 2029-04-30). Also 24.24.0 "Krypton" (maintenance, EOL 2028-04-30), 22.24.0 "Jod" (maintenance, EOL 2027-04-30) | 2026-12-07 | n/a | nodejs.org/dist/index.json; endoflife.date/api/nodejs.json |
| React / react-dom | **19.3.1** (19.3 announced 2026-09-09) | npm | react-dom peers `react ^19.3.1` | npm `react`, `react-dom`; react.dev/versions |
| Vite | **8.4.4** | 2026-12-15 | Node `^20.19.0 \|\| >=22.12.0`; bundles rolldown (`~1.5.0`) | npm `vite` |
| TypeScript | **7.0.2** (native-compiler line; `tsc` bin shipped via per-platform `@typescript/typescript-*` optional deps). Last 6.x: 6.0.2 (2026-03-23). 7.1.1-rc and 7.1.0-beta exist as prerelease tags | 2026-07-08 | Node `>=16.20.0` | npm `typescript` |
| React Router | **8.5.4** (`react-router`). 7.x line still maintained: 7.18.8 | npm | Node `>=22.22.0`; peers `react >=19.2.7`, `react-dom >=19.2.7`, `@types/react >=19.2.0` | npm `react-router`; react-router CHANGELOG v8.0.0 |
| Tailwind CSS | **4.3.5** (`tailwindcss`, `@tailwindcss/vite`); v3 LTS still tagged 3.4.19 | 2026-11-06 | `@tailwindcss/vite` peers `vite ^5.2 \|\| ^6 \|\| ^7 \|\| ^8` | npm `tailwindcss`, `@tailwindcss/vite` |
| shadcn/ui | CLI `shadcn` **4.24.1** (it is a copy-in component CLI, not a runtime dependency) | 2026-12-04 | Node `>=20.18.1` | npm `shadcn`; ui.shadcn.com/docs/installation/vite |
| TanStack Query | **5.108.7** (`@tanstack/react-query`) | 2026-12-08 | peers `react ^18 \|\| ^19` | npm `@tanstack/react-query` |
| Firebase JS SDK (modular) | **13.5.1** (`firebase`; 13.0.0 shipped 2026-10-07) | 2026-12-14 | no `engines` field | npm `firebase`; firebase.google.com/support/release-notes/js |
| `@vitejs/plugin-react` | **6.3.1** | npm | peer `vite ^8.0.0`; Node `^20.19.0 \|\| >=22.12.0` | npm `@vitejs/plugin-react` |
| Also relevant: `@types/react` 19.3.4, `@types/node` 26.6.12, `vitest` 5.1.2, `eslint` 10.17.0, `typescript-eslint` 8.76.0 | | | see section 2 | npm |

## 2. Compatibility constraints

1. **React Router 8 raises the floor.** v8.0.0 requires Node >=22.22.0 and React >=19.2.7, is ESM-only, and **removes the `react-router-dom` package** (import everything from `react-router`; `RouterProvider` from `react-router/dom`). The old `react-router-dom` still resolves on npm at 7.18.8, so tutorials and AI-suggested imports will be wrong for v8. (Source: react-router `packages/react-router/CHANGELOG.md`, v8.0.0.) For a small SPA, either v7.18.8 or v8.5.4 works; v8 is the current line and has no extra cost on a fresh project.
2. **`@vitejs/plugin-react` 6 only works with Vite 8** (peer `vite ^8.0.0`). Vite 8 requires Node `^20.19.0 || >=22.12.0`. Use them as a pair. `@tailwindcss/vite` 4.3.5 supports Vite 5 to 8, so it is not the limiting plugin.
3. **TypeScript 7 is outside typescript-eslint's declared range.** `typescript-eslint@8.76.0` peers `typescript >=4.8.4 <6.1.0` (also `eslint ^8.57 || ^9 || ^10`). If type-aware linting is wanted, pin `typescript@~6.0` until typescript-eslint widens its range, or use TS 7 for `tsc --noEmit` only. This is my inference from the peer range; I did not run an install to confirm the actual failure mode.
4. **Node version.** The highest floor among the chosen tools is React Router 8 at 22.22.0 (Vitest 5 needs `^22.12 || ^24 || >=26`; `i18next` 27 needs >=22). Any currently supported LTS line meets it: 22.24, 24.24, 26.15. Node 26 is the Active LTS today.
5. **Current CI is on Node 16.15.0** (`.github/workflows/pages.yml`, `actions/setup-node@v3`). Node 16 fails every engine floor above. The workflow needs a Node bump as part of the migration.
6. **shadcn/ui and Tailwind.** The shadcn Vite guide installs `tailwindcss` plus `@tailwindcss/vite`, uses `@import "tailwindcss";` in `src/index.css`, needs `@types/node`, and requires the `@/*` path alias in both `tsconfig.json` and `tsconfig.app.json` (plus `resolve.alias` in `vite.config.ts`). The guide does not pin a Tailwind or TypeScript version. shadcn's changelog lists "Base UI as the Default" (June 2026), with Radix and React Aria still offered, so a fresh `shadcn init` may generate Base UI based components (`@base-ui/react` 1.9.0) rather than Radix. I did not retrieve the changelog entry body (the page 404'd), so choose the primitive library explicitly when running `init`.
7. **Firebase 13 breaking changes are in AI Logic only** (`VertexAIBackend` removed, `Part` refactor, etc., per the 13.0.0 release notes). The site imports only `firebase/app` and `firebase/firestore`, so the 9.x to 13.x jump has no AI Logic impact. Firestore 13.0.0 notes list additions only (BSON types, `Temporal` declaration). The 10, 11, 12 majors were skipped by this repo and are not reviewed here; run the app against 13 and read the release notes for 10.0.0, 11.0.0 and 12.0.0 if anything misbehaves.
8. **TanStack Query 5** supports React 18 and 19, no conflict. Note it is arguably unnecessary here (see section 4).
9. **Sass.** `sass` 1.109.0 requires Node >=20.19.0. It is only needed if Sass is kept; Tailwind removes the need.

## 3. Dependency replacement table

Current usage was taken from the repo: `<v-*>` tags in `src/**` (v-col, v-row, v-container, v-img, v-icon, v-card, v-btn, v-list, v-app-bar, v-navigation-drawer, v-menu, v-footer, v-hover, v-slide-group, etc.), `src/main.js` (VueCustomElement, VueSvgIcon), `import ... from '@/data/*.yml'` in 5 files, and `package.json`.

| Current dependency | What it does here | Replacement | Version | Notes |
|---|---|---|---|---|
| `vue`, `vue-router`, `vuex` | framework, routing, state | `react` + `react-dom`, `react-router`, React state (`useState`/context) | 19.3.1, 8.5.4 | Vuex store is small; Zustand 5.1.0 or Redux Toolkit 2.16.0 are options but likely overkill |
| `vuetify` 2.7.1: `v-app`, `v-main`, `v-container`, `v-row`, `v-col`, `v-layout`, `v-spacer`, `v-divider` | layout and grid | Tailwind utility classes (`container`, `grid`, `flex`, `gap-*`, `border-t`), plain semantic HTML | tailwindcss 4.3.5 | No component library needed for layout. Vuetify itself is Vue-only (current Vuetify 4.4.1 peers `vue ^3.5`), so it has no React port |
| `vuetify`: `v-card*`, `v-btn`, `v-list*`, `v-footer`, `v-app-bar`, `v-img`, `v-hover` | components | shadcn/ui `card`, `button`, `item`/plain lists, `<footer>`/`<header>`, `<img loading="lazy">`, Tailwind `hover:` variants | shadcn CLI 4.24.1 | `v-img` has no direct shadcn equivalent; use `<img>` with `aspect-*`/`object-cover` |
| `vuetify`: `v-menu`, `v-navigation-drawer` | dropdown, mobile drawer | shadcn `dropdown-menu` (or `popover`), shadcn `sheet` | shadcn CLI 4.24.1 | Built on Radix or Base UI depending on the init choice |
| `vuetify`: `v-slide-group` / `v-slide-item` | horizontal scroller | CSS scroll-snap (`overflow-x-auto snap-x`) or shadcn `carousel` (Embla) | | |
| `@mdi/font` 5.9.55, `@mdi/js` 6.9.96 | Material Design Icons | `@mdi/js` (7.4.47) with `@mdi/react` (1.6.1), or `lucide-react` (1.93.0, the shadcn default icon set) | | Brand icons (GitHub, LinkedIn etc.) are present in MDI but lucide dropped brand icons from time to time; check each icon used before committing to lucide only |
| `@yzfe/svgicon` 1.1.0, `@yzfe/vue-svgicon` 4.0.3, `@yzfe/svgicon-loader`, `@yzfe/vue-cli-plugin-svgicon` | Vue SVG icon component and webpack loader | `vite-plugin-svgr` (5.2.0) to import `.svg` as React components, or `lucide-react` / `@mdi/react` as above | | `@yzfe/vue-svgicon` peers Vue; not usable in React. Latest `@yzfe/svgicon` is 1.2.2 (framework agnostic core) but it has no React wrapper in the packages checked |
| `vue-custom-element` 3.3.0 | `Vue.use(VueCustomElement)` in `src/main.js`; no `Vue.customElement(...)` call was found in `src/` | **Drop it.** If web components are needed later, write a React-rendered custom element by hand with `customElements.define` and `createRoot` | n/a | Latest release is still 3.3.0 and Vue-only. Confirm no host page relies on a custom element tag before deleting |
| `env-cmd` 10.1.0 | env file loader | **Drop it.** Vite loads `.env`, `.env.production` etc. natively; read `import.meta.env.VITE_*` | vite 8.4.4 | `env-cmd` is not referenced in any `package.json` script. The `VUE_APP_` prefix becomes `VITE_` (grep found no `VUE_APP_` use in `src` or the Pages workflow, so likely nothing to rename; firebase config may be hard coded). If a CLI loader is still wanted, `env-cmd` 11.0.0 needs Node >=20.10 |
| `vue-cli-plugin-yaml` 1.0.2 | lets webpack `import x from '@/data/*.yml'` (5 files) | `@modyfi/vite-plugin-yaml` 1.1.1 (peer `vite >=3.2.7`), or `@rollup/plugin-yaml` 5.1.0, or convert YAML to JSON/TS at build time | | Both plugins give default and named exports. The current code uses both `import * as x` and `import x`; with the Vite plugin prefer default import and add a `declare module '*.yml'` type |
| `@vue/cli-service`, `@vue/cli-plugin-babel`, `@vue/cli-plugin-eslint`, `babel-eslint`, `eslint-plugin-vue`, `vue-template-compiler`, `html-loader`, `core-js`, `fibers`, `sass-loader`, `deepmerge` | Vue CLI 4 toolchain | `vite` 8.4.4 + `@vitejs/plugin-react` 6.3.1, `eslint` 10.17.0 + `typescript-eslint` 8.76.0 + `eslint-plugin-react-hooks`; Sass not needed with Tailwind | | `fibers` is long dead and breaks on modern Node; its removal is itself a win. `core-js` and Babel polyfilling are not needed given modern browserslist; Vite's default target covers evergreen browsers |
| `firebase` ^9.23.0 | Firestore (`firebase/app`, `firebase/firestore`) | `firebase` 13.5.1, same modular imports | 13.5.1 | Code already uses the modular API, so the upgrade is a version bump. If Firestore reads are only for static-ish content, TanStack Query 5.108.7 can wrap them; optional |
| `renovate.json`, `.github/workflows/pages.yml` | tooling | Keep; update Node from 16.15.0 and build output dir (`dist` stays the Vite default) | | GitHub Pages with a SPA needs a 404 fallback or `HashRouter` if deep links are used |

## 4. Recommendation

Target stack (all versions are the verified `latest` on 2026-12-16):

- **Node 26 (Active LTS)** for local dev and CI; document a floor of 22.22 in `engines` since React Router 8 requires it. Node 24 is an acceptable alternative.
- **Vite 8.4.4 + `@vitejs/plugin-react` 6.3.1** (must be paired).
- **React 19.3.1 + React Router 8.5.4** (`react-router`, no `react-router-dom`; BrowserRouter or `createBrowserRouter` in data/declarative mode, not framework mode, since this is a static GitHub Pages SPA).
- **Tailwind 4.3.5 via `@tailwindcss/vite`** and **shadcn/ui** (CLI 4.24.1) for the handful of components needed (card, button, sheet, dropdown-menu). Decide Radix vs Base UI explicitly at `init`.
- **TypeScript:** use 7.0.2 only if you skip typescript-eslint's type-aware rules; otherwise pin `~6.0.2` until typescript-eslint supports 7. Given the lint toolchain is part of the migration, **6.0.x is the lower-risk default**, with a note to revisit.
- **Firebase 13.5.1**, same modular `firebase/app` + `firebase/firestore` imports (no AI Logic usage, so the 13.0.0 breaking changes do not apply).
- **TanStack Query 5.108.7: optional.** The site reads a few Firestore documents and static YAML; add it only if loading/caching/refetch states become real requirements.
- **YAML:** `@modyfi/vite-plugin-yaml`. **Icons:** `lucide-react` plus `@mdi/js`/`@mdi/react` for brand icons, with `vite-plugin-svgr` only if custom SVGs are kept. **Drop:** `env-cmd`, `vue-custom-element`, `fibers`, Sass, Babel/core-js, Vuex (replace with React state).
- First migration step in CI: change `node-version` from `16.15.0` to `26` (or `lts/*`) and bump `actions/setup-node` accordingly.

## 5. Open items and limits of this research

- Not verified by installation: the real behaviour of typescript-eslint against TS 7, and the Radix vs Base UI default in `shadcn init` (changelog entry page returned 404; only the headline "Base UI as the Default, June 2026" was seen on the changelog index).
- Firebase release notes for 10.x, 11.x, 12.x were not read; only 13.0.0 was.
- Whether any consumer embeds the site as a custom element is unknown from the code alone.
- I did not retrieve react.dev's 19.3 blog post body; the 19.3 date comes from `react.dev/versions`.

## Sources

- npm registry: `https://registry.npmjs.org/<package>` (react, react-dom, vite, typescript, typescript-eslint, react-router, react-router-dom, tailwindcss, @tailwindcss/vite, shadcn, @tanstack/react-query, firebase, @vitejs/plugin-react, vue-custom-element, env-cmd, @modyfi/vite-plugin-yaml, @rollup/plugin-yaml, vite-plugin-svgr, lucide-react, @mdi/js, @mdi/react, @yzfe/*, vuetify)
- Node.js release index: `https://nodejs.org/dist/index.json`; support schedule: `https://endoflife.date/api/nodejs.json`
- React versions: `https://react.dev/versions`
- React Router changelog: `https://github.com/remix-run/react-router/blob/main/packages/react-router/CHANGELOG.md`
- Firebase JS SDK release notes: `https://firebase.google.com/support/release-notes/js`
- shadcn/ui Vite installation: `https://ui.shadcn.com/docs/installation/vite`; changelog index: `https://ui.shadcn.com/docs/changelog`
- Repo files read: `package.json`, `.github/workflows/pages.yml`, `vue.config.js`, `src/main.js`, `src/**` grep for `<v-*>`, firebase imports, `.yml` imports
