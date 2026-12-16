import { collection, getDocs } from 'firebase/firestore'
import { firestore } from './firebase'
import { parseDocuments, promoSchema, type Promo } from './schemas'

/** Reads `website-promo`. The only place that knows about this collection. */
export async function fetchPromos(): Promise<Promo[]> {
  const snapshot = await getDocs(collection(firestore(), 'website-promo'))
  return parseDocuments(
    promoSchema,
    snapshot.docs.map((d) => ({ id: d.id, data: d.data() })),
    'website-promo',
  )
}

/** A promotion is active when it has no expiry date, or its expiry date is still ahead. */
export const isActive = (promo: Promo, now: Date) => !promo.expiryDate || promo.expiryDate > now

/** Active promotions, in Firestore order. (The Vue site listed expired ones too: a bug.) */
export const activePromos = (promos: readonly Promo[], now: Date) =>
  promos.filter((promo) => isActive(promo, now))

/** The most recently inserted active promotion; the first one wins a tie. */
export function latestActivePromo(promos: readonly Promo[], now: Date): Promo | undefined {
  let latest: Promo | undefined
  for (const promo of activePromos(promos, now)) {
    if (!latest || promo.insertDate > latest.insertDate) latest = promo
  }
  return latest
}

const dateFormat = new Intl.DateTimeFormat('it-IT', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
  // Fixed zone so the prerendered HTML and the browser agree near midnight.
  timeZone: 'Europe/Rome',
})
export const formatExpiry = (date: Date) => dateFormat.format(date)
