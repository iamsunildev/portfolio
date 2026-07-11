import { ExternalLink, Github } from 'lucide-react'
import { Badge } from '#/components/ui/badge'
import { Card } from '#/components/ui/card'
import SectionHeading from '#/components/section-heading'
import { resume } from '#/data/resume'

function Projects() {
  return (
    <section id="projects" className="scroll-mt-24">
      <div className="mx-auto max-w-5xl px-4 py-16 md:px-6">
        <SectionHeading kicker="Things I've Built" title="Projects" />
        <div className="grid gap-6 md:grid-cols-3">
          {resume.projects.map((project) => (
            <Card key={project.title} hover className="flex flex-col">
              <h3 className="font-display text-xl uppercase">
                {project.title}
              </h3>
              <p className="mt-3 leading-relaxed">{project.description}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {project.tech.map((tech) => (
                  <Badge key={tech} color="gold" className="text-xs">
                    {tech}
                  </Badge>
                ))}
              </div>
              <div className="mt-auto flex gap-4 pt-5">
                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-bold uppercase underline decoration-2 underline-offset-4 hover:bg-gold"
                  >
                    <Github className="size-4" />
                    Code
                  </a>
                )}
                {project.live && (
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-bold uppercase underline decoration-2 underline-offset-4 hover:bg-gold"
                  >
                    <ExternalLink className="size-4" />
                    Live
                  </a>
                )}
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Projects
