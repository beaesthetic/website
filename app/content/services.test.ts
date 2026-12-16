import { describe, expect, it } from 'vitest'
import { assertServicesNotEmpty } from './services'

describe('assertServicesNotEmpty', () => {
  it('throws on an empty read so the build never ships an empty site', () => {
    expect(() => assertServicesNotEmpty([])).toThrow(/refusing to build an empty site/)
  })

  it('passes when there is at least one service', () => {
    const service = { name: 'viso', title: 'Viso', thumbnail: '/x.jpg', descriptions: [] }
    expect(() => assertServicesNotEmpty([service])).not.toThrow()
  })
})
