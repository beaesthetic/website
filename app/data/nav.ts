export type NavItem = {
  label: string
  to: string
  /** Highlight this item while the current path starts with this prefix. */
  activePrefix?: string
}

export const nav: readonly NavItem[] = [
  { label: 'Trattamenti', to: '/#services', activePrefix: '/services' },
  { label: 'Promozioni', to: '/promo', activePrefix: '/promo' },
  { label: 'Il centro', to: '/#centro' },
  { label: 'Orari', to: '/#orari' },
  { label: 'Contatti', to: '/#contatti' },
]
