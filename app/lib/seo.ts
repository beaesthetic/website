import { SITE_URL } from '~/config'

/** Absolute canonical URL. Pages are prerendered as `dir/index.html`, so paths end with a slash. */
export function canonicalUrl(path: string, site: string = SITE_URL): string {
  const clean = path.startsWith('/') ? path : `/${path}`
  return new URL(clean.endsWith('/') ? clean : `${clean}/`, site).toString()
}

const entities: Record<string, string> = {
  '&amp;': '&',
  '&lt;': '<',
  '&gt;': '>',
  '&quot;': '"',
  '&#39;': "'",
  '&nbsp;': ' ',
}

/** HTML from Firestore as one line of plain text, cut at a word boundary for a meta description. */
export function plainText(html: string, max = 160): string {
  const text = html
    .replace(/<[^>]*>/g, ' ')
    .replace(/&(?:amp|lt|gt|quot|#39|nbsp);/g, (entity) => entities[entity] ?? entity)
    .replace(/\s+/g, ' ')
    .trim()
  if (text.length <= max) return text
  const cut = text.slice(0, max - 1)
  return `${cut.slice(0, cut.lastIndexOf(' ') > 40 ? cut.lastIndexOf(' ') : cut.length)}…`
}

export interface PageSeo {
  title: string
  description: string
  path: string
  /** Site-relative image used by link previews. */
  image?: string
}

/** `<title>`, description, canonical link and Open Graph / Twitter tags for a route's `meta`. */
export function pageMeta({ title, description, path, image = '/img/centro1.jpg' }: PageSeo) {
  const url = canonicalUrl(path)
  return [
    { title },
    { name: 'description', content: description },
    { property: 'og:type', content: 'website' },
    { property: 'og:locale', content: 'it_IT' },
    { property: 'og:site_name', content: 'BeAesthetic' },
    { property: 'og:title', content: title },
    { property: 'og:description', content: description },
    { property: 'og:url', content: url },
    { property: 'og:image', content: new URL(image, SITE_URL).toString() },
    { name: 'twitter:card', content: 'summary_large_image' },
    { tagName: 'link', rel: 'canonical', href: url },
  ]
}
