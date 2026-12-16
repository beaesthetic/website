import { SectionTitle } from '~/components/section-title'
import { timetable } from '~/data/timetable'

const MAP_SRC =
  'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2891.960246376781!2d12.660899716166387!3d43.54487056744565!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x132c51181e625d41%3A0xac6dbc829f0e3f34!2sBeAesthetic!5e0!3m2!1sit!2sit!4v1651514715812!5m2!1sit!2sit'

export function WhereIAm() {
  return (
    <div className="vcontainer px-4 py-16 text-black">
      <div className="-m-3 grid md:grid-cols-2">
        <div className="p-3">
          <SectionTitle bold>Dove Sono</SectionTitle>
          <div className="mx-auto h-[400px] text-center">
            <iframe
              title="Mappa: dove si trova BeAesthetic"
              src={MAP_SRC}
              width="100%"
              height="400"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
        <div id="timetables" className="p-3">
          <SectionTitle bold>Orari</SectionTitle>
          <table className="mx-auto mt-8 border-separate border-spacing-[2px] text-center font-brand text-xl leading-8 font-normal tracking-[.0125em]">
            <tbody>
              {timetable.map((slot) => (
                <tr key={slot.day} className="px-4">
                  <td className="pr-4 text-right">{slot.day}</td>
                  <td className="pl-4 text-left">{slot.time}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
