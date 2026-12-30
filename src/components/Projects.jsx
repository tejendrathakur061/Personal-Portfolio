import { ArrowUpRight, ExternalLink, Github } from 'lucide-react'
import { projects } from '../data/resume'
import Section from './ui/Section'
import { Reveal, Stagger, StaggerItem } from './ui/motion'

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
      className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface px-3.5 py-2 text-xs font-semibold text-text transition duration-300 hover:-translate-y-0.5 hover:border-accent hover:text-accent"
    >
      <Icon size={13} aria-hidden="true" />
      {link.label}
      <ArrowUpRight size={13} aria-hidden="true" />
    </a>
  )
}

function TechList({ tech }) {
  return (
    <ul className="flex flex-wrap gap-1.5">
      {tech.map((item) => (
        <li
          key={item}
          className="rounded-full border border-border bg-bg px-2.5 py-1 text-[0.7rem] leading-none text-muted"
        >
          {item}
        </li>
      ))}
    </ul>
  )
}

function Badge({ children }) {
  return (
    <span className="absolute left-4 top-4 rounded-full bg-surface/90 px-3 py-1 text-[0.62rem] font-bold uppercase tracking-[0.12em] text-text shadow-card backdrop-blur">
      {children}
    </span>
  )
}

export default function Projects() {
  const [featured, ...rest] = projects

  return (
    <Section
      id="projects"
      eyebrow="Projects"
      title="Things I've built."
      description="Production work delivered for clients, alongside applications I design, build and ship end to end."
    >
      {featured ? (
        <Reveal>
          <article className="card group grid overflow-hidden lg:grid-cols-[1.1fr_0.9fr]">
            <div className="relative overflow-hidden">
              <img
                src={featured.image}
                width={1200}
                height={600}
                alt={featured.imageAlt}
                className="aspect-[16/10] h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03] lg:aspect-auto"
              />
              {featured.badge ? <Badge>{featured.badge}</Badge> : null}
            </div>

            <div className="flex flex-col justify-center p-7 sm:p-10">
              <p className="text-[11px] font-bold uppercase tracking-[0.15em] text-accent">
                Featured project
              </p>
              <h3 className="mt-3 font-editorial text-3xl leading-tight sm:text-4xl">
                {featured.title}
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">
                {featured.summary}
              </p>
              <div className="mt-6">
                <TechList tech={featured.tech} />
              </div>
              <div className="mt-8 flex flex-wrap items-center gap-2">
                {featured.links.map((link) => (
                  <ProjectLink key={link.label} link={link} />
                ))}
              </div>
            </div>
          </article>
        </Reveal>
      ) : null}

      <Stagger className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3" step={0.08}>
        {rest.map((project) => (
          <StaggerItem key={project.slug} className="h-full">
            <article className="card group flex h-full flex-col overflow-hidden transition duration-300 hover:-translate-y-1.5 hover:shadow-lift">
              <div className="relative overflow-hidden">
                <img
                  src={project.image}
                  width={1200}
                  height={600}
                  loading="lazy"
                  decoding="async"
                  alt={project.imageAlt}
                  className="aspect-[16/10] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                />
                {project.badge ? <Badge>{project.badge}</Badge> : null}
              </div>

              <div className="flex flex-1 flex-col p-6">
                <h3 className="font-editorial text-2xl leading-tight">{project.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-muted">{project.summary}</p>

                <div className="mt-5">
                  <TechList tech={project.tech} />
                </div>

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
