import { useEffect, useRef, useState } from 'react'
import { Icon } from '~/components/icon'
import { SectionTitle } from '~/components/section-title'
import { partners } from '~/data/partners'
import { cn } from '~/lib/cn'

/** Horizontally scrollable partner logos with prev/next arrows (disabled when nothing overflows). */
export function Partners() {
  const track = useRef<HTMLDivElement>(null)
  const [overflow, setOverflow] = useState({ prev: false, next: false })

  useEffect(() => {
    const el = track.current
    if (!el) return
    const update = () =>
      setOverflow({
        prev: el.scrollLeft > 0,
        next: el.scrollLeft + el.clientWidth < el.scrollWidth - 1,
      })
    update()
    el.addEventListener('scroll', update, { passive: true })
    const observer = new ResizeObserver(update)
    observer.observe(el)
    return () => {
      el.removeEventListener('scroll', update)
      observer.disconnect()
    }
  }, [])

  const scroll = (direction: 1 | -1) =>
    track.current?.scrollBy({
      left: direction * track.current.clientWidth * 0.8,
      behavior: 'smooth',
    })

  const arrow = (direction: 1 | -1, enabled: boolean) => (
    <button
      type="button"
      aria-label={direction === 1 ? 'Marchi successivi' : 'Marchi precedenti'}
      disabled={!enabled}
      onClick={() => scroll(direction)}
      className={cn(
        'flex min-w-[52px] flex-[0_1_52px] items-center justify-center',
        enabled ? 'cursor-pointer text-black/54' : 'pointer-events-none text-black/26',
      )}
    >
      <Icon name={direction === 1 ? 'chevronRight' : 'chevronLeft'} size={24} />
    </button>
  )

  return (
    <div className="vcontainer px-4 py-16">
      <SectionTitle className="flow-root">Marchi Selezionati</SectionTitle>
      <div className="-mx-1 mt-3 -mb-1 p-1">
        <div className="flex p-4">
          {arrow(-1, overflow.prev)}
          <div ref={track} className="flex-auto overflow-x-auto [scrollbar-width:none]">
            {/* mx-auto centres the logos when they fit and left-aligns them when they overflow;
                `justify-center` would push the first logos off-screen where scrolling cannot reach. */}
            <div className="mx-auto flex w-max items-center">
              {partners.map((partner) => (
                <a
                  key={partner.name}
                  href={partner.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mx-4 block shrink-0"
                >
                  <img
                    src={partner.picture}
                    alt={partner.name}
                    width={300}
                    height={60}
                    loading="lazy"
                    decoding="async"
                    className="aspect-[5] w-[300px] object-contain"
                  />
                </a>
              ))}
            </div>
          </div>
          {arrow(1, overflow.next)}
        </div>
      </div>
    </div>
  )
}
