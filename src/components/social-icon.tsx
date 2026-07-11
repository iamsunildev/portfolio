import { Code2, Github, Linkedin } from 'lucide-react'
import type { Social } from '#/data/resume'

const icons = {
  github: Github,
  linkedin: Linkedin,
  leetcode: Code2,
} as const

function SocialIcon({
  icon,
  className,
}: {
  icon: Social['icon']
  className?: string
}) {
  const Icon = icons[icon]
  return <Icon className={className} />
}

export default SocialIcon
