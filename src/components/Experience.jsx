import { CheckCircle2 } from 'lucide-react'
import { experience } from '../data/resume'
import Section from './ui/Section'
import { Stagger, StaggerItem } from './ui/motion'

export default function Experience() {
  return (
    <Section
      id="experience"
      eyebrow="Experience"
      title="Where I've worked."
    >
      <Stagger as="ol" className="relative space-y-5 border-l border-border pl-6 sm:pl-8" step={0.08}>
        {experience.map((job) => (
          <StaggerItem as="li" key={`${job.company}-${job.role}`} className="relative">
            <span
              aria-hidden="true"
              className={`absolute -left-[1.875rem] top-8 h-3 w-3 rounded-full ring-4 ring-bg sm:-left-[2.375rem] ${
                job.current ? 'bg-accent shadow-[0_0_12px_rgba(59,130,246,0.9)]' : 'bg-border'
              }`}
            />

            <article
              className={`glass rounded-3xl p-6 transition duration-300 hover:border-accent/40 sm:p-7 ${
                job.current ? 'ring-1 ring-accent/20' : ''
              }`}
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <div className="flex flex-wrap items-center gap-2.5">
                    <h3 className="text-lg font-semibold tracking-tight">{job.role}</h3>
                    {job.current ? (
                      <span className="chip border-accent/30 bg-accent/10 text-accent">Current</span>
                    ) : null}
                  </div>
                  <p className="mt-2 text-sm text-muted">
                    {job.company}
                    {job.location ? ` · ${job.location}` : ''}
                  </p>
                </div>

                <p className="chip tabular-nums">
                  <time dateTime={job.start}>{job.period}</time>
                </p>
              </div>

              <ul className="mt-5 space-y-2.5">
                {job.bullets.map((bullet) => (
                  <li key={bullet} className="flex gap-3 text-sm leading-relaxed text-muted">
                    <CheckCircle2
                      size={16}
                      aria-hidden="true"
                      className="mt-0.5 shrink-0 text-accent/70"
                    />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </article>
          </StaggerItem>
        ))}
      </Stagger>
    </Section>
  )
}
