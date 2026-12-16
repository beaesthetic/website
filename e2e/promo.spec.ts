import { expect, test } from '@playwright/test'

const MONTHS = [
  'gennaio',
  'febbraio',
  'marzo',
  'aprile',
  'maggio',
  'giugno',
  'luglio',
  'agosto',
  'settembre',
  'ottobre',
  'novembre',
  'dicembre',
]

/** "21 maggio 2022" -> Date (noon, so time zones cannot move the day). */
function parseItalianDate(text: string): Date {
  const [day, month, year] = text.trim().split(' ')
  return new Date(Number(year), MONTHS.indexOf(month ?? ''), Number(day), 12)
}

test.describe('prerendered promo page (JavaScript off)', () => {
  test.use({ javaScriptEnabled: false })

  test('/promo has its title and heading in the HTML', async ({ page }) => {
    const response = await page.goto('/promo')
    expect(response?.status()).toBe(200)
    await expect(page).toHaveTitle('Promozioni | BeAesthetic')
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Promozioni')
  })

  test('lists only active promotions: none expired, each with a validity line', async ({
    page,
  }) => {
    await page.goto('/promo')
    const cards = page.locator('#promo-list article')
    const count = await cards.count()
    if (count === 0) {
      await expect(page.getByText('Al momento non ci sono promozioni attive.')).toBeVisible()
      return
    }
    const today = new Date()
    for (let i = 0; i < count; i++) {
      const validity = (await cards.nth(i).locator('p').first().textContent())?.trim() ?? ''
      if (validity === 'Per sempre') continue
      expect(validity).toMatch(/^Fino al \d{1,2} \w+ \d{4}$/)
      expect(parseItalianDate(validity.replace('Fino al ', '')).getTime()).toBeGreaterThan(
        today.getTime() - 86_400_000,
      )
    }
  })

  test('the home banner appears exactly when there is an active promotion', async ({ page }) => {
    await page.goto('/promo')
    const active = await page.locator('#promo-list article').count()
    await page.goto('/')
    const banner = page.locator('#promo-banner-slot a[href="/promo"]')
    await expect(banner).toHaveCount(active > 0 ? 1 : 0)
    if (active > 0) await expect(page.locator('#promo-banner-slot')).toContainText('Promo attive')
  })
})

test('the banner is a real link that navigates to /promo on desktop', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto('/')
  const banner = page.locator('#promo-banner-slot a[href="/promo"]')
  test.skip((await banner.count()) === 0, 'no active promotion right now')
  await banner.click()
  await expect(page).toHaveURL(/\/promo$/)
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Promozioni')
})

test('promo descriptions are sanitised', async ({ page }) => {
  await page.goto('/promo')
  expect(
    await page.locator('#promo-list script, #promo-list [onerror], #promo-list [onclick]').count(),
  ).toBe(0)
})
