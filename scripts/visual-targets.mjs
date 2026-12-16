// What the visual comparison checks. Each pair names the same UI region on the live Vue site
// (`live` selector) and on the new build (`local` selector). Images are masked on both sides.
export const LIVE_ORIGIN = 'https://www.beaesthetic.it'
export const LOCAL_ORIGIN = 'http://localhost:4173'
export const WIDTHS = [1440, 800, 390]

/** Selectors hidden on both sides before capture (consent dialog, fixed header when not the subject). */
export const HIDE_ALWAYS = ['#CybotCookiebotDialog', '#CybotCookiebotDialogBodyUnderlay']
export const HEADER = { live: '.v-app-bar', local: 'header' }

export const targets = {
  service: {
    path: '/services/face',
    pairs: [
      { name: 'header image', live: '#service-detail .v-image', local: '#service-header' },
      { name: 'title', live: '.service-header', local: '#service-header .vcontainer' },
      { name: 'descriptions', live: '#service-detail .row.my-5', local: '#service-body' },
      { name: 'footer', live: 'footer.v-footer', local: 'footer' },
    ],
  },
  promo: {
    path: '/promo',
    // Accepted deviation: the live page also lists expired promotions (the first card today).
    hide: { live: ['#promo-detail .row--dense > div >> nth=0'] },
    pairs: [
      { name: 'header image', live: '#promo-detail .v-image', local: '#promo-header' },
      { name: 'title', live: '.page-header', local: '#promo-header .vcontainer' },
      { name: 'cards', live: '#promo-detail .row--dense', local: '#promo-list' },
      { name: 'footer', live: 'footer.v-footer', local: 'footer' },
    ],
  },
  home: {
    path: '/',
    pairs: [
      { name: 'hero', live: '.fill-viewport', local: '#hero' },
      // The contact bar only exists from 960px up (hidden-sm-and-down on the live site).
      {
        name: 'contact bar',
        live: '#contact-header',
        local: '#contact-header',
        minWidth: 960,
        // Accepted deviation: the live banner shows the latest promotion even when expired; ours
        // shows the latest active one, so the banner's text can differ. Its box is still compared.
        mask: { live: ['#contact-header .promo-content a'], local: ['[data-promo-text]'] },
      },
      {
        name: 'services',
        live: '#services',
        local: '#services',
        // Accepted deviation: the live titles break mid-word ("CORP / O"); ours wrap at words.
        mask: { live: ['#services .service-title'], local: ['[data-service-title]'] },
      },
      { name: 'where I am', live: '#section-where-i-am', local: '#section-where-i-am' },
      { name: 'timetable', live: '#timetables', local: '#timetables' },
      { name: 'partners', live: '#partners', local: '#partners' },
      { name: 'footer', live: 'footer.v-footer', local: 'footer' },
    ],
  },
  shell: {
    path: '/',
    pairs: [
      { name: 'app bar', live: '.v-app-bar', local: 'header', isHeader: true },
      // Anchored to the page bottom so it compares while other sections are still stubs.
      { name: 'footer', live: 'footer.v-footer', local: 'footer', fromBottom: true },
    ],
  },
}
