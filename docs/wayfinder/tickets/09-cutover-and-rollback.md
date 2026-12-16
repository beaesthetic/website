---
type: wayfinder:grilling
status: closed
blocked_by: [06-deploy-and-ci, 08-build-slices-and-verification]
assignee: petretiandrea
---
## Question
How and when does the React build replace the Vue build on `main` and at beaesthetic.it? Cover the merge from `react-migration`, when the old Vue code and its dependencies are deleted, how the `gh-pages` deploy switches over, the rollback plan if something is wrong after deploy, and how the site is checked right after it goes live.

## Resolution
Facts found: `main` has no branch protection; the repo is public; the only other PRs are automated legal-document syncs that rewrite `public/legal/*.md`; `gh-pages` holds the last Vue build; `public/index.html` loads the Cookiebot consent script (blocking mode auto); the timetable shows Sunday closed.

Decided with the user (all recommendations accepted):
- **Landing:** the six slices merge to `main` as one PR from `react-migration` with a normal merge commit (no squash), so cutover is a single commit that `git revert -m 1` can undo. `main` stays Vue until then.
- **Pre-cutover checks:** no staging host. Run the checks against a local production preview (`npm run build && npm run preview`) and run the manual screenshot job against the live Vue site.
- **The switch, on a Sunday morning:** (1) merge pending Renovate and legal-sync PRs into `main`, then merge `main` into `react-migration`; (2) the user switches the Pages source to "GitHub Actions" in repo settings; (3) merge the PR, and the workflow builds and deploys. Downtime is a few minutes between steps 2 and 3.
- **Rollback:** leave the `gh-pages` branch untouched. To roll back, the user switches the Pages source back to "Deploy from branch: gh-pages", which serves the last Vue build at once; then revert the merge commit on `main`. Keep `gh-pages` for 30 days after cutover, then it can be deleted.
- **Deletions and carry-over:** the cutover PR deletes the Vue project (`src/`, `vue.config.js`, `babel.config.js`, `.vue-svgicon.config.js`, `.env-cmdrc`, `sizes.txt`, Vue dependencies) and rewrites the README. It keeps `public/legal/`, `public/privacy-policy/`, `public/admin-app-privacy-policy/`, `legal-page.js` and `legal-page.css` untouched. The Cookiebot script goes in the React root document, and slice 2 (the shell) must include it.
- **Post-live smoke script:** checks that each route returns 200 with prerendered content, both legal pages return 200, `sitemap.xml` and `robots.txt` exist on the canonical `www` host, the HTTPS certificate is valid for `www.beaesthetic.it` and the apex, the Cookiebot banner appears, and Firestore content shows in the browser. If any check fails in the first 24 hours, the user decides on rollback.
