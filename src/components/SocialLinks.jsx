import { Github, Linkedin, Mail } from 'lucide-react'
import { socials } from '../data/resume'

const ICONS = { github: Github, linkedin: Linkedin, mail: Mail }

export default function SocialLinks() {
  return (
    <ul className="flex items-center gap-2.5">
      {socials.map((social) => {
        const Icon = ICONS[social.icon] ?? Mail
        const isExternal = social.href.startsWith('http')

        return (
          <li key={social.label}>
            <a
              href={social.href}
              aria-label={social.label}
              title={social.label}
              {...(isExternal ? { target: '_blank', rel: 'noreferrer noopener' } : {})}
              className="grid h-10 w-10 place-items-center rounded-full border border-border bg-surface/60 text-muted transition duration-300 hover:-translate-y-0.5 hover:border-accent/50 hover:text-text"
            >
              <Icon size={17} aria-hidden="true" />
            </a>
          </li>
        )
      })}
    </ul>
  )
}
