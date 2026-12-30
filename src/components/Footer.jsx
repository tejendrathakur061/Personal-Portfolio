import { ArrowUpRight, Mail } from 'lucide-react'
import { navLinks, profile } from '../data/resume'
import SocialLinks from './SocialLinks'

export default function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="container-content py-16 sm:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
          <div>
            <p className="flex items-center gap-2.5 text-[11px] font-bold uppercase tracking-[0.15em] text-text">
              <span className="text-accent">07</span>
              <span aria-hidden="true" className="h-px w-6 bg-border" />
              Footer
            </p>
            <h2 className="mt-5 font-display text-4xl leading-[1] tracking-[-0.01em] sm:text-5xl">
              Let&apos;s build something solid.
            </h2>
            <p className="mt-5 max-w-md text-sm leading-relaxed text-muted">
              Email is the fastest way to reach me. I read every message and reply within a day.
            </p>
            <a
              href={`mailto:${profile.email}`}
              className="group mt-7 inline-flex items-center gap-2 text-base font-semibold text-accent transition-colors duration-300 hover:text-accent-strong"
            >
              <Mail size={17} aria-hidden="true" />
              {profile.email}
              <ArrowUpRight
                size={16}
                aria-hidden="true"
                className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </a>
          </div>

          <div className="grid gap-10 sm:grid-cols-2">
            <nav aria-label="Footer">
              <p className="text-[0.62rem] font-bold uppercase tracking-[0.16em] text-muted">
                Navigate
              </p>
              <ul className="mt-4 grid grid-cols-2 gap-x-8 gap-y-2.5">
                {navLinks.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="text-sm text-muted transition-colors duration-200 hover:text-accent"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <div>
              <p className="text-[0.62rem] font-bold uppercase tracking-[0.16em] text-muted">
                Connect
              </p>
              <div className="mt-4">
                <SocialLinks />
              </div>
              <p className="mt-5 text-sm leading-relaxed text-muted">
                {profile.role} · {profile.focus} · Based in {profile.location}.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-2 border-t border-border pt-6 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {profile.name}. All rights reserved.</p>
          <p>Made with ❤️ and React.</p>
        </div>
      </div>
    </footer>
  )
}
