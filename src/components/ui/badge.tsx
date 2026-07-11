import { cva } from 'class-variance-authority'
import type { VariantProps } from 'class-variance-authority'
import { cn } from '#/lib/utils'

export const badgeVariants = cva(
  'inline-block border-2 border-ink px-3 py-1 text-sm font-bold shadow-brutal-sm',
  {
    variants: {
      color: {
        coral: 'bg-coral text-ink',
        blue: 'bg-blue text-white',
        gold: 'bg-gold text-ink',
        paper: 'bg-paper text-ink',
      },
    },
    defaultVariants: {
      color: 'paper',
    },
  },
)

type BadgeProps = React.ComponentProps<'span'> &
  VariantProps<typeof badgeVariants>

export function Badge({ className, color, ...props }: BadgeProps) {
  return (
    <span className={cn(badgeVariants({ color }), className)} {...props} />
  )
}
