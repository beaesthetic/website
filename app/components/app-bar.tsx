import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router'
import { nav, type NavItem } from '~/data/nav'
import { cn } from '~/lib/cn'
import { Icon } from './icon'
import { buttonVariants } from './ui/button'
import { Sheet, SheetContent } from './ui/sheet'

export function Logo() {
  return (
    <img
      src="/img/be-aesthetic-fit.png"
      alt="BeAesthetic"
      width={190}
      height={85}
      className="aspect-[2.24] w-full max-w-[190px] object-contain"
    />
  )
}

function useIsActive() {
  const { pathname } = useLocation()
  return (item: NavItem) =>
    item.activePrefix !== undefined && pathname.startsWith(item.activePrefix)
}

export function AppBar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const isActive = useIsActive()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 0)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-[5] flex h-(--header-h) items-center bg-white transition-shadow',
        scrolled && 'shadow-appbar',
      )}
    >
      <div className="vcontainer flex items-center px-4 md:px-0">
        <Link
          to="/"
          aria-label="BeAesthetic, home"
          className="max-w-[190px] min-w-0 flex-1 basis-0"
        >
          <Logo />
        </Link>
        <div className="flex-1 basis-0" />
        <nav aria-label="Principale" className="hidden font-brand text-[10.8px] md:flex">
          {nav.map((item) => (
            <Link
              key={item.label}
              to={item.to}
              data-active={isActive(item)}
              className={buttonVariants()}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <Sheet open={open} onOpenChange={setOpen}>
          <button
            type="button"
            className={cn(buttonVariants({ variant: 'icon' }), 'md:hidden')}
            aria-label="Apri il menu"
            onClick={() => setOpen(true)}
          >
            <Icon name="menu" />
          </button>
          <SheetContent>
            <div className="px-4 py-5">
              <Logo />
            </div>
            <hr className="mb-5 border-black/12" />
            {nav.map((item) => (
              <Link
                key={item.label}
                to={item.to}
                data-active={isActive(item)}
                onClick={() => setOpen(false)}
                className="flex min-h-12 items-center px-4 text-base text-black/87 hover:bg-black/5 data-[active=true]:bg-antique"
              >
                {item.label}
              </Link>
            ))}
          </SheetContent>
        </Sheet>
      </div>
    </header>
  )
}
