import { collection, getDocs } from 'firebase/firestore'
import { closeFirestore, firestore } from './firebase'
import { parseDocuments, serviceSchema, type Service } from './schemas'

export { closeFirestore }

/** Reads `website-services`. The only place that knows about this collection. */
export async function fetchServices(): Promise<Service[]> {
  const snapshot = await getDocs(collection(firestore(), 'website-services'))
  return parseDocuments(
    serviceSchema,
    snapshot.docs.map((d) => ({ id: d.id, data: d.data() })),
    'website-services',
  )
}

/** Finds a service by its URL slug (the Firestore `name` field). */
export const findService = (services: readonly Service[], slug: string | undefined) =>
  services.find((service) => service.name === slug)

/** Build-time guard: an empty read must stop the build so an empty site is never deployed. */
export function assertServicesNotEmpty(services: readonly Service[]): void {
  if (services.length === 0) {
    throw new Error('Firestore returned no services; refusing to build an empty site.')
  }
}
