// Runs after `react-router build`: the SPA fallback as 404.html, plus sitemap.xml and robots.txt.
// The sitemap lists exactly the pages that were prerendered, so it needs no second Firestore read.
import { copyFileSync, existsSync, readdirSync, writeFileSync } from 'node:fs'
import { pagesFromFiles, robotsTxt, sitemapXml } from '../app/lib/sitemap.ts'

// Same default as app/config.ts; `.env` is git-ignored, so it may not exist (it does not in CI).
if (existsSync('.env')) process.loadEnvFile('.env')
const site = process.env.VITE_SITE_URL ?? 'https://www.beaesthetic.it'

const out = 'build/client'
copyFileSync(`${out}/__spa-fallback.html`, `${out}/404.html`)

const files = readdirSync(out, { recursive: true, encoding: 'utf8' })
const pages = pagesFromFiles(files)
writeFileSync(`${out}/sitemap.xml`, sitemapXml(site, pages))
writeFileSync(`${out}/robots.txt`, robotsTxt(site))
console.log(`postbuild: 404.html, robots.txt and sitemap.xml with ${pages.length} pages`)
