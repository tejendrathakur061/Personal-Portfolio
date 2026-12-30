import { experience } from '../data/resume'
import Section from './ui/Section'
import { Stagger, StaggerItem } from './ui/motion'

export default function Experience() {
  return (
    <Section id="experience" eyebrow="Experience" title="Where I've worked.">
      <div className="relative">
        <span aria-hidden="true" className="absolute left-2 top-3 bottom-3 w-px bg-border" />
        <Stagger as="ol" className="space-y-5 pl-8" step={0.08}>
        {experience.map((job) => (
          <StaggerItem as="li" key={`${job.company}-${job.role}`} className="relative">
            <span
              aria-hidden="true"
              className={`absolute -left-8 top-7 grid h-3.5 w-3.5 place-items-center rounded-full border-2 border-bg ${
                job.current ? 'bg-accent' : 'bg-border'
              }`}
            >
              {job.current ? (
                <span className="h-1.5 w-1.5 animate-ping rounded-full bg-white" />
              ) : null}
            </span>
            <article
              className={`card grid gap-6 p-6 transition duration-300 hover:-translate-y-1 hover:shadow-lift sm:p-8 md:grid-cols-[240px_1fr] md:gap-10 ${
                job.current ? 'border-text/25' : ''
              }`}
            >
              <div>
                <p className="flex flex-wrap items-center gap-2 text-sm font-semibold tabular-nums text-accent">
                  <time dateTime={job.start}>{job.period}</time>
                  {job.current ? (
                    <span className="rounded-full bg-accent/10 px-2.5 py-0.5 text-[0.65rem] font-bold uppercase tracking-[0.1em]">
                      Current
                    </span>
                  ) : null}
                </p>
                <h3 className="mt-3 font-editorial text-2xl leading-tight">{job.role}</h3>
                <p className="mt-2 text-sm text-muted">
                  {job.company}
                  {job.location ? (
                    <>
                      <span aria-hidden="true" className="mx-1.5 text-border">
                        /
                      </span>
                      {job.location}
                    </>
                  ) : null}
                </p>
              </div>

              <ul className="space-y-3 border-t border-border pt-6 md:border-l md:border-t-0 md:pl-10 md:pt-0">
                {job.bullets.map((bullet) => (
                  <li key={bullet} className="flex gap-3 text-sm leading-relaxed text-muted">
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                    />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </article>
          </StaggerItem>
        ))}
      </Stagger>
      </div>
    </Section>
  )
}
