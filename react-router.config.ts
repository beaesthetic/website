import type { Config } from '@react-router/dev/config'
import { assertServicesNotEmpty, closeFirestore, fetchServices } from './app/content/services'

export default {
  appDirectory: 'app',
  // Static site on GitHub Pages: no server, every route is prerendered at build time.
  ssr: false,
  async prerender() {
    // The prerendered HTML is only as good as this read. An empty or failed read must stop the
    // build, so an empty site is never deployed (see wayfinder: Deploy and CI).
    const services = await fetchServices()
    assertServicesNotEmpty(services)
    await closeFirestore()
    // Services added to Firestore after this build are served through 404.html (clientLoader)
    // until the next rebuild.
    return [
      '/',
      '/promo',
      ...services.map((service) => `/services/${encodeURIComponent(service.name)}`),
    ]
  },
} satisfies Config
