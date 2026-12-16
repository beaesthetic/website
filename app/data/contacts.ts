import type { IconName } from '~/components/icon'

export type Contact = {
  icon: Extract<IconName, 'phone' | 'instagram' | 'whatsapp'>
  name: string
  href: string
}

export const contacts: readonly Contact[] = [
  { icon: 'phone', name: '+39 351 52 53 634', href: 'tel:+393515253634' },
  {
    icon: 'instagram',
    name: 'centro.beaesthetic',
    href: 'https://www.instagram.com/centro.beaesthetic/',
  },
  { icon: 'whatsapp', name: '+39 351 52 53 634', href: 'https://wa.me/393515253634' },
]

/** The WhatsApp link, used by every "Prenota" button. */
export const whatsappHref = contacts.find((c) => c.icon === 'whatsapp')?.href ?? ''
