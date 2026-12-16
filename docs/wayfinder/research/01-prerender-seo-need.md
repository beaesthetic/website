# Research 01: Does the site need prerendering for SEO and link previews?

Ticket: `docs/wayfinder/tickets/01-prerender-seo-need.md`
Date: 2026-12-16

## Short answer

Google can index a client-rendered SPA, so prerendering is not strictly required for Google. It is still worth doing here. It is cheap, and it fixes link previews, which a client-rendered SPA cannot do. Recommended: keep the Vite + React 19 + React Router 7 default and turn on React Router 7 build-time prerendering (`ssr: false` plus an async `prerender` function that reads the service slugs from Firestore). Details are at the end.

## 1. What the current site does (repo facts)

- `public/index.html` is an empty shell: `<title>BeAesthetic</title>`, `<div id="app"></div>`, and a `<noscript>` warning. There is no meta description, no Open Graph tags and no canonical link.
- `public` has no `robots.txt` or `sitemap.xml`, and git tracks none.
- The router is Vue Router 3 in history mode with three routes: `/`, `/services/:serviceName` and `/promo/`. `router.afterEach` sets `document.title` at runtime, but no route defines `meta.title`, so the title is always "BeAesthetic".
- `src/store/website-content.js` reads the Firestore collections `website-services` and `website-promo` with `getDocs` in the browser.
- The deploy builds with `vue-cli-service build` and pushes `dist` to the `gh-pages` branch (`.github/workflows/pages.yml`).
- The nav uses hash links such as `/#services` and `/#timetables`.

Today, a crawler or link-preview bot that does not run JavaScript sees only an empty page titled "BeAesthetic". The same is true of the HTML on first fetch for Google. Service names, descriptions and prices exist only after the Firestore fetch.

## 2. Google guidance on JS-rendered content

Source: Google Search Central, "JavaScript SEO basics"
https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics

- Google renders JavaScript with an evergreen Chromium. Pages go into a crawl queue and then a render queue. The page "may stay on this queue for a few seconds, but it can take longer than that."
- App-shell sites are called out. If the content "isn't visible in the rendered HTML, Google won't be able to index it." Content fetched after load is fine if the render sees it, but it depends on rendering succeeding.
- The doc says: "server-side or pre-rendering is still a great idea" because it speeds up the site for users and crawlers, and "not all bots can run JavaScript."
- Client-side routing makes proper HTTP status codes hard. Unknown URLs can become soft 404s. Google's workarounds are a redirect to a URL that really returns 404, or a JS-added `noindex`.
- JS can set the title, meta description, canonical and robots tags. But "the best way to set the canonical URL is to use HTML." JS changes to `noindex` may not be honoured.
- Routing should use the History API and real `<a href>` links, not fragments. The current site already uses history mode.

Source: Google, "Dynamic rendering as a workaround"
https://developers.google.com/search/docs/crawling-indexing/javascript/dynamic-rendering
- "Dynamic rendering was a workaround and not a long-term solution." Google recommends "server-side rendering, static rendering, or hydration." This rules out bot-detection middleware as an option.

Source: Google, "Sitemaps overview"
https://developers.google.com/search/docs/crawling-indexing/sitemaps/overview
- A site of about 500 pages or fewer that is "comprehensively linked internally" may not need a sitemap. A sitemap still helps in most cases, and Google finds most pages through links.

Reading: Google's own docs support "SPA is indexable, prerender is better". They do not say prerender is mandatory. The weak points of the current site are the single static title and description, the missing per-route metadata, and the soft-404 behaviour.

## 3. Link previews

Source: Meta, "Sharing for Webmasters"
https://developers.facebook.com/docs/sharing/webmasters/
- The preview is built from `og:*` meta tags (for example `og:title`, `og:image`). Without them, the crawler guesses the title, description and image. The doc does not say whether the scraper runs JavaScript.

I did not find a first-party statement that Meta, WhatsApp, Slack or Telegram scrapers execute JS. Their docs only describe reading the tags. Treat it as unverified, but the safe design is to put `og:*` tags in the static HTML of each URL. A SPA cannot give per-route tags in static HTML, because every URL serves the same shell. Prerendering can.

## 4. Hosting constraint: GitHub Pages

Source: GitHub Docs, "Creating a custom 404 page for your GitHub Pages site"
https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-custom-404-page-for-your-github-pages-site
- A `404.html` at the publishing root is shown for nonexistent pages. The doc does not state the HTTP status and does not mention SPAs. GitHub Pages has no rewrite rules (the docs list no such feature), so history-mode deep links such as `/services/foo` only work if a real file exists at that path or `404.html` boots the app.
- Consequence: a pure SPA on Pages answers deep links with a 404 status plus the `404.html` shell. This is the usual cause of soft-404 and indexing problems. Prerendered files (`services/foo/index.html` or `services/foo.html`) are served with 200. I could not confirm the 404 status code from GitHub docs, so verify it with `curl -I` against the live site before relying on it.

## 5. Options compared

| Option | What it does | Fit on GitHub Pages |
|---|---|---|
| Plain Vite SPA | Vite ships an empty shell and the browser does all rendering. Vite documents SSR and pre-rendering as something you build on its SSR API ("a low-level API meant for library and framework authors"): https://vite.dev/guide/ssr | Works with a `404.html` copy of `index.html`. Same weaknesses as today: one static title, no per-route `og:*`, 404 status for deep links. |
| Vite + prerender via React Router 7 framework mode | `ssr: false` plus `prerender` writes `[url].html` per path at build time. The `prerender` option can be an async function that returns extra paths (for example slugs from a CMS). Loaders run at build time for prerendered routes. It also writes an SPA fallback file (`__spa-fallback.html`), and the host "must serve the fallback file for any path that otherwise would 404". Source: https://reactrouter.com/how-to/pre-rendering | Static output only. Pages can use a copy of the fallback as `404.html`. Fits the agreed stack (React Router 7). |
| Vike | Pre-rendering "means to render the HTML of pages at build-time (when running `vike build`)". For SPA, "the common practice is to set `ssr: false` together with `prerender: true`". Parameterised routes need `onBeforePrerenderStart()` to list URLs. It names GitHub Pages as a static host. Source: https://vike.dev/pre-rendering | Works, but replaces React Router with Vike's own routing and adds a framework. It conflicts with the standing React Router 7 preference. |
| Next.js static export | `output: 'export'` generates one HTML file per route, with Server Components run at build. Dynamic routes need `generateStaticParams()`. No rewrites, redirects, headers or default image optimisation. Output includes `out/404.html`. Source: https://nextjs.org/docs/app/guides/static-exports | Works, with an official GitHub Pages template. It moves the whole app to a different framework and router for a three-route site. |
| Astro with React islands | Renders most of a page to static HTML and hydrates only `client:*` islands. React is a supported integration. Dynamic routes in static mode need `getStaticPaths()` because "all routes must be determined at build time". Sources: https://docs.astro.build/en/concepts/islands/, https://docs.astro.build/en/guides/routing/, https://docs.astro.build/en/guides/deploy/github/ | Best static HTML and smallest JS, and GitHub Pages is a documented target. But the site would be rebuilt as an Astro project with islands, which does not match the "Vite SPA + React Router 7 + TanStack Query" standing preference. |

## 6. Data caveat: Firestore at build time

The services and promos live in Firestore (`website-services`, `website-promo`) and the site already reads them without sign-in from the browser. Prerendering fixes the content at build time, so there are two consequences.

1. The build needs Firestore read access. The web SDK should work in Node using the same config and rules as the browser. This is an inference, not checked against Firebase docs, so confirm it in the prototype.
2. Published HTML goes stale when the data changes. Options: keep the client-side fetch as the live source (TanStack Query with the prerendered data as the first paint), and/or add a scheduled or manual rebuild of the Pages workflow. Hydrating from the prerendered HTML and refetching keeps the page correct for users.

## 7. Recommendation

Prerender at build time with React Router 7 (`ssr: false` plus an async `prerender` function).

- Why prerender: Google's docs say pre-rendering is "still a great idea", and per-route titles, descriptions and `og:*` tags in static HTML are the only way to get correct link previews on a static host. The current site has none of these.
- Why this option: it keeps the agreed stack (Vite, React 19, React Router 7, TanStack Query) with no new framework. The `prerender` function takes slugs from Firestore at build time for `/services/:serviceName`. Prerendered files get 200 status on GitHub Pages, and the fallback file doubles as `404.html` for anything not prerendered.
- Why not the others: Vike and Next replace the router, and Astro replaces the app architecture, for a three-route site. A plain SPA leaves the link-preview and soft-404 problems. Dynamic rendering is rejected by Google.
- Also do: add `robots.txt` and `sitemap.xml` (cheap and recommended), put the canonical link in static HTML, and rebuild on a schedule or on data change.

Open items for later tickets or the prototype:
- Verify the Firestore read from a Node build with the existing rules.
- Verify with `curl -I` what status GitHub Pages returns for the fallback.
- Check how React Router 7 prerendering interacts with the `/#hash` nav and the Montserrat/Tailwind setup (not covered here).
