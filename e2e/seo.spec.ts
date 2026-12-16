import { expect, test } from '@playwright/test'

const SITE = 'https://www.beaesthetic.it'
const PAGES = [
  { path: '/', canonical: `${SITE}/` },
  { path: '/promo', canonical: `${SITE}/promo/` },
  { path: '/services/face', canonical: `${SITE}/services/face/` },
  { path: '/services/solarium', canonical: `${SITE}/services/solarium/` },
]

test.describe('metadata in the prerendered HTML (JavaScript off)', () => {
  test.use({ javaScriptEnabled: false })

  for (const { path, canonical } of PAGES) {
    test(`${path} has a description, a canonical link and Open Graph tags`, async ({ page }) => {
      await page.goto(path)
      const title = await page.title()
      const description = await page.locator('meta[name="description"]').getAttribute('content')
      expect(description?.length).toBeGreaterThan(40)
      expect(description?.length).toBeLessThanOrEqual(160)
      await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', canonical)
      await expect(page.locator('meta[property="og:title"]')).toHaveAttribute('content', title)
      await expect(page.locator('meta[property="og:url"]')).toHaveAttribute('content', canonical)
      await expect(page.locator('meta[property="og:image"]')).toHaveAttribute(
        'content',
        /^https:\/\/www\.beaesthetic\.it\/img\//,
      )
      await expect(page.locator('meta[name="robots"][content="noindex"]')).toHaveCount(0)
    })
  }

  test('every page has its own title and description', async ({ page }) => {
    const seen = new Set<string>()
    for (const { path } of PAGES) {
      await page.goto(path)
      seen.add(
        `${await page.title()}|${await page.locator('meta[name="description"]').getAttribute('content')}`,
      )
    }
    expect(seen.size).toBe(PAGES.length)
  })
})

test('sitemap.xml lists every prerendered page on the www host, and not the 404 shell', async ({
  request,
}) => {
  const response = await request.get('/sitemap.xml')
  expect(response.status()).toBe(200)
  const xml = await response.text()
  for (const { canonical } of PAGES) expect(xml).toContain(`<loc>${canonical}</loc>`)
  expect(xml).not.toContain('404')
  expect(xml).not.toContain('admin-app-privacy-policy')
  expect(xml).not.toMatch(/<loc>(?!https:\/\/www\.beaesthetic\.it\/)/)
})

test('robots.txt allows crawling and points at the sitemap', async ({ request }) => {
  const text = await (await request.get('/robots.txt')).text()
  expect(text).toContain('Allow: /')
  expect(text).toContain(`Sitemap: ${SITE}/sitemap.xml`)
})

test.describe('not found', () => {
  for (const path of ['/this-page-does-not-exist', '/services/not-a-real-service']) {
    test(`${path} shows the not-found page inside the shell, marked noindex`, async ({ page }) => {
      await page.goto(path)
      await expect(page.getByRole('heading', { level: 1 })).toHaveText('Pagina non trovata')
      await expect(page.locator('header')).toBeVisible()
      await expect(page.locator('footer')).toBeVisible()
      await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'noindex')
      await page.getByRole('link', { name: 'Torna alla home' }).click()
      await expect(page).toHaveURL(/\/$/)
      await expect(page.locator('#services')).toBeVisible()
    })
  }

  test('404.html is the app shell, so a valid unprerendered slug still resolves', async ({
    request,
  }) => {
    const html = await (await request.get('/404.html')).text()
    expect(html).toContain('__reactRouterContext')
    expect(html).not.toContain('Pagina non trovata')
  })
})
