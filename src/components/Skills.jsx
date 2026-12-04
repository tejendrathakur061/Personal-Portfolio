import { Code2, Database, MonitorSmartphone, Sparkles, Webhook, Wrench } from 'lucide-react'
import {
  SiAnthropic,
  SiCss,
  SiExpress,
  SiGit,
  SiGithub,
  SiGooglegemini,
  SiHtml5,
  SiJavascript,
  SiJsonwebtokens,
  SiMongodb,
  SiNodedotjs,
  SiPostman,
  SiReact,
  SiRedux,
  SiTailwindcss,
  SiVercel,
} from 'react-icons/si'
import { VscVscode } from 'react-icons/vsc'
import { about, skillGroups } from '../data/resume'
import Section from './ui/Section'
import { Reveal, Stagger, StaggerItem } from './ui/motion'

const GROUP_ICONS = {
  code: Code2,
  frontend: MonitorSmartphone,
  backend: Database,
  tools: Wrench,
}

const SKILL_ICONS = {
  javascript: SiJavascript,
  html: SiHtml5,
  css: SiCss,
  react: SiReact,
  redux: SiRedux,
  tailwind: SiTailwindcss,
  responsive: MonitorSmartphone,
  node: SiNodedotjs,
  express: SiExpress,
  rest: Webhook,
  jwt: SiJsonwebtokens,
  mongodb: SiMongodb,
  nosql: Database,
  git: SiGit,
  github: SiGithub,
  vscode: VscVscode,
  postman: SiPostman,
  vercel: SiVercel,
  chatgpt: Sparkles,
  claude: SiAnthropic,
  gemini: SiGooglegemini,
}

export default function Skills() {
  return (
    <Section
      id="skills"
      eyebrow="Skills"
      title="The stack I work in."
      description="Grouped by where it sits in the build, not by how confident I feel about it."
    >
      <Stagger className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {skillGroups.map((group) => {
          const GroupIcon = GROUP_ICONS[group.icon] ?? Code2

          return (
            <StaggerItem key={group.title}>
              <article className="glass h-full rounded-3xl p-6 transition duration-300 hover:-translate-y-1 hover:border-accent/40 hover:shadow-card">
                <span className="grid h-11 w-11 place-items-center rounded-2xl border border-accent/20 bg-accent/10 text-accent">
                  <GroupIcon size={20} aria-hidden="true" />
                </span>
                <h3 className="mt-5 text-base font-semibold tracking-tight">{group.title}</h3>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {group.items.map((item) => {
                    const SkillIcon = SKILL_ICONS[item.icon] ?? Code2

                    return (
                      <li
                        key={item.name}
                        className="chip gap-2 py-2 transition duration-300 hover:border-accent/40 hover:text-text"
                      >
                        <SkillIcon
                          size={14}
                          aria-hidden="true"
                          className="shrink-0 text-accent"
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

      <Reveal className="mt-8">
        <div className="glass flex flex-wrap items-center gap-x-3 gap-y-2 rounded-2xl px-5 py-4">
          <span className="text-[0.65rem] font-semibold uppercase tracking-[0.14em] text-accent">
            Working style
          </span>
          <span aria-hidden="true" className="hidden h-px w-6 bg-border sm:block" />
          <p className="text-sm text-muted">{about.softSkills.join(' · ')}</p>
        </div>
      </Reveal>
    </Section>
  )
}
