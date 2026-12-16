import { buttonVariants } from '~/components/ui/button'
import { business } from '~/data/business'
import { whatsappHref } from '~/data/contacts'
import { timetable } from '~/data/timetable'
import { cn } from '~/lib/cn'

const MAP_SRC =
  'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2891.960246376781!2d12.660899716166387!3d43.54487056744565!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x132c51181e625d41%3A0xac6dbc829f0e3f34!2sBeAesthetic!5e0!3m2!1sit!2sit!4v1651514715812!5m2!1sit!2sit'
const MAPS_LINK = 'https://www.google.com/maps/search/?api=1&query=Via+Sant%27Albertino+Cagli'

export function Contact() {
  return (
    <div className="page-container pt-24 pb-24 sm:pt-28">
      <div className="flex flex-wrap gap-x-14 gap-y-12">
        <div id="orari" className="min-w-0 flex-[1_1_400px]">
          <h2 className="mb-7 font-display text-[44px] leading-[1.1] font-light">Orari</h2>
          <table className="w-full text-lg">
            <tbody>
              {timetable.map((slot) => (
                <tr key={slot.day} className="border-b border-line">
                  <th
                    scope="row"
                    className={cn('py-4 text-left font-normal', slot.closed && 'text-muted')}
                  >
                    {slot.day}
                  </th>
                  <td className={cn('py-4 text-right', slot.closed && 'text-muted')}>
                    {slot.time}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div
          id="contatti"
          className="min-w-0 flex-[1_1_400px] rounded-[28px] bg-ink p-8 text-cream sm:p-12"
        >
          <h2 className="mb-5 font-display text-4xl leading-[1.15] font-light">Vieni a trovarci</h2>
          <address className="mb-6 text-lg not-italic">
            {business.addressLines.map((line) => (
              <div key={line}>{line}</div>
            ))}
          </address>
          <p className="mb-8 text-lg">
            Tel.{' '}
            <a href="tel:+393515253634" className="border-b border-cream hover:text-sand">
              {business.phone}
            </a>
          </p>
          <div className="flex flex-wrap gap-3">
            <a href={whatsappHref} className={buttonVariants({ variant: 'light' })}>
              Scrivici su WhatsApp
            </a>
            <a
              href={MAPS_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className={buttonVariants({ variant: 'outline' })}
            >
              Apri in Maps
            </a>
          </div>
        </div>
      </div>
      <div className="mt-14 h-[360px] overflow-hidden rounded-[28px] bg-sand">
        <iframe
          title="Mappa: dove si trova BeAesthetic"
          src={MAP_SRC}
          width="100%"
          height="360"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>
    </div>
  )
}
