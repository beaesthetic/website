// What the visual comparison checks. Each pair names the same UI region on the live Vue site
// (`live` selector) and on the new build (`local` selector). Images are masked on both sides.
export const LIVE_ORIGIN = 'https://www.beaesthetic.it'
export const LOCAL_ORIGIN = 'http://localhost:4173'
export const WIDTHS = [1440, 800, 390]

/** Selectors hidden on both sides before capture (consent dialog, fixed header when not the subject). */
export const HIDE_ALWAYS = ['#CybotCookiebotDialog', '#CybotCookiebotDialogBodyUnderlay']
export const HEADER = { live: '.v-app-bar', local: 'header' }

export const targets = {
  shell: {
    path: '/',
    pairs: [
      { name: 'app bar', live: '.v-app-bar', local: 'header', isHeader: true },
      // Anchored to the page bottom so it compares while other sections are still stubs.
      { name: 'footer', live: 'footer.v-footer', local: 'footer', fromBottom: true },
    ],
  },
}
