import { Link } from 'react-router'
import { Icon } from '~/components/icon'
import type { Promo } from '~/content/schemas'

/** The latest active promotion, shown in the contact bar. Renders nothing without one. */
export function PromoBanner({ promo }: { promo: Promo | undefined }) {
  if (!promo) return null
  return (
    <div className="-m-3 flex flex-wrap items-center justify-center">
      <div className="mr-1 max-w-[8.3333%] flex-[0_0_8.3333%] p-3 text-right">
        <Icon name="newspaper" size="1.5em" className="inline text-black/54" />
      </div>
      <div className="max-w-[83.3333%] flex-[0_0_83.3333%] p-3">
        <div className="-m-3 flex flex-wrap items-center justify-center">
          <div className="w-full pt-2">
            <span className="mr-1 text-[1.2em]">Promo attive</span>
          </div>
          <div className="w-full truncate">
            <Link to="/promo" className="text-black underline">
              <span data-promo-text>
                <span className="mr-1 text-[1.1em]">{promo.name}</span>
                <span>{promo.description}</span>
              </span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
