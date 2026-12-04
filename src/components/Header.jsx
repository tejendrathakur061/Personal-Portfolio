import { ArrowUpRight, Menu, Moon, Sun } from 'lucide-react'
import { useCallback, useEffect, useState } from 'react'
import { navLinks, profile } from '../data/resume'
import { useActiveSection } from '../hooks/useActiveSection'
import { useTheme } from '../hooks/useTheme'
import MobileNav from './MobileNav'

// The hero is included so no nav item is highlighted while you're at the top.
const SECTION_IDS = ['top', ...navLinks.map((link) => link.href.slice(1))]

export default function Header() {
  const { theme, toggleTheme } = useTheme()
  const active = useActiveSection(SECTION_IDS)
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  // React bails out when the boolean is unchanged, so this is one render per change.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Stable identity keeps the menu's focus/scroll-lock effect from re-running.
  const closeMenu = useCallback(() => setMenuOpen(false), [])

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className="container-content">
        <div
          className={[
            'mt-3 flex items-center gap-2 rounded-2xl px-3 py-2.5 transition-all duration-300 ease-out',
            scrolled ? 'glass shadow-lift' : 'border border-transparent',
          ].join(' ')}
        >
          <a
            href="#top"
            className="whitespace-nowrap rounded-xl pr-1 text-sm font-semibold tracking-tight"
          >
            {profile.name}
          </a>

          <nav aria-label="Primary" className="ml-auto hidden items-center gap-1 lg:flex">
            {navLinks.map((link) => {
              const isActive = active === link.href.slice(1)

              return (
                <a
                  key={link.href}
                  href={link.href}
                  aria-current={isActive ? 'true' : undefined}
                  className={`rounded-full px-3.5 py-2 text-sm transition-colors duration-200 ${
                    isActive ? 'bg-accent/10 text-text' : 'text-muted hover:text-text'
                  }`}
                >
                  {link.label}
                </a>
              )
            })}
          </nav>

          <div className="ml-auto flex items-center gap-2 lg:ml-3">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
              className="grid h-9 w-9 place-items-center rounded-full border border-border bg-surface/60 text-muted transition duration-300 hover:border-accent/50 hover:text-text"
            >
              {theme === 'dark' ? (
                <Sun size={16} aria-hidden="true" />
              ) : (
                <Moon size={16} aria-hidden="true" />
              )}
            </button>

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
              className="grid h-9 w-9 place-items-center rounded-full border border-border bg-surface/60 text-muted transition duration-300 hover:border-accent/50 hover:text-text lg:hidden"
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
