import { useQuery } from '@tanstack/react-query'
import { fetchServices } from './services'
import type { Service } from './schemas'

/**
 * Services for the client. `initialData` comes from the route loader (read at build time), so the
 * first paint has content; the query then refetches quietly so visitors see current data.
 */
export const useServices = (initialData?: Service[]) =>
  useQuery({ queryKey: ['services'], queryFn: fetchServices, initialData })
