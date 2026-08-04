import { ArrowUpRight, GraduationCap, MapPin } from 'lucide-react'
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
              <a
                href={item.url}
                target="_blank"
                rel="noreferrer"
                title={`Visit ${item.institution}`}
                className="group mt-4 inline-flex items-center gap-1.5"
              >
                <h3 className="font-display text-lg uppercase underline decoration-transparent decoration-3 underline-offset-4 transition-colors group-hover:decoration-coral">
                  {item.institution}
                </h3>
                <ArrowUpRight className="size-5 shrink-0 text-coral transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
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
