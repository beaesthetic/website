import { PageBanner } from '~/components/page-banner'
import { PromoCard } from '~/components/promo-card'
import { usePromos } from '~/content/queries'
import { activePromos, fetchPromos } from '~/content/promo'
import { pageMeta } from '~/lib/seo'
import type { Route } from './+types/promo'

// Build time: the promotions are read once and baked into the HTML.
export async function loader() {
  return { promos: await fetchPromos() }
}

// Runtime: a promotion that expired since the last build must not appear, so the client re-reads.
export async function clientLoader() {
  return { promos: await fetchPromos() }
}

export function meta() {
  return pageMeta({
    title: 'Promozioni | BeAesthetic',
    description:
      'Le promozioni attive di BeAesthetic a Cagli: scopri le offerte su trattamenti estetici e solarium.',
    path: '/promo',
  })
}

export default function PromoPage({ loaderData }: Route.ComponentProps) {
  const { data: promos = [] } = usePromos(loaderData.promos)
  const active = activePromos(promos, new Date())

  return (
    <div id="promo-detail">
      <PageBanner image="/img/promo/promozione-bg.png" title="Promozioni" />
      <div className="page-container py-14 sm:py-20">
        <ul id="promo-list" className="grid list-none gap-6 p-0 sm:grid-cols-2 lg:grid-cols-3">
          {active.map((promo) => (
            <li key={promo.name} className="flex">
              <PromoCard promo={promo} />
            </li>
          ))}
        </ul>
        {active.length === 0 && (
          <p className="text-center text-lg text-muted">
            Al momento non ci sono promozioni attive.
          </p>
        )}
      </div>
    </div>
  )
}
