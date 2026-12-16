import { expect, test } from '@playwright/test'

test.describe('prerendered shell (JavaScript off)', () => {
  test.use({ javaScriptEnabled: false })

  test('keeps the Cookiebot consent script first in <head>', async ({ page }) => {
    await page.goto('/')
    const script = page.locator('head script#Cookiebot')
    await expect(script).toHaveAttribute('src', 'https://consent.cookiebot.com/uc.js')
    await expect(script).toHaveAttribute('data-cbid', '8d2b4fee-a9ce-46ef-89c2-8082adcb4756')
    await expect(script).toHaveAttribute('data-blockingmode', 'auto')
  })

  test('nav and footer are real links in the HTML', async ({ page }) => {
    await page.goto('/')
    const nav = page.getByRole('navigation', { name: 'Principale' })
    await expect(nav.getByRole('link', { name: 'Promozioni' })).toHaveAttribute('href', '/promo')
    await expect(nav.getByRole('link', { name: 'Trattamenti' })).toHaveAttribute(
      'href',
      '/#services',
    )
    await expect(nav.getByRole('link', { name: 'Il centro' })).toHaveAttribute('href', '/#centro')
    await expect(page.getByRole('link', { name: 'Privacy Policy' })).toHaveAttribute(
      'href',
      '/privacy-policy/',
    )
    await expect(
      page.getByRole('contentinfo').getByRole('link', { name: 'centro.beaesthetic' }),
    ).toBeVisible()
    await expect(page.getByRole('link', { name: 'Prenota su WhatsApp' }).first()).toHaveAttribute(
      'href',
      'https://wa.me/393515253634',
    )
  })
})

test('mobile drawer opens, lists the nav and closes on selection', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('/')
  await page.getByRole('button', { name: 'Apri il menu' }).click()
  const dialog = page.getByRole('dialog')
  // Five pages plus the WhatsApp booking button.
  await expect(dialog.getByRole('link')).toHaveCount(6)
  await dialog.getByRole('link', { name: 'Contatti' }).click()
  await expect(dialog).toBeHidden()
  await expect(page).toHaveURL(/#contatti$/)
})
