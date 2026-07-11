import { Badge } from '#/components/ui/badge'
import { Card } from '#/components/ui/card'
import SectionHeading from '#/components/section-heading'
import { resume } from '#/data/resume'

function Experience() {
  return (
    <section id="experience" className="scroll-mt-24">
      <div className="mx-auto max-w-5xl px-4 py-16 md:px-6">
        <SectionHeading kicker="Where I've Worked" title="Experience" />
        <div className="flex flex-col gap-8">
          {resume.experience.map((job) => (
            <Card key={job.company} className="border-l-8">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h3 className="font-display text-2xl uppercase">
                    {job.company}
                  </h3>
                  <p className="mt-1 text-lg font-bold">{job.role}</p>
                </div>
                <Badge color="blue">{job.period}</Badge>
              </div>
              <ul className="mt-5 flex flex-col gap-3">
                {job.highlights.map((highlight) => (
                  <li key={highlight} className="flex gap-3 leading-relaxed">
                    <span
                      aria-hidden
                      className="mt-2 size-2.5 shrink-0 border-2 border-ink bg-coral"
                    />
                    {highlight}
                  </li>
                ))}
              </ul>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Experience
