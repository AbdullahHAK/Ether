import { AnimatePresence, motion } from 'motion/react'
import { X } from 'lucide-react'
import { useEffect, useId, useRef, type ReactNode } from 'react'
import { createPortal } from 'react-dom'

type DialogProps = {
  open: boolean
  onClose: () => void
  title: string
  /** Visually hide the title (still announced to assistive tech). */
  hideTitle?: boolean
  eyebrow?: string
  children: ReactNode
  size?: 'md' | 'lg'
}

const FOCUSABLE =
  'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])'

/** Accessible modal: focus trap, Escape to close, scroll lock, focus restore. */
export function Dialog({ open, onClose, title, hideTitle, eyebrow, children, size = 'md' }: DialogProps) {
  const titleId = useId()
  const panelRef = useRef<HTMLDivElement>(null)
  const lastFocused = useRef<HTMLElement | null>(null)
  const onCloseRef = useRef(onClose)
  useEffect(() => {
    onCloseRef.current = onClose
  }, [onClose])

  useEffect(() => {
    if (!open) return
    lastFocused.current = document.activeElement as HTMLElement | null
    const html = document.documentElement
    const prevOverflow = html.style.overflow
    html.style.overflow = 'hidden'

    const t = window.setTimeout(() => {
      const first = panelRef.current?.querySelector<HTMLElement>('[data-autofocus]') ??
        panelRef.current?.querySelector<HTMLElement>(FOCUSABLE)
      first?.focus()
    }, 30)

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault()
        onCloseRef.current()
        return
      }
      if (e.key !== 'Tab' || !panelRef.current) return
      const nodes = Array.from(panelRef.current.querySelectorAll<HTMLElement>(FOCUSABLE))
      if (nodes.length === 0) return
      const first = nodes[0]
      const last = nodes[nodes.length - 1]
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault()
        last.focus()
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault()
        first.focus()
      }
    }
    document.addEventListener('keydown', onKey)

    return () => {
      window.clearTimeout(t)
      document.removeEventListener('keydown', onKey)
      html.style.overflow = prevOverflow
      lastFocused.current?.focus?.({ preventScroll: true })
    }
  }, [open])

  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[90] flex items-end justify-center sm:items-center sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35 }}
        >
          <div
            className="absolute inset-0 bg-bg-deep/80 backdrop-blur-md"
            onClick={onClose}
            aria-hidden="true"
          />
          <motion.div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            className={`surface relative z-10 flex max-h-[92svh] w-full flex-col overflow-hidden rounded-b-none sm:rounded-b-[var(--radius-lg)] ${
              size === 'lg' ? 'sm:max-w-3xl' : 'sm:max-w-xl'
            }`}
            style={{ background: 'linear-gradient(180deg, #10231f 0%, #061411 100%)' }}
            initial={{ opacity: 0, y: 40, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.98 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          >
            <div
              className="pointer-events-none absolute -top-40 left-1/2 h-72 w-[140%] -translate-x-1/2 rounded-[50%] opacity-70"
              style={{ background: 'radial-gradient(closest-side, rgba(181,217,208,0.16), transparent)' }}
              aria-hidden="true"
            />
            <div className="relative flex items-start justify-between gap-6 px-6 pt-6 sm:px-10 sm:pt-9">
              <div>
                {eyebrow && <p className="eyebrow">{eyebrow}</p>}
                <h2
                  id={titleId}
                  className={hideTitle ? 'sr-only' : 'h-card mt-4 max-w-[26ch] !text-[clamp(1.6rem,1.2rem+1.6vw,2.4rem)] !leading-[1.08] !font-medium !tracking-[-0.03em]'}
                >
                  {title}
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="grid h-11 w-11 flex-none place-items-center rounded-full border border-line-strong text-ink-2 transition-colors hover:border-luminous/50 hover:text-ink"
                aria-label="Close dialog"
              >
                <X size={18} strokeWidth={1.6} />
              </button>
            </div>
            <div className="relative overflow-y-auto overscroll-contain px-6 pb-8 pt-6 sm:px-10 sm:pb-10">
              {children}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  )
}
