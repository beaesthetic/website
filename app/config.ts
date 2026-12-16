/**
 * Canonical origin used for canonical links and the sitemap (the Pages custom domain is www).
 * `.env` is git-ignored, so the production value lives here; `VITE_SITE_URL` can override it.
 */
export const SITE_URL = import.meta.env.VITE_SITE_URL ?? 'https://www.beaesthetic.it'
