import { Mail } from 'lucide-react'
import { ButtonLink } from '#/components/ui/button'
import SocialIcon from '#/components/social-icon'
import { resume } from '#/data/resume'
import Stats from './stats'
import PhotoFrame from './photo-frame'

function Hero() {
  return (
    <section id="about" className="scroll-mt-24">
      <div className="mx-auto max-w-5xl px-4 py-16 md:px-6 md:py-20">
        <div className="grid items-center gap-12 lg:grid-cols-[1fr_auto] lg:gap-16">
          <div>
            <p className="mb-4 inline-block border-2 border-ink bg-paper px-3 py-1 text-sm font-bold uppercase tracking-widest shadow-brutal-sm">
              👨‍💻 Hello, I'm
            </p>
            <h1 className="font-display text-6xl leading-none md:text-7xl">
              {resume.name}
            </h1>
            <p className="mt-4 inline-block border-3 border-ink bg-blue px-4 py-2 font-display text-xl text-white shadow-brutal md:text-2xl">
              {resume.title}
            </p>

            <p className="mt-8 max-w-2xl text-lg font-medium leading-relaxed">
              {resume.summary}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <ButtonLink href="#contact" variant="primary">
                <Mail className="size-5" />
                Contact Me
              </ButtonLink>
              {resume.socials.map((social) => (
                <ButtonLink
                  key={social.label}
                  href={social.url}
                  target="_blank"
                  rel="noreferrer"
                  variant="outline"
                  size="icon"
                  aria-label={social.label}
                  title={social.label}
                >
                  <SocialIcon icon={social.icon} className="size-5" />
                </ButtonLink>
              ))}
            </div>
          </div>

          <PhotoFrame />
        </div>

        <div className="mt-16 grid grid-cols-2 gap-5 md:grid-cols-4">
          {resume.stats.map((stat, i) => (
            <Stats stat={stat} index={i} key={stat.label} />
          ))}
        </div>
      </div>
    </section>
  )
}

export default Hero
