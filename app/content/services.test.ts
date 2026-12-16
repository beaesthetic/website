import { describe, expect, it } from 'vitest'
import { assertServicesNotEmpty, findService } from './services'

describe('assertServicesNotEmpty', () => {
  it('throws on an empty read so the build never ships an empty site', () => {
    expect(() => assertServicesNotEmpty([])).toThrow(/refusing to build an empty site/)
  })

  it('passes when there is at least one service', () => {
    const service = { name: 'viso', title: 'Viso', thumbnail: '/x.jpg', descriptions: [] }
    expect(() => assertServicesNotEmpty([service])).not.toThrow()
  })
})

describe('findService', () => {
  const services = [
    { name: 'face', title: 'Viso', thumbnail: '/a.jpg', descriptions: [] },
    { name: 'body', title: 'Corpo', thumbnail: '/b.jpg', descriptions: [] },
  ]

  it('finds a service by slug', () => {
    expect(findService(services, 'body')?.title).toBe('Corpo')
  })

  it('returns undefined for an unknown or missing slug', () => {
    expect(findService(services, 'nope')).toBeUndefined()
    expect(findService(services, undefined)).toBeUndefined()
  })
})
