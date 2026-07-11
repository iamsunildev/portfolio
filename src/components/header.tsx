import { Download } from 'lucide-react'
import { ButtonLink } from '#/components/ui/button'
import { resume } from '#/data/resume'

function Header() {
  return (
    <header className="sticky top-0 z-50 border-b-3 border-ink bg-bg">
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-4 py-3 md:px-6">
        <a href="#about" className="font-display text-xl">
          {resume.name}
          <span className="text-coral">.</span>
        </a>

        <nav className="hidden items-center gap-1 md:flex">
          {resume.navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="px-3 py-1 text-sm font-bold uppercase tracking-wide hover:bg-gold"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <ButtonLink
          href={resume.resumeUrl}
          download={`${resume.name.toLowerCase()}-resume.pdf`}
          variant="accent"
          size="sm"
        >
          <Download className="size-4" />
          Resume
        </ButtonLink>
      </div>
    </header>
  )
}

export default Header
