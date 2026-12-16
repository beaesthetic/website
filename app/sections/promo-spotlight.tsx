import { Link } from 'react-router'
import { buttonVariants } from '~/components/ui/button'
import type { Promo } from '~/content/schemas'
import { plainText } from '~/lib/seo'

/** The latest active promotion, as a panel on the home. Renders nothing without one. */
export function PromoSpotlight({ promo }: { promo: Promo | undefined }) {
  if (!promo) return null
  return (
    <section id="promo" className="page-container mt-14">
      <div className="flex flex-wrap overflow-hidden rounded-[32px] bg-sand">
        <div className="min-w-0 flex-[1_1_380px] p-8 sm:p-14">
          <p className="mb-4 text-sm font-semibold tracking-[.18em] text-muted uppercase">
            Promo attive
          </p>
          <h2 className="mb-4 font-display text-4xl leading-[1.1] font-light sm:text-[44px]">
            {promo.name}
          </h2>
          {promo.description && (
            <p className="mb-7 max-w-[24em] text-lg text-body">
              {plainText(promo.description, 180)}
            </p>
          )}
          <Link to="/promo" className={buttonVariants({ variant: 'dark' })}>
            Scopri le promozioni
          </Link>
        </div>
        <div className="relative min-h-[260px] min-w-0 flex-[1_1_340px]">
          <img
            src={promo.image}
            alt=""
            loading="lazy"
            decoding="async"
            className="absolute inset-0 size-full object-cover"
          />
        </div>
      </div>
    </section>
  )
}
