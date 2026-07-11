import { Badge } from '#/components/ui/badge'

interface SectionHeadingProps {
  kicker: string
  title: string
}

function SectionHeading({ kicker, title }: SectionHeadingProps) {
  return (
    <div className="mb-10 flex flex-col items-start gap-3">
      <Badge color="gold" className="-rotate-2 uppercase">
        {kicker}
      </Badge>
      <h2 className="font-display text-4xl uppercase md:text-5xl">{title}</h2>
    </div>
  )
}

export default SectionHeading
