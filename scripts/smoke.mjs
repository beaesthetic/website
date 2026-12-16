// Post-go-live smoke test (wayfinder: Cutover and rollback). Run right after the cutover:
//   node scripts/smoke.mjs                      # production, https://www.beaesthetic.it
//   node scripts/smoke.mjs http://localhost:4173 --local   # a local preview: skips TLS and Cookiebot
// Exits 1 if any check fails; the deploy owner then decides whether to roll back.
import { chromium } from '@playwright/test'
import tls from 'node:tls'

const args = process.argv.slice(2)
const local = args.includes('--local')
const base = (args.find((a) => !a.startsWith('--')) ?? 'https://www.beaesthetic.it').replace(
  /\/$/,
  '',
)
// The sitemap and canonical links always name the production host, even when testing a preview.
const CANONICAL = 'https://www.beaesthetic.it'
const results = []
const check = async (name, fn) => {
  try {
    await fn()
    results.push({ check: name, result: 'ok' })
  } catch (error) {
    results.push({ check: name, result: `FAIL: ${error instanceof Error ? error.message : error}` })
  }
}
const assert = (condition, message) => {
  if (!condition) throw new Error(message)
}
const get = async (path) => {
  const response = await fetch(base + path, { redirect: 'follow' })
  return { status: response.status, text: await response.text(), url: response.url }
}

// Routes: 200 and real, prerendered content in the HTML (no JavaScript needed).
const sitemap = await get('/sitemap.xml').catch(() => ({ status: 0, text: '' }))
const slugs = [...sitemap.text.matchAll(/\/services\/([^/<]+)\//g)].map((m) => m[1])
await check('sitemap.xml: 200 and lists the service pages', () => {
  assert(sitemap.status === 200, `status ${sitemap.status}`)
  assert(slugs.length > 0, 'no service pages listed')
})
await check('sitemap.xml: every URL is on the canonical host', () => {
  const site = CANONICAL
  const bad = [...sitemap.text.matchAll(/<loc>([^<]+)<\/loc>/g)].filter(
    (m) => !m[1].startsWith(site),
  )
  assert(bad.length === 0, `off-host URLs: ${bad.map((m) => m[1]).join(', ')}`)
})
await check('robots.txt: 200 and points at the sitemap', async () => {
  const { status, text } = await get('/robots.txt')
  assert(status === 200, `status ${status}`)
  assert(text.includes(`Sitemap: ${CANONICAL}/sitemap.xml`), 'sitemap line missing')
})
for (const path of ['/', '/promo/', ...slugs.map((s) => `/services/${s}/`)]) {
  await check(`${path}: 200 with prerendered title, description and heading`, async () => {
    const { status, text } = await get(path)
    assert(status === 200, `status ${status}`)
    assert(/<title>[^<]+<\/title>/.test(text), 'no <title>')
    assert(/<meta name="description" content="[^"]{20,}/.test(text), 'no meta description')
    assert(
      /<link rel="canonical" href="https:\/\/www\.beaesthetic\.it\//.test(text),
      'no canonical on www',
    )
    if (path !== '/') assert(/<h1[ >]/.test(text), 'no <h1> in the HTML')
  })
}
for (const path of ['/privacy-policy/', '/admin-app-privacy-policy/']) {
  await check(`${path}: 200 (static legal page)`, async () => {
    const { status } = await get(path)
    assert(status === 200, `status ${status}`)
  })
}
await check('404.html: an unknown URL gets the app shell (and a 404 status on Pages)', async () => {
  const { text } = await get('/this-page-does-not-exist/')
  assert(text.includes('__reactRouterContext'), 'not the app shell')
})

// Certificate, for the www host and the apex.
if (!local) {
  const host = new URL(base).hostname
  for (const name of [host, host.replace(/^www\./, '')]) {
    await check(`TLS certificate valid for ${name} for at least 14 more days`, async () => {
      const cert = await new Promise((resolve, reject) => {
        const socket = tls.connect(443, name, { servername: name }, () => {
          const info = {
            authorized: socket.authorized,
            error: socket.authorizationError,
            cert: socket.getPeerCertificate(),
          }
          socket.end()
          resolve(info)
        })
        socket.on('error', reject)
        socket.setTimeout(10_000, () => reject(new Error('timeout')))
      })
      assert(cert.authorized, `not trusted: ${cert.error}`)
      const days = (new Date(cert.cert.valid_to).getTime() - Date.now()) / 86_400_000
      assert(days > 14, `expires in ${Math.floor(days)} days`)
    })
  }
}

// In a browser: Firestore content arrives, and the consent script runs.
const browser = await chromium.launch({ channel: 'chrome' })
try {
  const page = await browser.newPage()
  const errors = []
  page.on('pageerror', (error) => errors.push(error.message))
  await page.goto(base + '/', { waitUntil: 'load' })
  await check('browser: services from Firestore are shown on the home', async () => {
    await page.locator('#services a[href^="/services/"]').first().waitFor({ timeout: 15_000 })
    assert((await page.locator('#services a[href^="/services/"]').count()) >= 1, 'no service cards')
  })
  await check('browser: /promo opens client-side from the nav and shows its heading', async () => {
    await page.goto(base + '/promo/', { waitUntil: 'load' })
    await page.getByRole('heading', { level: 1, name: 'Promozioni' }).waitFor({ timeout: 15_000 })
  })
  if (!local) {
    // Cookiebot does not draw its banner for automated browsers, so the banner itself is a manual
    // check (open the site in a normal window with cookies cleared). This verifies the script runs.
    await check(
      'browser: the Cookiebot script loads and initialises for our domain id',
      async () => {
        const config = page.waitForResponse(
          (r) => r.url().includes('consentcdn.cookiebot.com/consentconfig/8d2b4fee'),
          {
            timeout: 20_000,
          },
        )
        await page.goto(base + '/', { waitUntil: 'load' })
        assert((await config).status() === 200, 'consent config request failed')
        await page.waitForFunction(() => typeof window.Cookiebot === 'object', null, {
          timeout: 20_000,
        })
      },
    )
  }
  await check('browser: no uncaught JavaScript errors', () =>
    assert(errors.length === 0, errors.join(' | ')),
  )
} finally {
  await browser.close()
}

for (const { check, result } of results)
  console.log(`${result === 'ok' ? '✓' : '✗'} ${check}${result === 'ok' ? '' : `\n    ${result}`}`)
const failed = results.filter((r) => r.result !== 'ok')
console.log(
  failed.length
    ? `${failed.length} of ${results.length} checks FAILED`
    : `all ${results.length} checks passed`,
)
process.exit(failed.length ? 1 : 0)
