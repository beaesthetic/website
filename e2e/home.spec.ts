import { expect, test } from '@playwright/test'

// Everything here must already be in the prerendered HTML.
test.use({ javaScriptEnabled: false })

test('home has all its sections with real content', async ({ page }) => {
  await page.goto('/')
  for (const name of ['Trattamenti Professionali', 'Dove Sono', 'Orari', 'Marchi Selezionati']) {
    await expect(page.getByRole('heading', { name })).toBeVisible()
  }
  await expect(
    page.locator('section#services, section#section-where-i-am, section#partners'),
  ).toHaveCount(3)
})

test('service cards are real links to /services/:name', async ({ page }) => {
  await page.goto('/')
  const cards = page.locator('#services a')
  expect(await cards.count()).toBeGreaterThan(0)
  for (const href of await cards.evaluateAll((els) => els.map((e) => e.getAttribute('href')))) {
    expect(href).toMatch(/^\/services\/[^/]+$/)
  }
})

test('timetable lists the seven days and the map is embedded lazily', async ({ page }) => {
  await page.goto('/')
  await expect(page.locator('#timetables tr')).toHaveCount(7)
  await expect(page.getByRole('cell', { name: 'Domenica' })).toBeVisible()
  await expect(page.locator('iframe[title^="Mappa"]')).toHaveAttribute('loading', 'lazy')
})

test('partner links open safely in a new tab', async ({ page }) => {
  await page.goto('/')
  const links = page.locator('#partners a')
  await expect(links).toHaveCount(3)
  for (const link of await links.all()) {
    await expect(link).toHaveAttribute('target', '_blank')
    await expect(link).toHaveAttribute('rel', /noopener/)
  }
})

test('hero image is high priority, service thumbnails are lazy', async ({ page }) => {
  await page.goto('/')
  await expect(page.locator('#hero img')).toHaveAttribute('fetchpriority', 'high')
  await expect(page.locator('#services img').first()).toHaveAttribute('loading', 'lazy')
})
