export type NavItem = {
  label: string
  to: string
  /** Highlight this item while the current path starts with this prefix. */
  activePrefix?: string
}

export const nav: readonly NavItem[] = [
  { label: 'Trattamenti', to: '/#services', activePrefix: '/services' },
  { label: 'Dove', to: '/#section-where-i-am' },
  { label: 'Orari', to: '/#timetables' },
  { label: 'Marchi', to: '/#partners' },
  { label: 'Contatti', to: '/#contacts' },
  { label: 'Promozioni', to: '/promo', activePrefix: '/promo' },
]
