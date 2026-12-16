import { expect, test } from '@playwright/test'

// JavaScript is off: everything asserted here must already be in the built HTML (the point of prerendering).
test.use({ javaScriptEnabled: false })

test('home is prerendered with its title and Firestore content', async ({ page }) => {
  await page.goto('/')
  await expect(page).toHaveTitle('BeAesthetic')
  await expect(page.locator('html')).toHaveAttribute('lang', 'it')
  await expect(page.getByRole('heading', { name: 'Trattamenti Professionali' })).toBeVisible()
  expect(await page.locator('#services a').count()).toBeGreaterThan(0)
})

test('legal pages stay available as static files', async ({ request }) => {
  for (const path of ['/privacy-policy/', '/admin-app-privacy-policy/']) {
    expect((await request.get(path)).status(), path).toBe(200)
  }
})

test('404.html exists as the SPA fallback', async ({ request }) => {
  expect((await request.get('/404.html')).ok()).toBe(true)
})
