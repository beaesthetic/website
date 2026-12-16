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
    <div id="promo-detail" className="overflow-x-clip pt-(--header-h)">
      <div id="promo-header" className="relative aspect-[2] md:aspect-[5]">
        <img
          src="/img/promo/promozione-bg.png"
          alt=""
          fetchPriority="high"
          decoding="async"
          className="absolute inset-0 size-full object-cover object-center"
        />
        <div
          data-mask
          className="absolute inset-0 bg-gradient-to-t from-black/20 via-black/50 to-black/20"
        />
        <div className="vcontainer relative flex h-full items-center font-brand text-2xl leading-normal text-white">
          <div className="ml-[8.3333%] w-10/12 p-3 sm:ml-[16.6667%] sm:w-8/12 md:ml-[25%] md:w-1/2">
            <h1 className="text-[1em] font-[inherit]">Promozioni</h1>
            <hr className="my-4 border-white" />
          </div>
        </div>
      </div>
      <div className="vcontainer mb-4 p-3">
        <ul id="promo-list" className="mt-3 -mx-1 -mb-1 flex list-none flex-wrap p-0">
          {active.map((promo) => (
            <li key={promo.name} className="flex w-full p-1 sm:w-1/2 lg:w-1/3">
              <PromoCard promo={promo} />
            </li>
          ))}
        </ul>
        {active.length === 0 && (
          <p className="mt-6 text-center font-brand text-sm text-black/60">
            Al momento non ci sono promozioni attive.
          </p>
        )}
      </div>
    </div>
  )
}
