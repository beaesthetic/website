import { cva } from 'class-variance-authority'

// shadcn-style variants for the pill buttons of the "Argilla" design.
export const buttonVariants = cva(
  'inline-flex cursor-pointer items-center justify-center rounded-full font-semibold whitespace-nowrap outline-none transition-colors focus-visible:ring-2 focus-visible:ring-ink/60 focus-visible:ring-offset-2 focus-visible:ring-offset-cream',
  {
    variants: {
      variant: {
        primary: 'bg-clay text-white hover:bg-clay-dark',
        dark: 'bg-ink text-white hover:bg-black',
        light: 'bg-cream text-ink hover:bg-white',
        outline: 'border border-cream text-cream hover:bg-cream/10',
        icon: 'size-12 text-ink hover:bg-ink/5',
      },
      size: {
        md: 'px-6 py-3 text-[15px]',
        lg: 'px-8 py-4 text-base',
        none: '',
      },
    },
    defaultVariants: { variant: 'primary', size: 'md' },
  },
)
