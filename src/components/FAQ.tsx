import { AnimatePresence, motion } from 'motion/react'
import { Plus } from 'lucide-react'
import { useId, useState } from 'react'
import { site } from '../config/site'
import { faq } from '../data/faq'
import { Reveal } from './ui/Reveal'

export function FAQ() {
  const [open, setOpen] = useState<number | null>(0)
  const baseId = useId()

  return (
    <section id="faq" aria-labelledby="faq-title" className="section relative">
      <div className="container-ether relative grid gap-14 lg:grid-cols-12 lg:gap-10">
        <Reveal className="lg:col-span-4">
          <div className="lg:sticky lg:top-32">
            <p className="eyebrow">09 — Questions</p>
            <h2 id="faq-title" className="h-section mt-8">
              Good to <span className="accent-tone">know.</span>
            </h2>
            <p className="body-copy mt-6 max-w-xs">
              Still wondering about something? Write to us at{' '}
              <a
                href={`mailto:${site.contactEmail}`}
                className="text-ink underline decoration-line-strong underline-offset-4 transition-colors hover:decoration-luminous"
              >
                {site.contactEmail}
              </a>
              .
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.1} className="lg:col-span-8">
          <ul className="border-t border-line">
            {faq.map((item, i) => {
              const isOpen = open === i
              const btnId = `${baseId}-q${i}`
              const panelId = `${baseId}-a${i}`
              return (
                <li key={item.q} className="border-b border-line">
                  <h3>
                    <button
                      id={btnId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpen(isOpen ? null : i)}
                      className="group flex w-full items-center justify-between gap-6 rounded-none py-6 text-left sm:py-7"
                    >
                      <span
                        className={`text-[1.1rem] font-medium tracking-[-0.015em] transition-colors duration-300 sm:text-[1.3rem] ${
                          isOpen ? 'text-ink' : 'text-ink-2 group-hover:text-ink'
                        }`}
                      >
                        {item.q}
                      </span>
                      <span
                        className={`grid h-10 w-10 flex-none place-items-center rounded-full border transition-all duration-500 ease-[var(--ease-out)] ${
                          isOpen
                            ? 'rotate-45 border-luminous/50 bg-luminous/10 text-luminous'
                            : 'border-line-strong text-ink-2 group-hover:border-luminous/40'
                        }`}
                        aria-hidden="true"
                      >
                        <Plus size={16} strokeWidth={1.6} />
                      </span>
                    </button>
                  </h3>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={panelId}
                        role="region"
                        aria-labelledby={btnId}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="max-w-2xl space-y-4 pb-8 pr-14">
                          {item.a.map((p) => (
                            <p key={p} className="body-copy">
                              {p}
                            </p>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </li>
              )
            })}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}
