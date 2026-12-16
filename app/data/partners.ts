export type Partner = {
  name: string
  picture: string
  link: string
  /** Logo height in px: tuned so wide and compact logos carry the same visual weight. */
  logoHeight: number
}

export const partners: readonly Partner[] = [
  {
    name: 'E-Brand',
    picture: '/img/partners/ebrand.svg',
    link: 'https://www.ebranditalia.com/it/',
    logoHeight: 40,
  },
  {
    name: 'Passione Unghie',
    picture: '/img/partners/passione-unghie.png',
    link: 'https://www.passioneunghie.com/',
    logoHeight: 20,
  },
  {
    name: 'Dermatrophine Pro',
    picture: '/img/partners/dermatrophyne.jpg',
    link: 'https://www.dermatrophine.it/it/',
    logoHeight: 38,
  },
]
