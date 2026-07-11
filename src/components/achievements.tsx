import { Award, Medal, Star, Trophy } from 'lucide-react'
import { Card } from '#/components/ui/card'
import SectionHeading from '#/components/section-heading'
import { resume } from '#/data/resume'

const cardStyles = [
  { icon: Trophy, className: 'bg-paper -rotate-1' },
  { icon: Medal, className: 'bg-blue rotate-1 text-white' },
  { icon: Star, className: 'bg-coral rotate-1' },
  { icon: Award, className: 'bg-paper -rotate-1' },
]

function Achievements() {
  return (
    <section id="achievements" className="scroll-mt-24">
      <div className="mx-auto max-w-5xl px-4 py-16 md:px-6">
        <SectionHeading kicker="Bragging Rights" title="Achievements" />
        <div className="grid gap-6 md:grid-cols-2">
          {resume.achievements.map((achievement, i) => {
            const { icon: Icon, className } = cardStyles[i % cardStyles.length]
            return (
              <Card key={achievement.title} hover className={className}>
                <div className="flex items-center gap-3">
                  <span className="inline-flex border-2 text-black border-ink bg-paper p-2 shadow-brutal-sm">
                    <Icon className="size-5" />
                  </span>
                  <h3 className="font-display text-lg uppercase">
                    {achievement.title}
                  </h3>
                </div>
                <p className="mt-3 leading-relaxed">
                  {achievement.description}
                </p>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default Achievements
