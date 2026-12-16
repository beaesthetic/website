import type { Promo } from '~/content/schemas'
import { PromoBanner } from '~/sections/promo-banner'
import { contacts } from '~/data/contacts'
import { IconWithText } from '~/components/icon-with-text'
import { Icon } from '~/components/icon'

const phone = contacts.find((c) => c.icon === 'phone')
const social = contacts.filter((c) => c.icon !== 'phone')

/** Full-height photo with the contact bar pinned under the fixed header (desktop only). */
export function Hero({ promo }: { promo: Promo | undefined }) {
  return (
    <div id="hero" className="relative h-screen pt-(--header-h)">
      <img
        src="/img/centro1.jpg"
        alt=""
        fetchPriority="high"
        decoding="async"
        className="absolute inset-0 size-full object-cover"
      />
      <div data-mask className="absolute inset-0 bg-gradient-to-b from-black/[.11] to-black/40" />
      <div
        id="contact-header"
        className="relative hidden bg-antique font-brand text-[0.7em] md:block"
      >
        <div className="grid grid-cols-12 items-center">
          <div className="col-span-2 col-start-2 p-3">
            <div className="flex flex-wrap text-black">
              {social.map((contact) => (
                <IconWithText
                  key={contact.icon}
                  icon={contact.icon}
                  href={contact.href}
                  iconSize="1.4em"
                  label={contact.name}
                />
              ))}
            </div>
          </div>
          <div id="promo-banner-slot" className="col-span-5 p-3">
            <PromoBanner promo={promo} />
          </div>
          <div className="col-span-2 col-start-11 p-3">
            {phone && (
              <a href={phone.href} className="flex items-center no-underline">
                <Icon name="phone" size="1.5em" className="mr-1 text-black/54" />
                <span className="text-black">{phone.name}</span>
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
