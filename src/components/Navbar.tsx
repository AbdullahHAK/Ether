import { AnimatePresence, motion } from 'motion/react'
import { ArrowRight } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { primaryNav } from '../config/site'
import { useActiveSection } from '../hooks/useActiveSection'
import { useScrolled } from '../hooks/useScrolled'
import { Logo } from './ui/Logo'

const sectionIds = ['philosophy', 'experiences', 'reset', 'catalog', 'how-it-works', 'membership', 'principles', 'journal', 'faq']

/** Which nav item a section belongs to. */
const sectionToNav: Record<string, string> = {
  philosophy: '#philosophy',
  experiences: '#experiences',
  reset: '#experiences',
  catalog: '#experiences',
  'how-it-works': '#experiences',
  membership: '#membership',
  principles: '#membership',
  journal: '#journal',
  faq: '#journal',
}

export function Navbar() {
  const scrolled = useScrolled(24)
  const active = useActiveSection(sectionIds)
  const activeHref = active ? sectionToNav[active] : null
  const [open, setOpen] = useState(false)
  const toggleRef = useRef<HTMLButtonElement>(null)
  const panelRef = useRef<HTMLDivElement>(null)

  // Mobile menu: lock scroll, close on Escape, trap focus, restore focus.
  useEffect(() => {
    if (!open) return
    const html = document.documentElement
    const prev = html.style.overflow
    html.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false)
        toggleRef.current?.focus()
      }
      if (e.key === 'Tab' && panelRef.current) {
        const nodes = Array.from(panelRef.current.querySelectorAll<HTMLElement>('a, button'))
        const all = [toggleRef.current!, ...nodes]
        const first = all[0]
        const last = all[all.length - 1]
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault()
          last.focus()
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault()
          first.focus()
        }
      }
    }
    document.addEventListener('keydown', onKey)
    return () => {
      html.style.overflow = prev
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  // Close the mobile menu if the viewport grows to desktop.
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)')
    const onChange = () => mq.matches && setOpen(false)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  const solid = scrolled || open

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div
        className={`absolute inset-0 transition-all duration-700 ease-[var(--ease-out)] ${
          solid
            ? 'border-b border-line bg-bg/70 backdrop-blur-xl backdrop-saturate-150'
            : 'border-b border-transparent bg-transparent'
        }`}
        aria-hidden="true"
      />
      <nav
        aria-label="Primary"
        className={`container-ether relative flex items-center justify-between transition-[height] duration-700 ease-[var(--ease-out)] ${
          scrolled ? 'h-[64px]' : 'h-[var(--nav-h)] lg:h-[88px]'
        }`}
      >
        <a href="#top" className="rounded-full py-2" aria-label="ETHER — back to top" onClick={() => setOpen(false)}>
          <Logo />
        </a>

        <ul className="hidden items-center gap-1 lg:flex">
          {primaryNav.map((item) => {
            const isActive = activeHref === item.href
            return (
              <li key={item.href}>
                <a
                  href={item.href}
                  aria-current={isActive ? 'true' : undefined}
                  className={`group relative rounded-full px-4 py-2 text-[0.875rem] font-medium transition-colors duration-300 ${
                    isActive ? 'text-ink' : 'text-ink-2 hover:text-ink'
                  }`}
                >
                  {item.label}
                  <span
                    className={`absolute inset-x-4 -bottom-0.5 h-px origin-left bg-gradient-to-r from-transparent via-luminous to-transparent transition-transform duration-500 ${
                      isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                    }`}
                    aria-hidden="true"
                  />
                </a>
              </li>
            )
          })}
        </ul>

        <div className="flex items-center gap-3">
          <a href="#reset" className="btn btn-ghost btn-sm hidden sm:inline-flex">
            Begin Your Journey
            <ArrowRight size={15} strokeWidth={1.8} className="btn-arrow" aria-hidden="true" />
          </a>
          <button
            ref={toggleRef}
            type="button"
            className="relative grid h-11 w-11 place-items-center rounded-full border border-line-strong bg-bg/30 backdrop-blur-md lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((v) => !v)}
          >
            <span className="relative block h-3 w-[18px]" aria-hidden="true">
              <span
                className={`absolute left-0 h-px w-full bg-ink transition-all duration-500 ease-[var(--ease-out)] ${
                  open ? 'top-1.5 rotate-45' : 'top-0'
                }`}
              />
              <span
                className={`absolute left-0 h-px bg-ink transition-all duration-500 ease-[var(--ease-out)] ${
                  open ? 'top-1.5 w-full -rotate-45' : 'top-3 w-2/3'
                }`}
              />
            </span>
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            ref={panelRef}
            className="fixed inset-x-0 bottom-0 top-[var(--nav-h)] overflow-y-auto bg-bg/95 backdrop-blur-2xl lg:hidden"
            style={{ top: scrolled ? 64 : undefined }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
          >
            <div
              className="pointer-events-none absolute -right-1/3 top-10 h-[70vw] w-[110vw] rounded-[50%] border border-line opacity-60"
              style={{ transform: 'rotate(-12deg) scaleY(0.35)' }}
              aria-hidden="true"
            />
            <div className="container-ether relative flex min-h-full flex-col pb-10 pt-8">
              <p className="eyebrow">Menu</p>
              <ul className="mt-8 flex flex-col">
                {primaryNav.map((item, i) => (
                  <motion.li
                    key={item.href}
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.06 * i + 0.08, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                    className="border-b border-line"
                  >
                    <a
                      href={item.href}
                      onClick={() => setOpen(false)}
                      className="flex items-baseline justify-between py-5 text-[2rem] font-medium tracking-[-0.035em] text-ink"
                    >
                      {item.label}
                      <span className="text-sm font-medium tabular-nums text-muted">0{i + 1}</span>
                    </a>
                  </motion.li>
                ))}
              </ul>
              <div className="mt-auto pt-12">
                <a href="#reset" onClick={() => setOpen(false)} className="btn btn-primary w-full">
                  Begin Your Journey
                  <ArrowRight size={16} strokeWidth={1.8} className="btn-arrow" aria-hidden="true" />
                </a>
                <p className="mt-6 text-center text-sm tracking-[0.02em] text-muted">Find your inner frequency.</p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
