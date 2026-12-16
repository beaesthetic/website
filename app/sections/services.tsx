import { Link } from 'react-router'
import { SectionTitle } from '~/components/section-title'
import type { Service } from '~/content/schemas'

function ServiceCard({ service }: { service: Service }) {
  return (
    <Link
      to={`/services/${service.name}`}
      className="relative block border border-black/12 bg-white transition-transform duration-200 ease-in-out hover:z-10 hover:scale-110"
    >
      <div className="relative aspect-[1.3] overflow-hidden">
        <img
          src={service.thumbnail}
          alt=""
          loading="lazy"
          decoding="async"
          className="absolute inset-0 size-full object-cover"
        />
        <div
          data-mask
          className="absolute inset-0 bg-gradient-to-t from-black/[.11] via-black/40 to-black/[.11]"
        />
        <div className="relative flex h-full items-center justify-center p-4 text-center text-white">
          <div data-service-title className="w-full px-3">
            <hr className="mx-12 my-4 border-white" />
            <span className="font-brand text-2xl leading-[1.6rem] font-normal tracking-[.1em] break-words uppercase">
              {service.title}
            </span>
            <hr className="mx-12 my-4 border-white" />
          </div>
        </div>
      </div>
    </Link>
  )
}

export function Services({ services }: { services: readonly Service[] }) {
  return (
    <div className="vcontainer px-4 py-16">
      <SectionTitle className="flow-root">Trattamenti Professionali</SectionTitle>
      <div className="-mx-1 mt-3 -mb-1 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((service) => (
          <ServiceCard key={service.name} service={service} />
        ))}
      </div>
    </div>
  )
}
