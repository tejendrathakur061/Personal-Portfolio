import { ArrowUpRight, Github, Linkedin, Mail, Phone } from 'lucide-react'
import { contactLinks, profile } from '../data/resume'
import Section from './ui/Section'
import { Reveal } from './ui/motion'

const ICONS = { mail: Mail, phone: Phone, linkedin: Linkedin, github: Github }

export default function Contact() {
  return (
    <Section id="contact" eyebrow="Contact" title="Let's build something solid." decorated={false}>
      <Reveal>
        <div className="glass relative overflow-hidden rounded-[2rem] p-7 sm:p-10 lg:p-12">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-28 h-72 w-72 rounded-full bg-accent/25 blur-3xl"
          />

          <div className="relative grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
            <div>
              <p className="max-w-md text-base leading-relaxed text-muted sm:text-lg">
                I'm glad to talk about full-stack work in React, Node and MongoDB — or anything
                on this page. Email is the fastest way to reach me.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a href={`mailto:${profile.email}`} className="btn btn-primary">
                  <Mail size={16} aria-hidden="true" />
                  Email me
                </a>
                <a href={profile.phoneHref} className="btn btn-ghost">
                  <Phone size={16} aria-hidden="true" />
                  Call
                </a>
              </div>
            </div>

            <ul className="grid gap-2.5">
              {contactLinks.map((link) => {
                const Icon = ICONS[link.icon] ?? Mail

                return (
                  <li key={link.label}>
                    {link.href ? (
                      <a
                        href={link.href}
                        {...(link.href.startsWith('http')
                          ? { target: '_blank', rel: 'noreferrer noopener' }
                          : {})}
                        className="group flex items-center gap-3 rounded-2xl border border-border/70 bg-surface/50 px-4 py-3.5 transition duration-300 hover:border-accent/50 hover:bg-surface"
                      >
                        <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-accent/10 text-accent">
                          <Icon size={16} aria-hidden="true" />
                        </span>
                        <span className="min-w-0">
                          <span className="block text-[0.62rem] uppercase tracking-[0.14em] text-muted">
                            {link.label}
                          </span>
                          <span className="mt-0.5 block break-words text-sm font-medium">
                            {link.value}
                          </span>
                        </span>
                        <ArrowUpRight
                          size={16}
                          aria-hidden="true"
                          className="ml-auto shrink-0 text-muted transition duration-300 group-hover:text-accent"
                        />
                      </a>
                    ) : (
                      <div
                        title={
                          link.todo ? 'TODO: add this link in src/data/resume.js' : undefined
                        }
                        className="flex items-center gap-3 rounded-2xl border border-dashed border-border px-4 py-3.5"
                      >
                        <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-surface text-muted">
                          <Icon size={16} aria-hidden="true" />
                        </span>
                        <span className="min-w-0">
                          <span className="block text-[0.62rem] uppercase tracking-[0.14em] text-muted">
                            {link.label}
                          </span>
                          <span className="mt-0.5 block break-words text-sm text-muted">
                            {link.value}
                          </span>
                        </span>
                      </div>
                    )}
                  </li>
                )
              })}
            </ul>
          </div>
        </div>
      </Reveal>
    </Section>
  )
}
