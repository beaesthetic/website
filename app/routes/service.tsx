import { data } from 'react-router'
import { PageBanner } from '~/components/page-banner'
import { ServiceDescription } from '~/components/service-description'
import { buttonVariants } from '~/components/ui/button'
import { useService } from '~/content/queries'
import { fetchServices, findService } from '~/content/services'
import { whatsappHref } from '~/data/contacts'
import { pageMeta, plainText } from '~/lib/seo'
import type { Route } from './+types/service'

async function loadService(slug: string | undefined) {
  const service = findService(await fetchServices(), slug)
  if (!service) throw data(null, { status: 404 })
  return { service }
}

// Build time: runs for every slug listed in react-router.config.ts and is baked into the HTML.
export async function loader({ params }: Route.LoaderArgs) {
  return loadService(params.serviceName)
}

// Runtime: client navigations, and hard loads of a slug added after the last build (via 404.html).
export async function clientLoader({ params }: Route.ClientLoaderArgs) {
  return loadService(params.serviceName)
}

export function meta({ loaderData }: Route.MetaArgs) {
  const { service } = loaderData
  const text = service.description ?? service.descriptions.find((d) => d.description)?.description
  return pageMeta({
    title: `${service.title} | BeAesthetic`,
    description: text
      ? plainText(text)
      : `${service.title} presso BeAesthetic a Cagli (PU). Scopri i trattamenti e prenota.`,
    path: `/services/${encodeURIComponent(service.name)}`,
    image: service.thumbnail,
  })
}

export default function ServicePage({ loaderData, params }: Route.ComponentProps) {
  // Seeded from the loader, then refreshed quietly so visitors see current content.
  const { data: fresh } = useService(params.serviceName, loaderData.service)
  const service = fresh ?? loaderData.service
  const message = encodeURIComponent(`Buongiorno, vorrei informazioni su: ${service.title}`)

  return (
    <div id="service-detail">
      <PageBanner image={service.thumbnail} title={service.title} />
      <div id="service-body" className="page-container max-w-[920px] py-14 sm:py-20">
        {service.descriptions.map((description) => (
          <ServiceDescription key={description.name} {...description} />
        ))}
        <div className="mt-14 flex flex-wrap items-center justify-between gap-6 rounded-[28px] bg-sand p-8 sm:p-10">
          <p className="max-w-[20em] font-display text-3xl leading-tight font-light">
            Vuoi prenotare o sapere di più?
          </p>
          <a href={`${whatsappHref}?text=${message}`} className={buttonVariants({ size: 'lg' })}>
            Scrivici su WhatsApp
          </a>
        </div>
      </div>
    </div>
  )
}
