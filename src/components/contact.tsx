import { Mail, Phone } from 'lucide-react'
import SocialIcon from '#/components/social-icon'
import { resume } from '#/data/resume'

const invertedButton =
  'inline-flex items-center justify-center gap-2 border-3 border-bg px-6 py-3 font-bold uppercase tracking-wide shadow-[4px_4px_0_0_#fff4ec] transition-all hover:translate-x-1 hover:translate-y-1 hover:shadow-none'

const invertedIconButton =
  'inline-flex size-11 items-center justify-center border-3 border-bg bg-bg text-black shadow-[4px_4px_0_0_#fff4ec] transition-all hover:translate-x-1 hover:translate-y-1 hover:shadow-none'

function Contact() {
  return (
    <footer
      id="contact"
      className="scroll-mt-24 border-t-3 border-ink bg-ink text-bg"
    >
      <div className="mx-auto max-w-5xl px-4 py-16 md:px-6 md:py-20">
        <p className="mb-4 inline-block -rotate-2 border-2 border-bg bg-gold px-3 py-1 text-sm font-bold uppercase tracking-widest text-ink shadow-[2px_2px_0_0_#fff4ec]">
          Get In Touch
        </p>
        <h2 className="font-display text-5xl uppercase md:text-7xl">
          Let's Talk
        </h2>
        <p className="mt-4 max-w-xl text-lg font-medium leading-relaxed">
          Have a project in mind, a role to fill, or just want to say hi? My
          inbox is always open.
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-4">
          <a
            href={`mailto:${resume.email}`}
            className={`${invertedButton} bg-coral text-ink`}
          >
            <Mail className="size-5" />
            {resume.email}
          </a>
          <a
            href={`tel:${resume.phone.replace(/\s/g, '')}`}
            className={`${invertedButton} bg-blue text-white`}
          >
            <Phone className="size-5" />
            {resume.phone}
          </a>
        </div>

        <div className="mt-8 flex gap-4">
          {resume.socials.map((social) => (
            <a
              key={social.label}
              href={social.url}
              target="_blank"
              rel="noreferrer"
              aria-label={social.label}
              title={social.label}
              className={invertedIconButton}
            >
              <SocialIcon icon={social.icon} className="size-5" />
            </a>
          ))}
        </div>

        <p className="mt-14 border-t-2 border-bg/30 pt-6 text-sm font-medium">
          © {new Date().getFullYear()} {resume.name} — Built with React,
          TanStack Start & Tailwind CSS.
        </p>
      </div>
    </footer>
  )
}

export default Contact
