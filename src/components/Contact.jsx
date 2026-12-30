import { ArrowUpRight, Github, Linkedin, Mail, Phone } from 'lucide-react'
import { contactLinks, profile } from '../data/resume'
import Section from './ui/Section'
import { Reveal } from './ui/motion'

const ICONS = { mail: Mail, phone: Phone, linkedin: Linkedin, github: Github }

export default function Contact() {
  return (
    <Section id="contact" eyebrow="Contact" title="Let's build something solid." decorated={false}>
      <Reveal>
        <div className="ink-card relative overflow-hidden p-7 sm:p-10 lg:p-14">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-28 h-80 w-80 rounded-full bg-accent/35 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="dot-pattern pointer-events-none absolute inset-0 opacity-20"
          />

          <div className="relative grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.15em] text-[#F3B08F]">
                Open for work · {profile.availability}
              </p>
              <p className="mt-4 max-w-md text-lg leading-relaxed text-cream/80">
                I&apos;m glad to talk about full-stack work in React, Node and MongoDB — or anything
                on this page. Email is the fastest way to reach me.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a href={`mailto:${profile.email}`} className="btn btn-accent">
                  <Mail size={16} aria-hidden="true" />
                  Email me
                </a>
                <a
                  href={profile.phoneHref}
                  className="btn border border-cream/20 text-cream hover:-translate-y-0.5 hover:border-cream/45 hover:bg-cream/10"
                >
                  <Phone size={16} aria-hidden="true" />
                  Call
                </a>
              </div>

              <a
                href={profile.resumeFile}
                download
                className="group mt-6 inline-flex items-center gap-2 text-sm font-semibold text-cream/70 transition-colors duration-300 hover:text-cream"
              >
                Download resume
                <ArrowUpRight
                  size={15}
                  aria-hidden="true"
                  className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </a>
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
                        className="group flex items-center gap-3 rounded-2xl border border-cream/10 bg-cream/5 px-4 py-3.5 backdrop-blur transition duration-300 hover:border-cream/25 hover:bg-cream/10"
                      >
                        <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-accent/25 text-[#F3B08F]">
                          <Icon size={16} aria-hidden="true" />
                        </span>
                        <span className="min-w-0">
                          <span className="block text-[0.62rem] font-bold uppercase tracking-[0.14em] text-cream/55">
                            {link.label}
                          </span>
                          <span className="mt-0.5 block break-words text-sm font-medium text-cream">
                            {link.value}
                          </span>
                        </span>
                        <ArrowUpRight
                          size={16}
                          aria-hidden="true"
                          className="ml-auto shrink-0 text-cream/40 transition duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#F3B08F]"
                        />
                      </a>
                    ) : (
                      <div
                        title={
                          link.todo ? 'TODO: add this link in src/data/resume.js' : undefined
                        }
                        className="flex items-center gap-3 rounded-2xl border border-dashed border-cream/20 px-4 py-3.5"
                      >
                        <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-cream/10 text-cream/60">
                          <Icon size={16} aria-hidden="true" />
                        </span>
                        <span className="min-w-0">
                          <span className="block text-[0.62rem] font-bold uppercase tracking-[0.14em] text-cream/55">
                            {link.label}
                          </span>
                          <span className="mt-0.5 block break-words text-sm text-cream/60">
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
