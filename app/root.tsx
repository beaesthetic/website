import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { useState } from 'react'
import {
  isRouteErrorResponse,
  Links,
  Meta,
  Outlet,
  Scripts,
  ScrollRestoration,
  useRouteError,
} from 'react-router'
import { AppBar } from './components/app-bar'
import { Footer } from './components/footer'
import { NotFound, SomethingWentWrong } from './components/not-found'
import './app.css'

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="it">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
        {/* Cookie consent: must stay in <head> and run first so it can block other scripts. */}
        <script
          id="Cookiebot"
          src="https://consent.cookiebot.com/uc.js"
          data-cbid="8d2b4fee-a9ce-46ef-89c2-8082adcb4756"
          data-blockingmode="auto"
        />
        <Meta />
        <Links />
      </head>
      <body>
        {children}
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  )
}

export default function App() {
  const [queryClient] = useState(() => new QueryClient())
  return (
    <QueryClientProvider client={queryClient}>
      <AppBar />
      <main>
        <Outlet />
      </main>
      <Footer />
    </QueryClientProvider>
  )
}

/** Unknown URLs and unknown service slugs (a 404 thrown by a loader) land here, inside the shell. */
export function ErrorBoundary() {
  const error = useRouteError()
  const notFound = isRouteErrorResponse(error) && error.status === 404
  if (!notFound) console.error(error)
  return (
    <QueryClientProvider client={new QueryClient()}>
      <AppBar />
      <main>{notFound ? <NotFound /> : <SomethingWentWrong />}</main>
      <Footer />
    </QueryClientProvider>
  )
}
