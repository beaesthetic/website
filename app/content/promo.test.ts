import { Timestamp } from 'firebase/firestore'
import { describe, expect, it, vi } from 'vitest'
import { activePromos, formatExpiry, isActive, latestActivePromo } from './promo'
import { parseDocuments, promoSchema, type Promo } from './schemas'

const now = new Date('2026-12-16T10:00:00Z')
const promo = (name: string, insert: string, expiry?: string): Promo => ({
  name,
  description: '',
  image: '/x.jpg',
  insertDate: new Date(insert),
  ...(expiry ? { expiryDate: new Date(expiry) } : {}),
})

describe('isActive', () => {
  it('is active with no expiry date', () => {
    expect(isActive(promo('forever', '2022-05-12'), now)).toBe(true)
  })
  it('is active until the expiry date, then expired', () => {
    expect(isActive(promo('later', '2022-05-12', '2026-12-17'), now)).toBe(true)
    expect(isActive(promo('past', '2022-05-12', '2022-05-21'), now)).toBe(false)
  })
})

describe('activePromos', () => {
  it('drops expired promotions and keeps the Firestore order', () => {
    const list = [
      promo('expired', '2022-05-12', '2022-05-21'),
      promo('b', '2022-05-13'),
      promo('a', '2022-05-12'),
    ]
    expect(activePromos(list, now).map((p) => p.name)).toEqual(['b', 'a'])
  })
})

describe('latestActivePromo', () => {
  it('picks the most recently inserted active promotion, ignoring newer expired ones', () => {
    const list = [
      promo('old', '2022-05-12'),
      promo('new', '2026-01-01'),
      promo('newest but expired', '2026-06-01', '2026-06-30'),
    ]
    expect(latestActivePromo(list, now)?.name).toBe('new')
  })
  it('lets the first win a tie, and is undefined when nothing is active', () => {
    expect(
      latestActivePromo([promo('first', '2022-05-12'), promo('second', '2022-05-12')], now)?.name,
    ).toBe('first')
    expect(latestActivePromo([promo('past', '2022-05-12', '2022-05-21')], now)).toBeUndefined()
  })
})

describe('promoSchema', () => {
  it('converts Firestore timestamps to dates and treats expiryDate as optional', () => {
    const [parsed] = parseDocuments(
      promoSchema,
      [
        {
          id: 'a',
          data: {
            name: 'Tessera',
            image: '/img/promo/x.jpg',
            insertDate: Timestamp.fromDate(new Date('2022-05-12T00:00:00Z')),
          },
        },
      ],
      'website-promo',
    )
    expect(parsed?.insertDate).toEqual(new Date('2022-05-12T00:00:00Z'))
    expect(parsed?.expiryDate).toBeUndefined()
    expect(parsed?.description).toBe('')
  })
  it('skips a document whose insertDate is not a timestamp', () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {})
    expect(
      parseDocuments(
        promoSchema,
        [{ id: 'bad', data: { name: 'x', image: '/x', insertDate: '2022-05-12' } }],
        'website-promo',
      ),
    ).toEqual([])
    warn.mockRestore()
  })
})

describe('formatExpiry', () => {
  it('formats in Italian, in the Rome time zone', () => {
    expect(formatExpiry(new Date('2022-05-21T12:00:00Z'))).toBe('21 maggio 2022')
    // 23:30 UTC on the 20th is already the 21st in Rome.
    expect(formatExpiry(new Date('2022-05-20T23:30:00Z'))).toBe('21 maggio 2022')
  })
})
