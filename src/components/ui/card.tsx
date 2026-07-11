import { cn } from '#/lib/utils'

type CardProps = React.ComponentProps<'div'> & {
  hover?: boolean
}

export function Card({ className, hover = false, ...props }: CardProps) {
  return (
    <div
      className={cn(
        'border-3 border-ink bg-paper p-6 shadow-brutal',
        hover &&
          'transition-all hover:translate-x-1 hover:translate-y-1 hover:shadow-none',
        className,
      )}
      {...props}
    />
  )
}
