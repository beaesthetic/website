import { whatsappHref } from '~/data/contacts'
import { weekdayHours } from '~/data/timetable'
import { buttonVariants } from '~/components/ui/button'

export function Hero() {
  return (
    <section
      id="hero"
      className="page-container flex flex-wrap items-center gap-x-14 gap-y-12 pt-8 pb-16 sm:pt-10 sm:pb-20"
    >
      <div className="min-w-0 flex-[1_1_440px]">
        <p className="mb-5 text-sm font-medium tracking-[.18em] text-muted uppercase">
          Centro estetico · Cagli (PU)
        </p>
        <h1 className="mb-6 font-display text-[clamp(2.75rem,6vw,4.75rem)] leading-[1.02] font-light tracking-[-.02em]">
          Prenditi cura di te, <em className="font-light text-clay">con calma.</em>
        </h1>
        <p className="mb-9 max-w-[30em] text-lg text-body sm:text-xl">
          Trattamenti viso, corpo, epilazione, mani, piedi e solarium, in un ambiente tranquillo nel
          cuore di Cagli.
        </p>
        <div className="flex flex-wrap items-center gap-4">
          <a href={whatsappHref} className={buttonVariants({ size: 'lg' })}>
            Prenota un appuntamento
          </a>
          <a
            href="/#services"
            className="border-b-2 border-ink px-2 py-4 font-semibold hover:text-clay"
          >
            Scopri i trattamenti
          </a>
        </div>
      </div>
      <div className="relative min-w-0 flex-[1_1_380px]">
        <div className="aspect-[4/5] overflow-hidden rounded-t-full rounded-b-[32px] bg-sand">
          <img
            src="/img/services/viso.jpg"
            alt="Trattamento viso con maschera naturale"
            fetchPriority="high"
            decoding="async"
            className="size-full object-cover object-[55%_50%]"
          />
        </div>
        <div className="absolute bottom-10 left-3 max-w-[220px] rounded-[20px] bg-white px-5 py-4 shadow-[0_12px_32px_rgba(43,33,28,.12)] sm:-left-6">
          <div className="text-[13px] font-medium tracking-[.12em] text-muted uppercase">Orari</div>
          <div className="mt-1 font-display text-[22px] leading-tight">
            Mar – Ven
            <br />
            {weekdayHours}
          </div>
        </div>
      </div>
    </section>
  )
}
