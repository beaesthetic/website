import { useServices } from '~/content/queries'
import { fetchServices } from '~/content/services'
import type { Route } from './+types/home'

// Runs at build time (prerender); the result is baked into the static HTML.
export async function loader() {
  return { services: await fetchServices() }
}

export function meta() {
  return [{ title: 'BeAesthetic' }]
}

// Slice 1 stub: proves Firestore content reaches the prerendered HTML. Replaced by the real home in slice 3.
export default function Home({ loaderData }: Route.ComponentProps) {
  const { data: services = [] } = useServices(loaderData.services)
  return (
    <div className="vcontainer px-4 pt-[calc(var(--header-h)+4rem)] pb-16">
      <h1 className="text-center font-brand text-2xl uppercase tracking-[.1em]">
        Trattamenti Professionali
      </h1>
      <ul className="mt-8 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((s) => (
          <li key={s.name}>{s.title}</li>
        ))}
      </ul>
    </div>
  )
}
