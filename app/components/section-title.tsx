import type { ReactNode } from 'react'
import { cn } from '~/lib/cn'

/** Centred uppercase section heading with the black divider used across the home sections. */
export function SectionTitle({
  children,
  bold = false,
  className,
}: {
  children: ReactNode
  /** Services uses the regular weight; the other sections use bold. */
  bold?: boolean
  /** Use `flow-root` when the title sits in its own column, so its margins do not collapse. */
  className?: string
}) {
  return (
    <div className={className}>
      <h2
        className={cn(
          'mb-3 text-center font-brand text-2xl leading-8 tracking-[.1em] uppercase',
          bold ? 'font-bold' : 'font-normal',
        )}
      >
        {children}
      </h2>
      <hr className="mx-12 my-4 border-black" />
    </div>
  )
}
