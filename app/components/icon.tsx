import {
  mdiArrowRight,
  mdiCalendarClock,
  mdiChevronLeft,
  mdiChevronRight,
  mdiInstagram,
  mdiMenu,
  mdiNewspaper,
  mdiPhone,
  mdiWhatsapp,
} from '@mdi/js'
import { cn } from '~/lib/cn'

// Only the six icons the site uses; each import is tree-shaken to a single path string.
const icons = {
  arrowRight: mdiArrowRight,
  calendarClock: mdiCalendarClock,
  chevronLeft: mdiChevronLeft,
  chevronRight: mdiChevronRight,
  instagram: mdiInstagram,
  menu: mdiMenu,
  newspaper: mdiNewspaper,
  phone: mdiPhone,
  whatsapp: mdiWhatsapp,
} as const

export type IconName = keyof typeof icons

export function Icon({
  name,
  size = 24,
  className,
}: {
  name: IconName
  size?: number | string
  className?: string
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="currentColor"
      aria-hidden="true"
      className={cn('shrink-0', className)}
    >
      <path d={icons[name]} />
    </svg>
  )
}
