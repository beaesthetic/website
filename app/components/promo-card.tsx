import { Icon } from '~/components/icon'
import { RichText } from '~/components/rich-text'
import { formatExpiry } from '~/content/promo'
import type { Promo } from '~/content/schemas'

/** One promotion: title, validity, rich-text description and picture. */
export function PromoCard({ promo }: { promo: Promo }) {
  return (
    <article className="flex-1 font-brand">
      <h2 className="p-4 text-base leading-8 font-normal tracking-[.0125em] break-all">
        {promo.name}
      </h2>
      <p className="-mt-4 px-4 pb-4 text-[.8em] leading-[22px] tracking-[.0071428em] text-black/60">
        <Icon name="calendarClock" size="1.5em" className="mr-2 inline align-[-.3em]" />
        <span>{promo.expiryDate ? `Fino al ${formatExpiry(promo.expiryDate)}` : 'Per sempre'}</span>
      </p>
      <RichText
        html={promo.description}
        className="px-4 pb-4 text-[.9em] leading-[22px] tracking-[.0071428em] text-black/60"
      />
      <img
        src={promo.image}
        alt=""
        loading="lazy"
        decoding="async"
        className="aspect-square w-full max-w-[300px] object-cover"
      />
    </article>
  )
}
