import { usePromos, useServices } from '~/content/queries'
import { fetchPromos, latestActivePromo } from '~/content/promo'
import { fetchServices } from '~/content/services'
import { pageMeta } from '~/lib/seo'
import { Hero } from '~/sections/hero'
import { Partners } from '~/sections/partners'
import { Services } from '~/sections/services'
import { WhereIAm } from '~/sections/where-i-am'
import type { Route } from './+types/home'

// Runs at build time (prerender); the result is baked into the static HTML.
export async function loader() {
  const [services, promos] = await Promise.all([fetchServices(), fetchPromos()])
  return { services, promos }
}

export function meta() {
  return pageMeta({
    title: 'BeAesthetic',
    description:
      'BeAesthetic, centro estetico a Cagli (PU): trattamenti viso, corpo, epilazione, mani, piedi e solarium. Prenota il tuo appuntamento.',
    path: '/',
  })
}

export default function Home({ loaderData }: Route.ComponentProps) {
  // Seeded from the build-time read, then refreshed quietly on the client.
  const { data: services = [] } = useServices(loaderData.services)
  const { data: promos = [] } = usePromos(loaderData.promos)
  return (
    <>
      <Hero promo={latestActivePromo(promos, new Date())} />
      <section id="services">
        <Services services={services} />
      </section>
      <section id="section-where-i-am">
        <WhereIAm />
      </section>
      <section id="partners">
        <Partners />
      </section>
    </>
  )
}
