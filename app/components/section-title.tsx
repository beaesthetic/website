import type { ReactNode } from 'react'

/** Centred uppercase section heading with the black divider used across the home sections. */
export function SectionTitle({
  children,
  className,
}: {
  children: ReactNode
  /** Use `flow-root` when the title sits in its own column, so its margins do not collapse. */
  className?: string
}) {
  return (
    <div className={className}>
      <h2 className="mb-3 text-center font-brand text-2xl leading-8 font-normal tracking-[.1em] uppercase">
        {children}
      </h2>
      <hr className="mx-12 my-4 border-black" />
    </div>
  )
}
