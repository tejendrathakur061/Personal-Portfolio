import { Code2 } from 'lucide-react'
import { about, skillGroups } from '../data/resume'
import Section from './ui/Section'
import { Reveal, Stagger, StaggerItem } from './ui/motion'
import { GROUP_ICONS, SKILL_ICONS } from './ui/skillIcons'

export default function Skills() {
  return (
    <Section
      id="skills"
      eyebrow="Skills"
      title="The stack I work in."
      description="Grouped by where it sits in the build, not by how confident I feel about it."
    >
      <Stagger className="grid gap-4 sm:grid-cols-2" step={0.06}>
        {skillGroups.map((group, index) => {
          const GroupIcon = GROUP_ICONS[group.icon] ?? Code2
          const isDark = index === 1

          return (
            <StaggerItem key={group.title} className="h-full">
              <article
                className={[
                  'group relative flex h-full flex-col rounded-2xl p-5 transition duration-300 hover:-translate-y-0.5 sm:p-6',
                  isDark
                    ? 'bg-brand text-cream shadow-lift'
                    : 'card hover:shadow-card',
                ].join(' ')}
              >
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span
                      className={[
                        'grid h-9 w-9 shrink-0 place-items-center rounded-xl transition duration-300',
                        isDark
                          ? 'bg-accent text-white'
                          : 'bg-brand text-cream group-hover:bg-accent',
                      ].join(' ')}
                    >
                      <GroupIcon size={16} aria-hidden="true" />
                    </span>
                    <h3 className="font-display text-xl leading-none sm:text-2xl">
                      {group.title}
                    </h3>
                  </div>
                  <span
                    className={[
                      'text-[0.6rem] font-bold tabular-nums tracking-[0.14em]',
                      isDark ? 'text-[#F3B08F]' : 'text-accent',
                    ].join(' ')}
                  >
                    0{index + 1}
                  </span>
                </div>

                <ul className="mt-4 flex flex-wrap gap-1.5">
                  {group.items.map((item) => {
                    const SkillIcon = SKILL_ICONS[item.icon] ?? Code2

                    return (
                      <li
                        key={item.name}
                        className={[
                          'inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[0.7rem] font-medium transition duration-300',
                          isDark
                            ? 'border-cream/15 bg-cream/[0.06] text-cream/90 hover:border-[#F3B08F]/60 hover:bg-cream/10'
                            : 'border-border bg-bg text-text/85 hover:border-accent/50 hover:text-text',
                        ].join(' ')}
                      >
                        <SkillIcon
                          size={12}
                          aria-hidden="true"
                          className={`shrink-0 ${isDark ? 'text-[#F3B08F]' : 'text-accent'}`}
                        />
                        {item.name}
                      </li>
                    )
                  })}
                </ul>
              </article>
            </StaggerItem>
          )
        })}
      </Stagger>

      <Reveal className="mt-4">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-2 rounded-2xl border border-dashed border-border px-4 py-3">
          <span className="text-[0.62rem] font-bold uppercase tracking-[0.14em] text-accent">
            Working style
          </span>
          <span aria-hidden="true" className="hidden h-px w-6 bg-border sm:block" />
          <p className="text-sm text-muted">{about.softSkills.join(' · ')}</p>
        </div>
      </Reveal>
    </Section>
  )
}
