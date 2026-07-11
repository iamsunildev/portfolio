import { Card } from '#/components/ui/card'
import type { Stat } from '#/data/resume'

const statStyles = [
  'bg-gold -rotate-1',
  'bg-paper rotate-1',
  'bg-coral -rotate-1',
  'bg-paper rotate-1',
]

function Stats({ stat, index }: { stat: Stat; index: number }) {
  return (
    <Card key={stat.label} hover className={statStyles[index % 4]}>
      <p className="font-display text-3xl md:text-4xl">{stat.value}</p>
      <p className="mt-1 text-sm font-bold uppercase tracking-wide">
        {stat.label}
      </p>
    </Card>
  )
}

export default Stats
