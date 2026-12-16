import * as Dialog from '@radix-ui/react-dialog'
import type { ComponentProps } from 'react'
import { cn } from '~/lib/cn'

// shadcn-style Sheet, sliding in from the right (the mobile menu).
export const Sheet = Dialog.Root
export const SheetClose = Dialog.Close

export function SheetContent({
  className,
  children,
  ...props
}: ComponentProps<typeof Dialog.Content>) {
  return (
    <Dialog.Portal>
      <Dialog.Overlay className="fixed inset-0 z-[200] bg-ink/50" />
      <Dialog.Content
        className={cn(
          'fixed inset-y-0 right-0 z-[201] w-72 max-w-[85vw] overflow-y-auto bg-cream shadow-xl outline-none',
          className,
        )}
        {...props}
      >
        <Dialog.Title className="sr-only">Menu</Dialog.Title>
        <Dialog.Description className="sr-only">Navigazione del sito</Dialog.Description>
        {children}
      </Dialog.Content>
    </Dialog.Portal>
  )
}
