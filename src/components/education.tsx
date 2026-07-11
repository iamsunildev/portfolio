import { GraduationCap, MapPin } from 'lucide-react'
import { Badge } from '#/components/ui/badge'
import { Card } from '#/components/ui/card'
import SectionHeading from '#/components/section-heading'
import { resume } from '#/data/resume'

function Education() {
  return (
    <section id="education" className="scroll-mt-24">
      <div className="mx-auto max-w-5xl px-4 py-16 md:px-6">
        <SectionHeading kicker="Where I Studied" title="Education" />
        <div className="grid gap-6 md:grid-cols-2">
          {resume.education.map((item) => (
            <Card key={item.institution}>
              <div className="flex items-start justify-between gap-3">
                <span className="inline-flex border-2 border-ink bg-blue p-2 text-white shadow-brutal-sm">
                  <GraduationCap className="size-5" />
                </span>
                <Badge color="gold">{item.period}</Badge>
              </div>
              <h3 className="mt-4 font-display text-lg uppercase">
                {item.institution}
              </h3>
              <p className="mt-1 font-bold">{item.degree}</p>
              <p className="mt-2 inline-flex items-center gap-1.5 text-sm font-medium">
                <MapPin className="size-4" />
                {item.location}
              </p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Education
