import { Badge } from '#/components/ui/badge'
import { Card } from '#/components/ui/card'
import SectionHeading from '#/components/section-heading'
import { resume } from '#/data/resume'

const chipColors = ['paper', 'gold', 'coral', 'blue'] as const

function Skills() {
  return (
    <section id="skills" className="scroll-mt-24">
      <div className="mx-auto max-w-5xl px-4 py-16 md:px-6">
        <SectionHeading kicker="Toolbox" title="Skills" />
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {resume.skillGroups.map((group) => (
            <Card key={group.category}>
              <h3 className="mb-4 font-display text-lg uppercase">
                {group.category}
              </h3>
              <div className="flex flex-wrap gap-2">
                {group.skills.map((skill, i) => (
                  <Badge key={skill} color={chipColors[i % chipColors.length]}>
                    {skill}
                  </Badge>
                ))}
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Skills
