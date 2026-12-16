import { Link } from 'react-router'

function Message({ title, text }: { title: string; text: string }) {
  return (
    <div className="vcontainer flex min-h-[60vh] flex-col items-center justify-center px-3 pt-(--header-h) text-center font-brand">
      {/* Not a page worth indexing; React 19 hoists these into <head>. */}
      <title>{`${title} | BeAesthetic`}</title>
      <meta name="robots" content="noindex" />
      <h1 className="mb-3 text-2xl leading-8 font-normal tracking-[.1em] uppercase">{title}</h1>
      <hr className="mb-4 w-1/2 border-black" />
      <p className="mb-6 text-sm text-black/60">{text}</p>
      <Link to="/" className="text-sm text-black underline">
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
