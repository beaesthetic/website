import { describe, expect, it } from 'vitest'
import { pagesFromFiles, robotsTxt, sitemapXml } from './sitemap'

describe('pagesFromFiles', () => {
  it('lists prerendered pages, home first, without the 404 shell or excluded pages', () => {
    const files = [
      '404.html',
      'index.html',
      'promo/index.html',
      'services/face/index.html',
      'services/body/index.html',
      'privacy-policy/index.html',
      'admin-app-privacy-policy/index.html',
      'assets/app.js',
      'img/centro1.jpg',
    ]
    expect(pagesFromFiles(files)).toEqual([
      '/',
      '/privacy-policy/',
      '/promo/',
      '/services/body/',
      '/services/face/',
    ])
  })
})

describe('sitemapXml', () => {
  it('writes absolute URLs on the given host and escapes XML characters', () => {
    const xml = sitemapXml('https://www.beaesthetic.it', ['/', '/services/a&b/'])
    expect(xml).toContain('<loc>https://www.beaesthetic.it/</loc>')
    expect(xml).toContain('<loc>https://www.beaesthetic.it/services/a&amp;b/</loc>')
  })
})

describe('robotsTxt', () => {
  it('allows everything and points at the sitemap on the www host', () => {
    expect(robotsTxt('https://www.beaesthetic.it')).toBe(
      'User-agent: *\nAllow: /\n\nSitemap: https://www.beaesthetic.it/sitemap.xml\n',
    )
  })
})
