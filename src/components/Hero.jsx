import { ArrowDownRight, ArrowUpRight, Download, MapPin, Sparkles } from 'lucide-react'
import { profile, skillGroups } from '../data/resume'
import { Reveal } from './ui/motion'
import { SKILL_ICONS } from './ui/skillIcons'

const ALL_SKILLS = skillGroups.flatMap((group) => group.items)
const HALF = Math.ceil(ALL_SKILLS.length / 2)
const TICKER_ROWS = [ALL_SKILLS.slice(0, HALF), ALL_SKILLS.slice(HALF)]
const [FIRST_NAME, ...REST] = profile.name.split(' ')
const LAST_NAME = REST.join(' ')


function TickerRow({ items, reverse = false }) {
  return (
    <div className={`marquee relative overflow-hidden py-3.5 ${reverse ? 'marquee-flip' : ''}`}>
      <div className="marquee-track">
        {[0, 1].map((copy) => (
          <ul
            key={copy}
            aria-hidden={copy === 1 ? 'true' : undefined}
            className="flex shrink-0 items-center gap-3"
          >
            {items.map((item, itemIndex) => {
              const Icon = SKILL_ICONS[item.icon] ?? Sparkles
              const shape = itemIndex % 3 === 0 ? 'rounded-full' : itemIndex % 3 === 1 ? 'rounded-xl' : 'rounded-2xl'

              return (
                <li key={`${copy}-${item.name}`} className="shrink-0">
                  <span
                    className={`inline-flex items-center gap-2.5 border border-border px-4 py-2 text-text transition duration-300 hover:-translate-y-0.5 hover:border-accent hover:text-accent ${shape}`}
                  >
                    <Icon size={16} aria-hidden="true" className="shrink-0 text-accent" />
                    <span className="whitespace-nowrap text-sm font-medium tracking-tight">
                      {item.name}
                    </span>
                  </span>
                </li>
              )
            })}
          </ul>
        ))}
      </div>
    </div>
  )
}

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pb-16 pt-32 sm:pt-36 lg:pb-20 lg:pt-44">
      <div className="container-content">
        <div className="grid items-center gap-14 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <div>
            <Reveal>
              <p className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3.5 py-1.5 text-xs font-medium text-muted shadow-card">
                <span aria-hidden="true" className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
                </span>
                {profile.availability}
              </p>
            </Reveal>

            <Reveal delay={0.04}>
              <p className="mt-7 flex flex-wrap items-center gap-2.5 text-[11px] font-bold uppercase tracking-[0.15em] text-text">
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

            <Reveal delay={0.08}>
              <h1 className="mt-5 font-display text-[3.6rem] leading-[0.92] tracking-[-0.01em] sm:text-7xl lg:text-[5.6rem]">
                {FIRST_NAME}{' '}
                <span className="italic text-accent">{LAST_NAME}</span>
                <span aria-hidden="true" className="text-accent">
                  .
                </span>
              </h1>
            </Reveal>

            <Reveal delay={0.12}>
              <p className="mt-7 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
                {profile.headline}
              </p>
            </Reveal>

            <Reveal delay={0.15}>
              <p className="mt-5 flex items-start gap-3 text-[0.95rem] font-medium leading-snug text-text sm:text-base">
                <span aria-hidden="true" className="mt-1 h-4 w-0.5 shrink-0 rounded-full bg-accent" />
                <span>
                  {profile.tagline[0]}{' '}
                  <span className="text-muted">{profile.tagline[1]}</span>
                </span>
              </p>
            </Reveal>

            <Reveal delay={0.18}>
              <div className="mt-9 flex flex-wrap items-center gap-3">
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
                <a
                  href="#contact"
                  className="group inline-flex items-center gap-2 px-2 py-3 text-sm font-semibold text-text"
                >
                  Get in touch
                  <ArrowDownRight
                    size={16}
                    aria-hidden="true"
                    className="text-accent transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                  />
                </a>
              </div>
            </Reveal>

            <Reveal delay={0.22}>
              <dl className="mt-10 grid max-w-md grid-cols-3 gap-4 border-t border-border pt-6">
                <div>
                  <dt className="text-[0.62rem] font-bold uppercase tracking-[0.14em] text-muted">
                    Experience
                  </dt>
                  <dd className="mt-1 font-editorial text-xl leading-none text-text">
                    6 mo – 1 yr
                  </dd>
                </div>
                <div>
                  <dt className="text-[0.62rem] font-bold uppercase tracking-[0.14em] text-muted">
                    Projects
                  </dt>
                  <dd className="mt-1 font-editorial text-xl leading-none text-text">
                    4 shipped
                  </dd>
                </div>
                <div>
                  <dt className="text-[0.62rem] font-bold uppercase tracking-[0.14em] text-muted">
                    Stack
                  </dt>
                  <dd className="mt-1 font-editorial text-xl leading-none text-text">
                    MERN
                  </dd>
                </div>
              </dl>
            </Reveal>

          </div>

          <Reveal delay={0.1} className="relative mx-auto w-full max-w-sm lg:max-w-none">
            <div className="relative">
              <div
                aria-hidden="true"
                className="dot-pattern absolute -right-4 -top-4 hidden h-40 w-40 rounded-full sm:block"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 translate-x-4 translate-y-4 rounded-[2.5rem] bg-brand sm:translate-x-5 sm:translate-y-5"
              />

              <div className="relative overflow-hidden rounded-[2.5rem] border border-border bg-surface p-2.5 shadow-lift">
                <img
                  src="/images/portrait.png"
                  width="800"
                  height="800"
                  alt="Portrait of Tejendra Jadon"
                  className="aspect-square w-full rounded-[2rem] object-cover"
                />
              </div>

              <span className="absolute -left-3 -top-3 hidden -rotate-6 rounded-full bg-accent px-3 py-1.5 text-xs font-semibold text-white shadow-lift sm:inline-flex">
                {profile.roles[0]}
              </span>
              <span className="absolute -right-3 -top-3 hidden rounded-full bg-text px-3 py-1.5 text-xs font-semibold text-white shadow-lift sm:inline-flex">
                {profile.roles[1]}
              </span>
              <span className="absolute -right-3 top-1/2 hidden translate-x-1 -translate-y-1/2 rotate-6 rounded-full bg-accent px-3 py-1.5 text-xs font-semibold text-white shadow-lift sm:inline-flex">
                {profile.roles[2]}
              </span>
              <span className="absolute -bottom-3 -right-3 hidden -rotate-3 rounded-full bg-text px-3 py-1.5 text-xs font-semibold text-white shadow-lift sm:inline-flex">
                {profile.roles[3]}
              </span>

              <div className="absolute -bottom-5 -left-3 flex items-center gap-3 rounded-2xl border border-border bg-surface px-4 py-3 shadow-lift sm:-left-6">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-bg text-accent">
                  <MapPin size={16} aria-hidden="true" />
                </span>
                <span className="min-w-0">
                  <span className="block text-[0.6rem] font-bold uppercase tracking-[0.14em] text-muted">
                    {profile.role}
                  </span>
                  <span className="mt-0.5 block text-sm font-semibold">{profile.location}</span>
                </span>
              </div>


            </div>
          </Reveal>
        </div>
      </div>

      <Reveal delay={0.1} className="relative mt-16 sm:mt-20">
        <div className="relative overflow-hidden border-y border-border py-2">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-bg to-transparent sm:w-28"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-bg to-transparent sm:w-28"
          />

          <div className="divide-y divide-border">
            {TICKER_ROWS.map((row, index) => (
              <TickerRow key={index} items={row} reverse={index % 2 === 1} />
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  )
}
