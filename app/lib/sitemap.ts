// No imports: scripts/postbuild.mjs loads this file directly with Node's type stripping.

/** Pages that are static files of their own and must not be listed (not part of the public site). */
const EXCLUDED = ['/admin-app-privacy-policy/']

/** Turns the prerendered `dir/index.html` files of a build into site paths, e.g. `/promo/`. */
export function pagesFromFiles(files: readonly string[]): string[] {
  return files
    .filter((file) => file === 'index.html' || file.endsWith('/index.html'))
    .map((file) => `/${file.slice(0, -'index.html'.length)}`)
    .filter((path) => !EXCLUDED.includes(path))
    .sort((a, b) => (a === '/' ? -1 : b === '/' ? 1 : a.localeCompare(b)))
}

const xmlEscape = (text: string) =>
  text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

export function sitemapXml(site: string, paths: readonly string[]): string {
  const urls = paths.map(
    (path) => `  <url><loc>${xmlEscape(new URL(path, site).toString())}</loc></url>`,
  )
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`
}

export const robotsTxt = (site: string) =>
  `User-agent: *\nAllow: /\n\nSitemap: ${new URL('/sitemap.xml', site).toString()}\n`
