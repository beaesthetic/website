import { data } from 'react-router'

// Any unmatched URL: throw a 404 so the root ErrorBoundary renders the not-found page in the shell.
export function clientLoader() {
  throw data(null, { status: 404 })
}

export default function NotFoundRoute() {
  return null
}
