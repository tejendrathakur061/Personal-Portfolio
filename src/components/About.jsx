import { Briefcase, Clock3, Layers, MapPin } from 'lucide-react'
import { about, quickFacts } from '../data/resume'
import Section from './ui/Section'
import { Reveal } from './ui/motion'

const FACT_ICONS = {
  Location: MapPin,
  Experience: Briefcase,
  Availability: Clock3,
  Focus: Layers,
}

export default function About() {
  const [lead, pullQuote, ...rest] = about.paragraphs

  return (
    <Section
      id="about"
      eyebrow="About"
      title="Full-stack work, end to end."
      description="The short version, with the facts at a glance."
    >
      <div className="grid gap-12 lg:grid-cols-[1.3fr_0.7fr] lg:gap-16">
        <div className="space-y-8">
          <Reveal>
            <p className="font-editorial text-xl leading-snug text-text sm:text-2xl">
              {lead}
            </p>
          </Reveal>

          {pullQuote ? (
            <Reveal delay={0.05}>
              <blockquote className="border-l-2 border-accent pl-5 font-editorial text-lg italic leading-snug text-text/85 sm:text-xl">
                {pullQuote}
              </blockquote>
            </Reveal>
          ) : null}

          {rest.map((paragraph) => (
            <Reveal key={paragraph} delay={0.1}>
              <p className="text-base leading-relaxed text-muted">{paragraph}</p>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.08}>
          <div className="card p-6 sm:p-7">
            <p className="text-[0.62rem] font-bold uppercase tracking-[0.16em] text-accent">
              At a glance
            </p>
            <dl className="mt-4 divide-y divide-border">
              {quickFacts.map((fact) => {
                const Icon = FACT_ICONS[fact.label] ?? Layers

                return (
                  <div
                    key={fact.label}
                    className="flex items-center justify-between gap-4 py-3.5"
                  >
                    <dt className="flex items-center gap-2.5 text-[0.7rem] font-bold uppercase tracking-[0.13em] text-muted">
                      <Icon size={14} aria-hidden="true" className="shrink-0 text-accent" />
                      {fact.label}
                    </dt>
                    <dd className="text-right text-sm font-semibold">{fact.value}</dd>
                  </div>
                )
              })}
            </dl>
          </div>
        </Reveal>
      </div>
    </Section>
  )
}
