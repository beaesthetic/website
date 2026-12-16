import { describe, expect, it } from 'vitest'
import { sanitizeHtml } from './rich-text'

describe('sanitizeHtml', () => {
  it('keeps simple formatting', () => {
    expect(sanitizeHtml('Ceretta <b>gambe</b><br>e braccia')).toBe(
      'Ceretta <b>gambe</b><br>e braccia',
    )
  })

  it('removes scripts and inline event handlers', () => {
    const dirty =
      '<p onclick="steal()">ciao</p><script>steal()</script><img src=x onerror="steal()">'
    const clean = sanitizeHtml(dirty)
    expect(clean).not.toContain('script')
    expect(clean).not.toContain('onerror')
    expect(clean).not.toContain('onclick')
    expect(clean).toContain('ciao')
  })

  it('removes javascript: links', () => {
    expect(sanitizeHtml('<a href="javascript:steal()">x</a>')).not.toContain('javascript:')
  })
})
