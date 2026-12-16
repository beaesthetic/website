import { Link } from 'react-router'
import { business } from '~/data/business'
import { contacts } from '~/data/contacts'
import { Icon } from './icon'

export function Footer() {
  return (
    <footer className="border-t border-line bg-cream">
      <div className="page-container flex flex-wrap items-center justify-between gap-x-8 gap-y-4 py-8 text-sm text-muted">
        <div>
          © <span suppressHydrationWarning>{new Date().getFullYear()}</span> {business.name} · P.
          IVA {business.vat}
        </div>
        <ul className="flex list-none flex-wrap gap-x-6 gap-y-2 p-0">
          {contacts.map((contact) => (
            <li key={contact.icon}>
              <a
                href={contact.href}
                target={contact.icon === 'phone' ? undefined : '_blank'}
                rel={contact.icon === 'phone' ? undefined : 'noopener noreferrer'}
                className="inline-flex items-center gap-2 hover:text-clay"
              >
                <Icon name={contact.icon} size={18} />
                {contact.name}
              </a>
            </li>
          ))}
        </ul>
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
          <span>Sito di Andrea Petreti</span>
          <span aria-hidden="true">|</span>
          <Link
            to="/privacy-policy/"
            reloadDocument
            className="underline hover:text-clay"
            target="_blank"
            rel="noopener noreferrer"
          >
            Privacy Policy
          </Link>
        </div>
      </div>
    </footer>
  )
}
