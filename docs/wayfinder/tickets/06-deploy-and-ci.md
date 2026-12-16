---
type: wayfinder:grilling
status: closed
blocked_by: [01-prerender-seo-need, 03-routing-and-url-parity]
assignee: petretiandrea
---
## Question
What does the new build and deploy pipeline look like? Cover the GitHub Pages workflow (current Node LTS, current action versions, PR builds), the 404 or prerender output, the CNAME, the Trivy workflow, and the Renovate config.

Also settle, from the routing decisions: the canonical trailing-slash form GitHub Pages serves for prerendered routes (check with `curl -I`), `404.html` output and its HTTP status, and generating `sitemap.xml` and `robots.txt` at build.

## Resolution
Facts found: live deep links (`/promo`, `/services/xyz`) return GitHub's own 404 page with HTTP 404, since `gh-pages` has no `404.html`; Pages 301-redirects `/x` to `/x/`; the custom domain is `www.beaesthetic.it` (apex redirects), while `.env-cmdrc` wrongly points at the apex; the current deploy pushes `gh-pages` with `JamesIves/github-pages-deploy-action@4.1.5` on Node 16.15.

Decided with the user (all recommendations accepted):
- **Deploy mechanism:** official Pages flow (`actions/upload-pages-artifact` + `actions/deploy-pages`) replaces the `gh-pages` branch push. This needs the Pages source switched to "GitHub Actions" in repo settings once; that step belongs to the cutover ticket.
- **Node:** CI uses Node 26 (Active LTS) from a committed `.nvmrc`, with `engines` set to `>=24`.
- **Hygiene:** actions pinned to commit SHAs (as `trivy.yml` does), `npm ci` with npm cache, least-privilege `permissions`, Renovate keeps pins current.
- **PR checks:** typecheck, lint, unit tests, prerendered build and the JS-off check run on every PR; deploy only on pushes to `main`. The live-site screenshot comparison runs locally and from a manual `workflow_dispatch` job, not as a required check.
- **Firestore at build time:** the build fails and does not deploy if the prerender read fails or returns zero services. A daily scheduled rebuild plus a manual trigger keeps prerendered HTML fresh. The client refetch keeps visitors current.
- **New slugs:** `404.html` is the app's SPA fallback, resolving the path client-side and showing the not-found page only for unknown slugs (Pages still sends status 404). Slice 1 must verify that React Router framework mode emits a usable SPA fallback.
- **Canonical:** host `https://www.beaesthetic.it` (`VITE_SITE_URL`), with trailing slashes on canonical tags and the sitemap (`/promo/`, `/services/x/`); both forms resolve via the Pages redirect. This settles the trailing-slash question from the routing ticket.
- **Trivy and Renovate:** Trivy stays as it is. Renovate moves to `config:recommended`, keeping the schedule and grouping, and caps TypeScript at `~6.0` until `typescript-eslint` supports 7.
