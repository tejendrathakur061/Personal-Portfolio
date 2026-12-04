import { ArrowUpRight, ExternalLink, Github } from 'lucide-react'
import { projects } from '../data/resume'
import Section from './ui/Section'
import { Stagger, StaggerItem } from './ui/motion'

const LINK_ICONS = { external: ExternalLink, github: Github }

function ProjectLink({ link }) {
  const Icon = LINK_ICONS[link.icon] ?? ExternalLink

  if (!link.href) {
    return (
      <span
        title={link.todo}
        className="inline-flex items-center gap-1.5 rounded-full border border-dashed border-border px-3 py-1.5 text-xs text-muted"
      >
        <Icon size={13} aria-hidden="true" />
        {link.label}
        <span className="text-[0.6rem] font-semibold uppercase tracking-[0.1em] text-accent">
          TODO
        </span>
      </span>
    )
  }

  return (
    <a
      href={link.href}
      target="_blank"
      rel="noreferrer noopener"
      className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface/60 px-3 py-1.5 text-xs font-medium text-text transition duration-300 hover:border-accent/50 hover:text-accent"
    >
      <Icon size={13} aria-hidden="true" />
      {link.label}
      <ArrowUpRight size={13} aria-hidden="true" />
    </a>
  )
}

export default function Projects() {
  return (
    <Section
      id="projects"
      eyebrow="Projects"
      title="Things I've built."
      description="Production work delivered for clients, alongside applications I design, build and ship end to end."
    >
      <Stagger className="grid gap-6 sm:grid-cols-2" step={0.08}>
        {projects.map((project) => (
          <StaggerItem key={project.slug} className="h-full">
            <article className="group glass flex h-full flex-col overflow-hidden rounded-3xl transition duration-300 hover:-translate-y-1.5 hover:border-accent/40 hover:shadow-card">
              {/* Replace with a real screenshot when you have one */}
              <div className="relative overflow-hidden">
                <img
                  src={project.image}
                  width={1200}
                  height={600}
                  loading="lazy"
                  decoding="async"
                  alt={project.imageAlt}
                  className="aspect-[2/1] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-bg/70 via-bg/5 to-transparent"
                />
                {project.badge && (
                  <span className="absolute left-4 top-4 rounded-full border border-white/15 bg-bg/75 px-3 py-1 text-[0.65rem] font-semibold uppercase tracking-[0.12em] text-text backdrop-blur">
                    {project.badge}
                  </span>
                )}
              </div>

              <div className="flex flex-1 flex-col p-6">
                <h3 className="text-lg font-semibold tracking-tight">{project.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{project.summary}</p>

                <ul className="mt-5 flex flex-wrap gap-1.5">
                  {project.tech.map((tech) => (
                    <li
                      key={tech}
                      className="rounded-full border border-border bg-bg/40 px-2.5 py-1 text-[0.7rem] leading-none text-muted"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>

                <div className="mt-auto flex flex-wrap items-center gap-2 pt-6">
                  {project.links.map((link) => (
                    <ProjectLink key={link.label} link={link} />
                  ))}
                </div>
              </div>
            </article>
          </StaggerItem>
        ))}
      </Stagger>
    </Section>
  )
}
