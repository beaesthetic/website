import { Icon } from '~/components/icon'
import { RichText } from '~/components/rich-text'
import { formatExpiry } from '~/content/promo'
import type { Promo } from '~/content/schemas'

/** One promotion: picture, title, validity and rich-text description. */
export function PromoCard({ promo }: { promo: Promo }) {
  return (
    <article className="flex-1 overflow-hidden rounded-3xl bg-white">
      <img
        src={promo.image}
        alt=""
        loading="lazy"
        decoding="async"
        className="aspect-[4/3] w-full bg-sand object-cover"
      />
      <div className="p-6">
        <h2 className="font-display text-[26px] leading-tight font-normal">{promo.name}</h2>
        <p className="mt-2 flex items-center gap-2 text-sm text-muted">
          <Icon name="calendarClock" size={18} />
          <span>
            {promo.expiryDate ? `Fino al ${formatExpiry(promo.expiryDate)}` : 'Per sempre'}
          </span>
        </p>
        <RichText html={promo.description} className="mt-3 leading-[1.65] text-body" />
      </div>
    </article>
  )
}
