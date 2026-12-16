import { data } from 'react-router'
import { ServiceDescription } from '~/components/service-description'
import { useService } from '~/content/queries'
import { fetchServices, findService } from '~/content/services'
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

  return (
    <div id="service-detail" className="overflow-x-clip pt-(--header-h)">
      <div id="service-header" className="relative aspect-[2] md:aspect-[5]">
        <img
          src={service.thumbnail}
          alt=""
          fetchPriority="high"
          decoding="async"
          className="absolute inset-0 size-full object-cover object-center"
        />
        <div
          data-mask
          className="absolute inset-0 bg-gradient-to-t from-black/20 via-black/50 to-black/20"
        />
        <div className="vcontainer relative flex h-full items-center font-brand text-2xl leading-normal text-white">
          <div className="ml-[8.3333%] w-10/12 p-3 sm:ml-[16.6667%] sm:w-8/12 md:ml-[25%] md:w-1/2">
            <h1 className="text-[1em] font-[inherit]">{service.title}</h1>
            <hr className="my-4 border-white" />
          </div>
        </div>
      </div>
      <div id="service-body" className="-mx-3 my-5">
        <div className="ml-[8.3333%] w-10/12 p-3 sm:ml-[16.6667%] sm:w-8/12 md:ml-[25%] md:w-1/2">
          {service.descriptions.map((description) => (
            <ServiceDescription key={description.name} {...description} />
          ))}
        </div>
      </div>
    </div>
  )
}
