import { expect, test } from '@playwright/test'

// Everything here must already be in the prerendered HTML.
test.use({ javaScriptEnabled: false })

test('home has all its sections with real content', async ({ page }) => {
  await page.goto('/')
  for (const name of [
    'I nostri trattamenti',
    'Un posto tutto per te, a Cagli.',
    'Orari',
    'Vieni a trovarci',
  ]) {
    await expect(page.getByRole('heading', { name })).toBeVisible()
  }
  await expect(page.locator('section#services, section#centro, section#contact')).toHaveCount(3)
})

test('service cards are real links to /services/:name', async ({ page }) => {
  await page.goto('/')
  const cards = page.locator('#services a')
  expect(await cards.count()).toBeGreaterThan(0)
  for (const href of await cards.evaluateAll((els) => els.map((e) => e.getAttribute('href')))) {
    expect(href).toMatch(/^\/services\/[^/]+$/)
  }
})

test('timetable shows Monday and Sunday as closed, and the map is embedded lazily', async ({
  page,
}) => {
  await page.goto('/')
  await expect(page.locator('#orari tr')).toHaveCount(4)
  for (const day of ['Lunedì', 'Domenica']) {
    await expect(page.locator('#orari tr', { hasText: day })).toContainText('Chiuso')
  }
  await expect(page.locator('#orari tr', { hasText: 'Martedì – Venerdì' })).toContainText(
    '9.00 – 19.00',
  )
  await expect(page.locator('iframe[title^="Mappa"]')).toHaveAttribute('loading', 'lazy')
})

test('brand logos link to the brands and open safely in a new tab', async ({ page }) => {
  await page.goto('/')
  const links = page.locator('#partners a')
  await expect(links).toHaveCount(3)
  for (const name of ['E-Brand', 'Passione Unghie', 'Dermatrophine Pro']) {
    await expect(page.locator('#partners').getByRole('img', { name })).toBeVisible()
  }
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
