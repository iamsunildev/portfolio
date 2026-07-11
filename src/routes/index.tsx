import { createFileRoute } from '@tanstack/react-router'
import Achievements from '#/components/achievements'
import Contact from '#/components/contact'
import Education from '#/components/education'
import Experience from '#/components/experience'
import Header from '#/components/header'
import Hero from '#/components/hero'
import Projects from '#/components/projects'
import Skills from '#/components/skills'

export const Route = createFileRoute('/')({ component: Home })

function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Skills />
        <Experience />
        <Projects />
        <Achievements />
        <Education />
      </main>
      <Contact />
    </>
  )
}
