import { business } from '~/data/business'
import { contacts } from '~/data/contacts'
import { IconWithText } from './icon-with-text'

export function Footer() {
  return (
    <footer id="contacts" className="bg-antique text-black">
      <div className="p-4 text-center text-[0.875rem] leading-[1.375rem] tracking-[.0071428571em] text-black/60">
        <div className="vcontainer">
          <div className="grid items-center md:grid-cols-2">
            <div className="p-3 text-left font-brand">
              {business.name}
              <br />
              {business.addressLines.map((line) => (
                <span key={line}>
                  {line}
                  <br />
                </span>
              ))}
              Tel. {business.phone}
              <br />
              P. iva {business.vat}
              <br />
            </div>
            <div className="p-3">
              <div className="mb-2 font-brand font-bold">Contatti</div>
              <div className="inline-flex flex-wrap">
                {contacts.map((contact) => (
                  <div key={contact.icon} className="mr-4 flex-auto">
                    <IconWithText icon={contact.icon} href={contact.href} title={contact.name} />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="vcontainer px-3 py-3">
        <hr className="border-black/12" />
      </div>
      <div className="p-4 text-right font-brand text-[0.7em] leading-[1.375rem] tracking-[.0071428571em]">
        <span suppressHydrationWarning>{new Date().getFullYear()}</span> — {business.name} - Site by
        Andrea Petreti
        <span className="mx-2">|</span>
        <a className="underline" href="/privacy-policy/" target="_blank" rel="noopener noreferrer">
          Privacy Policy
        </a>
      </div>
    </footer>
  )
}
