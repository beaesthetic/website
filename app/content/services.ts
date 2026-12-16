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

/** Build-time guard: an empty read must stop the build so an empty site is never deployed. */
export function assertServicesNotEmpty(services: readonly Service[]): void {
  if (services.length === 0) {
    throw new Error('Firestore returned no services; refusing to build an empty site.')
  }
}
