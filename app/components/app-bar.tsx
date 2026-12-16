import { useState } from 'react'
import { Link, useLocation } from 'react-router'
import { whatsappHref } from '~/data/contacts'
import { nav, type NavItem } from '~/data/nav'
import { cn } from '~/lib/cn'
import { Icon } from './icon'
import { buttonVariants } from './ui/button'
import { Sheet, SheetContent } from './ui/sheet'

export function Logo({ className }: { className?: string }) {
  return (
    <img
      src="/img/be-aesthetic-fit.svg"
      alt="BeAesthetic centro estetico"
      width={126}
      height={56}
      className={cn('h-12 w-auto sm:h-14', className)}
    />
  )
}

function useIsActive() {
  const { pathname } = useLocation()
  return (item: NavItem) =>
    item.activePrefix !== undefined && pathname.startsWith(item.activePrefix)
}

export function AppBar() {
  const [open, setOpen] = useState(false)
  const isActive = useIsActive()

  return (
    <header className="sticky top-0 z-10 border-b border-line/70 bg-cream/90 backdrop-blur">
      <div className="page-container flex h-(--header-h) items-center justify-between gap-6">
        <Link to="/" aria-label="BeAesthetic, home" className="shrink-0">
          <Logo />
        </Link>
        <nav
          aria-label="Principale"
          className="hidden items-center gap-7 text-[15px] font-medium md:flex"
        >
          {nav.map((item) => (
            <Link
              key={item.label}
              to={item.to}
              data-active={isActive(item)}
              className="border-b-2 border-transparent py-1 transition-colors hover:text-clay data-[active=true]:border-clay"
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <a href={whatsappHref} className={cn(buttonVariants(), 'hidden md:inline-flex')}>
          Prenota su WhatsApp
        </a>
        <Sheet open={open} onOpenChange={setOpen}>
          <button
            type="button"
            className={cn(buttonVariants({ variant: 'icon', size: 'none' }), 'md:hidden')}
            aria-label="Apri il menu"
            onClick={() => setOpen(true)}
          >
            <Icon name="menu" />
          </button>
          <SheetContent>
            <div className="px-6 py-6">
              <Logo />
            </div>
            <hr className="border-line" />
            <div className="flex flex-col py-3">
              {nav.map((item) => (
                <Link
                  key={item.label}
                  to={item.to}
                  data-active={isActive(item)}
                  onClick={() => setOpen(false)}
                  className="flex min-h-12 items-center px-6 font-display text-2xl font-light hover:bg-sand/60 data-[active=true]:text-clay"
                >
                  {item.label}
                </Link>
              ))}
            </div>
            <div className="px-6 pb-8">
              <a
                href={whatsappHref}
                onClick={() => setOpen(false)}
                className={cn(buttonVariants(), 'w-full')}
              >
                Prenota su WhatsApp
              </a>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  )
}
