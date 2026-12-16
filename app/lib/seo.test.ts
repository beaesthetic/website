import { describe, expect, it } from 'vitest'
import { canonicalUrl, plainText } from './seo'

const site = 'https://www.beaesthetic.it'

describe('canonicalUrl', () => {
  it('uses the www host and a trailing slash', () => {
    expect(canonicalUrl('/', site)).toBe('https://www.beaesthetic.it/')
    expect(canonicalUrl('/promo', site)).toBe('https://www.beaesthetic.it/promo/')
    expect(canonicalUrl('/services/face/', site)).toBe('https://www.beaesthetic.it/services/face/')
  })
  it('keeps an encoded slug encoded', () => {
    expect(canonicalUrl('/services/viso%20e%20collo', site)).toBe(
      'https://www.beaesthetic.it/services/viso%20e%20collo/',
    )
  })
})

describe('plainText', () => {
  it('strips tags and decodes the common entities', () => {
    expect(plainText('<p>Cera &amp; <b>laser</b></p><p>per&nbsp;tutti</p>')).toBe(
      'Cera & laser per tutti',
    )
  })
  it('cuts long text at a word boundary and adds an ellipsis', () => {
    const text = plainText('parola '.repeat(60), 50)
    expect(text.length).toBeLessThanOrEqual(50)
    expect(text.endsWith('…')).toBe(true)
    expect(text).not.toMatch(/paro…$/)
  })
  it('leaves short text alone', () => {
    expect(plainText('Breve')).toBe('Breve')
  })
})
