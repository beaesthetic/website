import { Link } from 'react-router'
import { Icon } from '~/components/icon'
import type { Service } from '~/content/schemas'

function ServiceCard({ service, index }: { service: Service; index: number }) {
  return (
    <Link to={`/services/${service.name}`} className="group block">
      <div className="aspect-[4/5] overflow-hidden rounded-3xl bg-sand">
        <img
          src={service.thumbnail}
          alt=""
          loading="lazy"
          decoding="async"
          className="size-full object-cover transition-transform duration-500 group-hover:scale-105 motion-reduce:transition-none"
        />
      </div>
      <div className="flex items-baseline justify-between gap-4 px-1 pt-4">
        <div>
          <span className="text-[13px] font-semibold text-clay">
            {String(index + 1).padStart(2, '0')}
          </span>
          <h3 className="font-display text-[28px] leading-tight font-normal">{service.title}</h3>
        </div>
        <Icon
          name="arrowRight"
          className="transition-transform duration-300 group-hover:translate-x-1.5 motion-reduce:transition-none"
        />
      </div>
    </Link>
  )
}

export function Services({ services }: { services: readonly Service[] }) {
  return (
    <>
      <div className="border-y border-line px-4 py-6 text-center font-display text-[clamp(1.25rem,2.4vw,1.875rem)] font-light text-muted italic">
        Viso · Corpo · Epilazione · Mani · Piedi · Solarium
      </div>
      <div className="page-container pt-20 pb-6 sm:pt-24">
        <div className="mb-12 flex flex-wrap items-end justify-between gap-5">
          <h2 className="font-display text-5xl leading-[1.05] font-light tracking-[-.01em]">
            I nostri
            <br />
            <em>trattamenti</em>
          </h2>
          <p className="max-w-[26em] text-body">
            Ogni percorso parte da un ascolto: scegli quello che fa per te e prenota quando vuoi.
          </p>
        </div>
        <div className="grid gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => (
            <ServiceCard key={service.name} service={service} index={index} />
          ))}
        </div>
      </div>
    </>
  )
}
