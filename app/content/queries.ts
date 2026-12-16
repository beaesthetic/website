import { useQuery } from '@tanstack/react-query'
import { fetchPromos } from './promo'
import { fetchServices, findService } from './services'
import type { Promo, Service } from './schemas'

/**
 * Services for the client. `initialData` comes from the route loader (read at build time), so the
 * first paint has content; the query then refetches quietly so visitors see current data.
 */
export const useServices = (initialData?: Service[]) =>
  useQuery({ queryKey: ['services'], queryFn: fetchServices, initialData })

/** One service by slug, seeded from the route loader and refreshed quietly on the client. */
export const useService = (slug: string | undefined, initialData?: Service) =>
  useQuery({
    queryKey: ['service', slug],
    queryFn: async () => findService(await fetchServices(), slug) ?? null,
    initialData,
  })

/** Promotions, seeded from the route loader and refreshed quietly on the client. */
export const usePromos = (initialData?: Promo[]) =>
  useQuery({ queryKey: ['promos'], queryFn: fetchPromos, initialData })
