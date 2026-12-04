import { navLinks, profile } from '../data/resume'
import SocialLinks from './SocialLinks'

export default function Footer() {
  return (
    <footer className="border-t border-border/70">
      <div className="container-content py-12">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div>
            <a
              href="#top"
              className="whitespace-nowrap text-sm font-semibold tracking-tight"
            >
              {profile.name}
            </a>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted">
              {profile.role} · {profile.focus}. Based in {profile.location}.
            </p>
            <div className="mt-5">
              <SocialLinks />
            </div>
          </div>

          <nav aria-label="Footer">
            <p className="text-[0.62rem] font-semibold uppercase tracking-[0.16em] text-muted">
              Navigate
            </p>
            <ul className="mt-4 grid grid-cols-2 gap-x-12 gap-y-2.5">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-muted transition-colors duration-200 hover:text-text"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-border/70 pt-6 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Tejendra Jadon. All rights reserved.</p>
          <p>Built with React &amp; Tailwind CSS.</p>
        </div>
      </div>
    </footer>
  )
}
