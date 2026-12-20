import { ArrowUpRight, Download } from 'lucide-react'
import { profile } from '../data/resume'
import { Reveal } from './ui/motion'

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pb-20 pt-28 sm:pt-32 lg:pb-28 lg:pt-36">
      <div
        aria-hidden="true"
        className="grid-pattern pointer-events-none absolute inset-0 -z-10"
      />

      <div className="container-content">
        <div className="grid items-center gap-14 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
          <div>
            <Reveal>
              <p className="flex flex-wrap items-center gap-2.5 text-[11px] font-bold uppercase tracking-[0.15em] text-text">
                <span className="text-accent">00</span>
                <span aria-hidden="true" className="h-px w-6 bg-border" />
                <span>
                  {profile.role}
                  <span className="mx-1.5 text-muted/60" aria-hidden="true">
                    ·
                  </span>
                  {profile.focus}
                </span>
              </p>
            </Reveal>

            <Reveal delay={0.05}>
              <h1 className="mt-6 text-[2.6rem] font-semibold leading-[1.02] tracking-tight sm:text-6xl lg:text-[4.25rem]">
                <span className="text-name">{profile.name}</span>
              </h1>
            </Reveal>

            <Reveal delay={0.1}>
              <p className="mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
                {profile.headline}
              </p>
            </Reveal>

            <Reveal delay={0.13}>
              <p className="mt-5 flex items-start gap-3 text-[0.95rem] font-medium leading-snug text-text/90 sm:text-base">
                <span aria-hidden="true" className="mt-1 h-4 w-0.5 shrink-0 rounded-full bg-accent" />
                <span>
                  {profile.tagline[0]}{' '}
                  <span className="text-muted">{profile.tagline[1]}</span>
                </span>
              </p>
            </Reveal>

            <Reveal delay={0.15}>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                {profile.resumeFile ? (
                  <a href={profile.resumeFile} download className="btn btn-primary">
                    <Download size={16} aria-hidden="true" />
                    Resume
                  </a>
                ) : null}
                <a href="#projects" className="btn btn-ghost">
                  View projects
                  <ArrowUpRight size={16} aria-hidden="true" />
                </a>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.1} className="relative mx-auto mb-8 w-full max-w-sm lg:max-w-none">
            <div className="glass relative rounded-[2rem] p-2 shadow-lift">
              <img
                src="/images/portrait.png"
                width="800"
                height="800"
                alt="Portrait of Tejendra Jadon"
                className="aspect-square w-full rounded-[1.65rem] object-cover"
              />
            </div>

            <div className="glass absolute -bottom-5 left-1/2 flex max-w-[calc(100%-1rem)] -translate-x-1/2 items-center gap-2.5 rounded-full px-4 py-2.5 shadow-card">
              <span aria-hidden="true" className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
              <p className="truncate text-[0.8rem] font-medium">
                {profile.role}
                <span className="mx-1.5 text-muted" aria-hidden="true">
                  ·
                </span>
                {profile.location}
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
