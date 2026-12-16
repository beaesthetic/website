import { Link } from 'react-router'
import { buttonVariants } from './ui/button'

function Message({ title, text }: { title: string; text: string }) {
  return (
    <div className="page-container flex min-h-[60vh] flex-col items-center justify-center py-20 text-center">
      {/* Not a page worth indexing; React 19 hoists these into <head>. */}
      <title>{`${title} | BeAesthetic`}</title>
      <meta name="robots" content="noindex" />
      <h1 className="mb-4 font-display text-5xl leading-tight font-light">{title}</h1>
      <p className="mb-8 max-w-[28em] text-lg text-body">{text}</p>
      <Link to="/" className={buttonVariants({ variant: 'dark' })}>
        Torna alla home
      </Link>
    </div>
  )
}

export function NotFound() {
  return (
    <Message
      title="Pagina non trovata"
      text="L'indirizzo che hai aperto non esiste o non è più disponibile."
    />
  )
}

export function SomethingWentWrong() {
  return (
    <Message
      title="Qualcosa è andato storto"
      text="Non siamo riusciti a caricare la pagina. Riprova tra qualche istante."
    />
  )
}
