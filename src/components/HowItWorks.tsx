import { motion } from 'motion/react'
import { steps } from '../data/content'
import { SectionHeading } from './ui/SectionHeading'

const ease = [0.22, 1, 0.36, 1] as const

/** Small orbital marker: a point of light inside a tilted ring. */
function OrbitalMarker({ index }: { index: number }) {
  return (
    <span className="relative grid h-14 w-14 flex-none place-items-center" aria-hidden="true">
      <span className="absolute inset-0 rounded-full bg-bg" />
      <svg viewBox="0 0 56 56" className="absolute inset-0 h-full w-full">
        <ellipse
          cx="28"
          cy="28"
          rx="25"
          ry="9"
          fill="none"
          stroke="#B5D9D0"
          strokeOpacity="0.55"
          transform={`rotate(${-18 + index * 18} 28 28)`}
        />
        <circle cx="28" cy="28" r="15" fill="none" stroke="rgba(220,240,230,0.14)" />
      </svg>
      <span className="relative h-2.5 w-2.5 rounded-full bg-ink shadow-[0_0_14px_4px_rgba(181,217,208,0.45)]" />
    </span>
  )
}

export function HowItWorks() {
  return (
    <section id="how-it-works" aria-labelledby="how-title" className="section relative">
      <div className="container-ether relative">
        <SectionHeading
          id="how-title"
          eyebrow="05 — How it works"
          align="center"
          title={
            <>
              A simpler way to <span className="accent-tone">find your rhythm.</span>
            </>
          }
        />

        <div className="relative mt-16 sm:mt-24">
          {/* connecting line — horizontal on desktop, vertical on mobile */}
          <motion.span
            className="absolute left-0 right-0 top-7 hidden h-px origin-left bg-gradient-to-r from-transparent via-line-strong to-transparent md:block"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, margin: '0px 0px -15% 0px' }}
            transition={{ duration: 1.8, ease }}
            aria-hidden="true"
          />
          <motion.span
            className="absolute bottom-6 left-7 top-7 w-px origin-top bg-gradient-to-b from-line-strong via-line-strong to-transparent md:hidden"
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true, margin: '0px 0px -15% 0px' }}
            transition={{ duration: 1.8, ease }}
            aria-hidden="true"
          />

          <ol className="relative grid gap-12 md:grid-cols-3 md:gap-10">
            {steps.map((s, i) => (
              <motion.li
                key={s.n}
                className="flex gap-6 md:flex-col md:items-center md:text-center"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '0px 0px -10% 0px' }}
                transition={{ duration: 1, delay: 0.25 + i * 0.18, ease }}
              >
                <OrbitalMarker index={i} />
                <div className="md:mt-8">
                  <p className="text-[2.6rem] font-light leading-none tracking-[-0.04em] tabular-nums text-luminous/80">{s.n}</p>
                  <h3 className="mt-4 text-[0.78rem] font-semibold uppercase tracking-[0.2em] text-ink">{s.title}</h3>
                  <p className="body-copy mt-3 max-w-[19rem] md:mx-auto">{s.body}</p>
                </div>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
