import { ArrowUpRight, Menu } from 'lucide-react'
import { useCallback, useState } from 'react'
import { navLinks, profile } from '../data/resume'
import { useActiveSection } from '../hooks/useActiveSection'
import MobileNav from './MobileNav'

// The hero is included so no nav item is highlighted while you're at the top.
const SECTION_IDS = ['top', ...navLinks.map((link) => link.href.slice(1))]

export default function Header() {
  const active = useActiveSection(SECTION_IDS)
  const [menuOpen, setMenuOpen] = useState(false)

  // Stable identity keeps the menu's focus/scroll-lock effect from re-running.
  const closeMenu = useCallback(() => setMenuOpen(false), [])

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className="container-content">
        <div
          className="mt-4 flex items-center gap-3 rounded-full border border-border bg-surface/85 px-3 py-2 shadow-card backdrop-blur-xl transition-all duration-300 ease-out"
        >
          <a href="#top" className="flex items-center gap-2.5 rounded-full pr-2">
            <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-accent text-xs font-bold text-white shadow-card">
              TJ
            </span>
            <span className="whitespace-nowrap font-display text-lg leading-none tracking-tight text-text">
              {profile.name}
            </span>
          </a>

          <nav aria-label="Primary" className="mx-auto hidden items-center gap-1 lg:flex">
            {navLinks.map((link) => {
              const isActive = active === link.href.slice(1)

              return (
                <a
                  key={link.href}
                  href={link.href}
                  aria-current={isActive ? 'true' : undefined}
                  className={`rounded-full px-3.5 py-2 text-sm transition-colors duration-200 ${
                    isActive ? 'bg-bg font-medium text-text' : 'text-muted hover:text-text'
                  }`}
                >
                  {link.label}
                </a>
              )
            })}
          </nav>

          <div className="ml-auto flex items-center gap-2 lg:ml-0">
            <a
              href="#contact"
              className="btn btn-primary hidden px-4 py-2 text-[0.8rem] sm:inline-flex"
            >
              Let&apos;s talk
              <ArrowUpRight size={15} aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Open menu"
              aria-expanded={menuOpen}
              className="grid h-10 w-10 place-items-center rounded-full border border-border bg-surface text-text transition duration-300 hover:border-text/30 lg:hidden"
            >
              <Menu size={18} aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      <MobileNav open={menuOpen} onClose={closeMenu} />
    </header>
  )
}
