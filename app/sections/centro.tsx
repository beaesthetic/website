import { partners } from '~/data/partners'

export function Centro() {
  return (
    <div className="page-container flex flex-wrap items-center gap-x-14 gap-y-10 pt-24 pb-6 sm:pt-28">
      <div className="aspect-[4/3] min-w-0 flex-[1_1_400px] overflow-hidden rounded-[28px] bg-sand">
        <img
          src="/img/centro1.jpg"
          alt="La reception del centro BeAesthetic"
          loading="lazy"
          decoding="async"
          className="size-full object-cover"
        />
      </div>
      <div className="min-w-0 flex-[1_1_400px]">
        <p className="mb-4 text-sm font-medium tracking-[.18em] text-muted uppercase">Il centro</p>
        <h2 className="mb-5 font-display text-4xl leading-[1.1] font-light sm:text-[44px]">
          Un posto <em>tutto per te</em>, a Cagli.
        </h2>
        <p className="mb-7 text-lg text-body">
          Lavoriamo con marchi professionali selezionati, per trattamenti scelti con cura.
        </p>
        <div id="partners" className="rounded-3xl bg-white px-8 py-6">
          <p className="mb-4 text-[13px] font-medium tracking-[.14em] text-muted uppercase">
            I nostri marchi
          </p>
          <div className="flex flex-wrap items-center gap-x-11 gap-y-5">
            {partners.map((partner) => (
              <a
                key={partner.name}
                href={partner.link}
                target="_blank"
                rel="noopener noreferrer"
                className="block"
              >
                <img
                  src={partner.picture}
                  alt={partner.name}
                  height={partner.logoHeight}
                  loading="lazy"
                  decoding="async"
                  style={{ height: partner.logoHeight }}
                  className="block w-auto"
                />
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
