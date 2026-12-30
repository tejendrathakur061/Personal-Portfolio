import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Download, X } from 'lucide-react'
import { useEffect, useRef } from 'react'
import { navLinks, profile } from '../data/resume'
import SocialLinks from './SocialLinks'

export default function MobileNav({ open, onClose }) {
  const panelRef = useRef(null)
  const closeRef = useRef(null)

  // Escape closes, Tab is trapped inside the panel, focus returns to the trigger.
  useEffect(() => {
    if (!open) return

    const trigger = document.activeElement
    closeRef.current?.focus()

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        onClose()
        return
      }
      if (event.key !== 'Tab') return

      const focusable = panelRef.current?.querySelectorAll('a[href], button:not([disabled])')
      if (!focusable || focusable.length === 0) return

      const first = focusable[0]
      const last = focusable[focusable.length - 1]

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', onKeyDown)

    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = previousOverflow
      if (trigger instanceof HTMLElement) trigger.focus()
    }
  }, [open, onClose])

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          ref={panelRef}
          role="dialog"
          aria-modal="true"
          aria-label="Main menu"
          className="fixed inset-0 z-[60] overflow-y-auto bg-bg/95 backdrop-blur-xl lg:hidden"
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.2, ease: 'easeOut' }}
        >
          <div className="container-content flex min-h-full flex-col">
            <div className="flex items-center justify-between py-5">
              <span className="font-display text-2xl leading-none">Menu</span>
              <button
                ref={closeRef}
                type="button"
                onClick={onClose}
                aria-label="Close menu"
                className="grid h-10 w-10 place-items-center rounded-full border border-border bg-surface text-text transition duration-300 hover:border-text/30"
              >
                <X size={18} aria-hidden="true" />
              </button>
            </div>

            <nav aria-label="Mobile" className="mt-4">
              <ul className="flex flex-col">
                {navLinks.map((link, index) => (
                  <li key={link.href} className="border-b border-border">
                    <a
                      href={link.href}
                      onClick={onClose}
                      className="group flex items-center justify-between py-4"
                    >
                      <span className="flex items-baseline gap-3">
                        <span className="text-xs font-bold tabular-nums text-accent">
                          0{index + 1}
                        </span>
                        <span className="font-display text-4xl leading-none">{link.label}</span>
                      </span>
                      <ArrowUpRight
                        size={22}
                        aria-hidden="true"
                        className="text-muted transition duration-300 group-hover:-translate-y-0.5 group-hover:text-accent"
                      />
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="mt-auto space-y-5 pb-10 pt-10">
              {profile.resumeFile ? (
                <a
                  href={profile.resumeFile}
                  download
                  onClick={onClose}
                  className="btn btn-primary w-full"
                >
                  <Download size={16} aria-hidden="true" />
                  Download resume
                </a>
              ) : null}
              <SocialLinks />
            </div>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  )
}
