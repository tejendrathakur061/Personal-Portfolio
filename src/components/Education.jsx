import { education } from '../data/resume'
import Section from './ui/Section'
import { Stagger, StaggerItem } from './ui/motion'

export default function Education() {
  return (
    <Section id="education" eyebrow="Education" title="Where I studied.">
      <Stagger as="ol" className="relative space-y-5 border-l border-border pl-6 sm:pl-8" step={0.08}>
        {education.map((item, index) => {
          const isLatest = index === 0

          return (
            <StaggerItem as="li" key={item.degree} className="relative">
              <span
                aria-hidden="true"
                className={`absolute -left-[1.875rem] top-8 h-3 w-3 rounded-full ring-4 ring-bg sm:-left-[2.375rem] ${
                  isLatest ? 'bg-accent shadow-[0_0_12px_rgba(59,130,246,0.9)]' : 'bg-border'
                }`}
              />

              <article
                className={`glass rounded-3xl p-6 transition duration-300 hover:border-accent/40 sm:p-7 ${
                  isLatest ? 'ring-1 ring-accent/20' : ''
                }`}
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h3 className="text-lg font-semibold tracking-tight">{item.degree}</h3>
                    <p className="mt-2 text-sm text-muted">{item.school}</p>
                  </div>

                  <p className="chip tabular-nums">
                    <time>{item.period}</time>
                  </p>
                </div>
              </article>
            </StaggerItem>
          )
        })}
      </Stagger>
    </Section>
  )
}
