import { GraduationCap } from 'lucide-react'
import { education } from '../data/resume'
import Section from './ui/Section'
import { Reveal } from './ui/motion'

export default function Education() {
  return (
    <Section id="education" eyebrow="Education" title="Where I studied.">
      <Reveal>
        <ol className="card divide-y divide-border overflow-hidden">
          {education.map((item, index) => (
            <li
              key={item.degree}
              className="group grid gap-3 p-6 sm:p-7 md:grid-cols-[240px_1fr] md:items-center md:gap-10"
            >
              <div className="flex items-center gap-4">
                <span
                  className={`grid h-11 w-11 shrink-0 place-items-center rounded-2xl transition duration-300 ${
                    index === 0
                      ? 'bg-brand text-cream group-hover:bg-accent'
                      : 'bg-bg text-accent'
                  }`}
                >
                  <GraduationCap size={19} aria-hidden="true" />
                </span>
                <p className="text-sm font-semibold tabular-nums text-accent">
                  <time>{item.period}</time>
                </p>
              </div>

              <div className="md:border-l md:border-border md:pl-10">
                <h3 className="font-editorial text-2xl leading-snug">{item.degree}</h3>
                <p className="mt-1.5 text-sm text-muted">{item.school}</p>
              </div>
            </li>
          ))}
        </ol>
      </Reveal>
    </Section>
  )
}
