import { expect, test } from '@playwright/test'

const SLUGS = ['body', 'epilation', 'face', 'feet', 'hands', 'solarium']

test.describe('prerendered service pages (JavaScript off)', () => {
  test.use({ javaScriptEnabled: false })

  for (const slug of SLUGS) {
    test(`/services/${slug} has its title, heading and content in the HTML`, async ({ page }) => {
      const response = await page.goto(`/services/${slug}`)
      expect(response?.status()).toBe(200)
      const heading = page.getByRole('heading', { level: 1 })
      await expect(heading).not.toBeEmpty()
      await expect(page).toHaveTitle(`${(await heading.textContent())?.trim()} | BeAesthetic`)
      expect(await page.locator('#service-body h3').count()).toBeGreaterThan(0)
    })
  }

  test('descriptions are sanitised: no scripts or inline handlers', async ({ page }) => {
    await page.goto('/services/face')
    await expect(page.locator('#service-body script')).toHaveCount(0)
    await expect(page.locator('#service-body [onclick], #service-body [onerror]')).toHaveCount(0)
  })
})

test('a service card on the home navigates client-side to its page', async ({ page }) => {
  await page.goto('/')
  await page.locator('#services a[href="/services/face"]').click()
  await expect(page).toHaveURL(/\/services\/face$/)
  await expect(page.getByRole('heading', { level: 1 })).not.toBeEmpty()
})

test('a valid slug served through 404.html resolves in the browser', async ({ page, request }) => {
  // GitHub Pages answers an un-prerendered path with 404.html. A service added to Firestore after
  // the last build is exactly that case: the app must load the data itself (clientLoader).
  const fallback = await (await request.get('/404.html')).text()
  await page.route('**/services/hands', (route) =>
    route.fulfill({ status: 404, contentType: 'text/html', body: fallback }),
  )
  await page.goto('/services/hands')
  await expect(page.getByRole('heading', { level: 1 })).not.toBeEmpty()
  await expect(page).toHaveTitle(/\| BeAesthetic$/)
})
