import { motion } from 'motion/react'
import { principles } from '../data/content'
import { Reveal } from './ui/Reveal'

const base = import.meta.env.BASE_URL
const ease = [0.22, 1, 0.36, 1] as const

export function Principles() {
  return (
    <section id="principles" aria-labelledby="principles-title" className="section relative overflow-hidden">
      {/* The halo returns as atmosphere — a faint, masked echo of the hero photograph */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-[80%] opacity-[0.26]"
        style={{
          maskImage: 'radial-gradient(52% 44% at 62% 48%, #000 0%, rgba(0,0,0,0.5) 45%, transparent 100%)',
          WebkitMaskImage: 'radial-gradient(52% 44% at 62% 48%, #000 0%, rgba(0,0,0,0.5) 45%, transparent 100%)',
        }}
        aria-hidden="true"
      >
        <img
          src={`${base}images/ether-halo-detail.webp`}
          alt=""
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover object-center"
        />
      </div>

      <div className="container-ether relative">
        <Reveal className="max-w-4xl">
          <p className="eyebrow">07 — Principles</p>
          <h2 id="principles-title" className="h-section mt-8 !text-[var(--text-statement)] !leading-[1]">
            Better isn&rsquo;t always <span className="serif-accent">louder.</span>
          </h2>
        </Reveal>

        <ol className="mt-16 border-t border-line sm:mt-24">
          {principles.map((p, i) => (
            <motion.li
              key={p.lead}
              className="group grid gap-5 border-b border-line py-10 sm:py-12 lg:grid-cols-12 lg:items-center lg:gap-8"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '0px 0px -10% 0px' }}
              transition={{ duration: 1.1, delay: i * 0.08, ease }}
            >
              <span className="meta lg:col-span-1">0{i + 1}</span>
              <h3 className="text-[clamp(2.4rem,1.4rem+4vw,5rem)] font-extralight leading-[1] tracking-[-0.045em] lg:col-span-7">
                {p.lead}{' '}
                <span className="font-serif italic tracking-[-0.02em] text-luminous transition-[text-shadow] duration-700 group-hover:[text-shadow:0_0_32px_rgba(181,217,208,0.55)]">
                  {p.rest}
                </span>
              </h3>
              <p className="body-copy max-w-sm lg:col-span-4 lg:justify-self-end">{p.body}</p>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  )
}
