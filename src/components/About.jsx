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
  return (
    <Section
      id="about"
      eyebrow="About"
      title="Full-stack work, end to end."
      description="The short version, with the facts at a glance."
    >
      <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:gap-14">
        <div className="max-w-2xl space-y-5 text-base leading-relaxed text-muted">
          {about.paragraphs.map((paragraph, index) => (
            <Reveal key={paragraph} delay={index * 0.05}>
              <p>{paragraph}</p>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.05}>
          <dl className="border-t border-border/70">
            {quickFacts.map((fact) => {
              const Icon = FACT_ICONS[fact.label] ?? Layers

              return (
                <div
                  key={fact.label}
                  className="flex items-center justify-between gap-6 border-b border-border/70 py-3.5"
                >
                  <dt className="flex items-center gap-2.5 text-[0.72rem] font-bold uppercase tracking-[0.13em] text-muted">
                    <Icon size={14} aria-hidden="true" className="shrink-0 text-accent" />
                    {fact.label}
                  </dt>
                  <dd className="text-right text-sm font-semibold">{fact.value}</dd>
                </div>
              )
            })}
          </dl>
        </Reveal>
      </div>
    </Section>
  )
}
