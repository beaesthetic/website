import { describe, expect, it, vi } from 'vitest'
import { parseDocuments, serviceSchema } from './schemas'

describe('parseDocuments', () => {
  it('keeps valid services and defaults missing descriptions', () => {
    const [service] = parseDocuments(
      serviceSchema,
      [{ id: 'a', data: { name: 'viso', title: 'Viso', thumbnail: '/img/services/viso.jpg' } }],
      'website-services',
    )
    expect(service?.descriptions).toEqual([])
  })

  it('skips malformed documents and logs a warning', () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {})
    const result = parseDocuments(
      serviceSchema,
      [
        { id: 'bad', data: { title: 'no name' } },
        { id: 'ok', data: { name: 'mani', title: 'Mani', thumbnail: '/x.png' } },
      ],
      'website-services',
    )
    expect(result.map((s) => s.name)).toEqual(['mani'])
    expect(warn).toHaveBeenCalledOnce()
    warn.mockRestore()
  })
})
