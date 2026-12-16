import { cva } from 'class-variance-authority'

// shadcn-style variants, tuned to Vuetify's flat text button and round icon button.
export const buttonVariants = cva(
  'inline-flex cursor-pointer items-center justify-center whitespace-nowrap uppercase outline-none transition-colors focus-visible:ring-2 focus-visible:ring-black/40',
  {
    variants: {
      variant: {
        text: 'h-9 min-w-16 rounded px-4 font-normal tracking-[.0892857143em] text-black hover:bg-black/5 data-[active=true]:bg-antique',
        icon: 'size-12 rounded-full text-black hover:bg-black/5',
      },
    },
    defaultVariants: { variant: 'text' },
  },
)
