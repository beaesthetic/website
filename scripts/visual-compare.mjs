// Compares regions of the live Vue site against the new build, per slice.
// Usage: npm run build && npm run preview (in another terminal), then
//   node scripts/visual-compare.mjs shell [--widths 1440,390]
// Pass = box within 2px on every side AND pixel diff under 1% (images masked).
import { mkdirSync, writeFileSync } from 'node:fs'
import { chromium } from '@playwright/test'
import pixelmatch from 'pixelmatch'
import { PNG } from 'pngjs'
import {
  HEADER,
  HIDE_ALWAYS,
  LIVE_ORIGIN,
  LOCAL_ORIGIN,
  WIDTHS,
  targets,
} from './visual-targets.mjs'

const BOX_TOLERANCE_PX = 2
const DIFF_TOLERANCE = 0.01
const OUT = 'test-results/visual'

const args = process.argv.slice(2)
const widthsArg = args.indexOf('--widths')
const widths = widthsArg >= 0 ? args[widthsArg + 1].split(',').map(Number) : WIDTHS
const names = args.filter((a, i) => !a.startsWith('--') && args[i - 1] !== '--widths')
const selected = names.length > 0 ? names : Object.keys(targets)

const MASK_CSS = `
  *, *::before, *::after { animation: none !important; transition: none !important; caret-color: transparent !important; }
  html { scroll-behavior: auto !important; }
  img, iframe, video, [data-mask], .v-image__image, .v-image__placeholder { visibility: hidden !important; }
  ${HIDE_ALWAYS.map((s) => `${s}`).join(', ')} { display: none !important; }
`

async function open(browser, origin, path, width) {
  const page = await browser.newPage({ viewport: { width, height: 900 } })
  await page.goto(origin + path, { waitUntil: 'load' })
  await page.waitForTimeout(origin === LIVE_ORIGIN ? 4000 : 1500)
  await page.addStyleTag({ content: MASK_CSS })
  return page
}

async function measure(page, selector, fromBottom) {
  return page
    .locator(selector)
    .first()
    .evaluate((el, skipY) => {
      const r = el.getBoundingClientRect()
      const fixed = getComputedStyle(el).position === 'fixed'
      // Pairs anchored to the page bottom skip the vertical position: page heights differ while
      // other sections are still stubs. Their size and horizontal position are still compared.
      return { x: r.x, y: skipY ? 0 : r.y + (fixed ? 0 : scrollY), w: r.width, h: r.height }
    }, fromBottom)
}

async function applyMask(page, selectors = []) {
  for (const selector of selectors) {
    await page
      .locator(selector)
      .first()
      .evaluate((el) => (el.style.visibility = 'hidden'))
  }
}

async function capture(page, selector, hideHeader) {
  if (hideHeader)
    await page
      .locator(hideHeader)
      .first()
      .evaluate((el) => (el.style.visibility = 'hidden'))
  const png = await page.locator(selector).first().screenshot({ animations: 'disabled' })
  if (hideHeader)
    await page
      .locator(hideHeader)
      .first()
      .evaluate((el) => (el.style.visibility = ''))
  return PNG.sync.read(png)
}

// Layout can land on fractional pixels, so the same region may be clipped 1px apart. Take the best
// alignment over a ±1px vertical shift; box geometry (checked separately) is not affected by this.
function compare(a, b) {
  let best
  for (const shift of [0, -1, 1]) {
    const h = Math.min(a.height, b.height) - 1
    const w = Math.min(a.width, b.width)
    const ca = new PNG({ width: w, height: h })
    const cb = new PNG({ width: w, height: h })
    PNG.bitblt(a, ca, 0, Math.max(shift, 0), w, h, 0, 0)
    PNG.bitblt(b, cb, 0, Math.max(-shift, 0), w, h, 0, 0)
    const diff = new PNG({ width: w, height: h })
    const count = pixelmatch(ca.data, cb.data, diff.data, w, h, { threshold: 0.1 })
    const ratio = count / (w * h)
    if (!best || ratio < best.ratio) best = { ratio, diff }
  }
  return best
}

mkdirSync(OUT, { recursive: true })
const browser = await chromium.launch({ channel: process.env.CI ? undefined : 'chrome' })
const rows = []
let failed = false

for (const name of selected) {
  const target = targets[name]
  if (!target)
    throw new Error(`Unknown target "${name}". Known: ${Object.keys(targets).join(', ')}`)
  for (const width of widths) {
    const live = await open(browser, LIVE_ORIGIN, target.path, width)
    const local = await open(browser, LOCAL_ORIGIN, target.path, width)
    for (const pair of target.pairs) {
      if (pair.minWidth && width < pair.minWidth) continue
      const label = `${name} / ${pair.name} @${width}`
      try {
        const [lb, nb] = [
          await measure(live, pair.live, pair.fromBottom),
          await measure(local, pair.local, pair.fromBottom),
        ]
        const box = Math.max(
          Math.abs(lb.x - nb.x),
          Math.abs(lb.y - nb.y),
          Math.abs(lb.w - nb.w),
          Math.abs(lb.h - nb.h),
        )
        await applyMask(live, pair.mask?.live)
        await applyMask(local, pair.mask?.local)
        const hide = pair.isHeader ? null : [HEADER.live, HEADER.local]
        const [la, na] = [
          await capture(live, pair.live, hide?.[0]),
          await capture(local, pair.local, hide?.[1]),
        ]
        const { ratio, diff } = compare(la, na)
        if (process.env.SAVE_CAPTURES) {
          const stem = `${OUT}/${label.replace(/[^a-z0-9]+/gi, '-')}`
          writeFileSync(`${stem}.live.png`, PNG.sync.write(la))
          writeFileSync(`${stem}.local.png`, PNG.sync.write(na))
        }
        const ok = box <= BOX_TOLERANCE_PX && ratio <= DIFF_TOLERANCE
        if (!ok) {
          failed = true
          const file = `${OUT}/${label.replace(/[^a-z0-9]+/gi, '-')}.png`
          writeFileSync(file, PNG.sync.write(diff))
        }
        rows.push({
          check: label,
          box: `${box.toFixed(1)}px (dx ${(nb.x - lb.x).toFixed(0)} dy ${(nb.y - lb.y).toFixed(0)} dw ${(nb.w - lb.w).toFixed(0)} dh ${(nb.h - lb.h).toFixed(0)})`,
          diff: `${(ratio * 100).toFixed(2)}%`,
          result: ok ? 'ok' : 'FAIL',
        })
      } catch (error) {
        failed = true
        rows.push({
          check: label,
          box: '-',
          diff: '-',
          result: `ERROR ${String(error).split('\n')[0]}`,
        })
      }
    }
    await live.close()
    await local.close()
  }
}
await browser.close()
console.table(rows)
if (failed) {
  console.error(`Visual check failed. Diff images are in ${OUT}/`)
  process.exit(1)
}
