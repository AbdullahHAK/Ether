import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { ArrowRight } from 'lucide-react'
import { useRef } from 'react'

const base = import.meta.env.BASE_URL
const ease = [0.22, 1, 0.36, 1] as const

const fadeUp = (delay: number) => ({
  initial: { opacity: 0, y: 26 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 1.2, delay, ease },
})

export function Hero() {
  const ref = useRef<HTMLElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  // A very gentle drift as the hero leaves — never more than a few percent.
  const imgY = useTransform(scrollYProgress, [0, 1], ['0%', reduce ? '0%' : '8%'])
  const contentY = useTransform(scrollYProgress, [0, 1], ['0%', reduce ? '0%' : '-14%'])
  const contentOpacity = useTransform(scrollYProgress, [0, 0.75], [1, reduce ? 1 : 0])

  return (
    <section
      ref={ref}
      id="top"
      aria-labelledby="hero-title"
      className="relative isolate flex h-[100svh] min-h-[640px] flex-col overflow-hidden lg:min-h-[720px]"
    >
      {/* ---------- Photograph ---------- */}
      <motion.div
        className="hero-media absolute inset-x-0 top-0 -z-10 h-[64%] sm:h-[88%] lg:inset-y-0 lg:left-[12%] lg:right-0 lg:h-auto"
        style={{ y: imgY }}
      >
        <motion.picture
          className="block h-full w-full"
          initial={{ opacity: 0, scale: reduce ? 1 : 1.06 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 2.4, ease }}
        >
          <img
            src={`${base}images/ether-hero.webp`}
            alt="A figure in a pale sweatshirt stands in a dark teal haze, their head encircled by a spinning, luminous silver halo of light."
            width={1672}
            height={941}
            fetchPriority="high"
            decoding="async"
            className="h-full w-full object-cover object-[50%_22%] sm:object-[50%_30%] lg:object-[50%_40%]"
          />
        </motion.picture>
      </motion.div>

      {/* ---------- Atmospheric overlays ---------- */}
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
        {/* overall tint for legibility */}
        <div className="absolute inset-0 bg-bg-deep/20" />
        {/* top shade so the integrated nav stays readable */}
        <div className="absolute inset-x-0 top-0 h-48 bg-gradient-to-b from-bg-deep/70 to-transparent" />
        {/* left reading shade (desktop) */}
        <div
          className="absolute inset-0 hidden lg:block"
          style={{
            background:
              'linear-gradient(90deg, #061411 0%, #061411 10%, rgba(6,20,17,0.82) 22%, rgba(6,20,17,0.35) 42%, rgba(6,20,17,0) 62%)',
          }}
        />
        {/* bottom dissolve into the page canvas */}
        <div
          className="absolute inset-x-0 bottom-0 h-[72%] sm:h-[62%] lg:h-[46%]"
          style={{
            background:
              'linear-gradient(180deg, rgba(6,20,17,0) 0%, rgba(6,20,17,0.55) 38%, rgba(6,20,17,0.9) 70%, #061411 100%)',
          }}
        />
        {/* halo spill — carries the silver light beyond the photograph */}
        <div
          className="anim-shimmer absolute left-[58%] top-[18%] h-[38vh] w-[60vw] -translate-x-1/2 rounded-[50%] opacity-60 blur-3xl"
          style={{ background: 'radial-gradient(closest-side, rgba(181,217,208,0.12), transparent)' }}
        />
      </div>

      {/* ---------- Copy ---------- */}
      <motion.div
        className="container-ether relative mt-auto pb-[max(7.5rem,13vh)] lg:pb-[max(6rem,14vh)]"
        style={{ y: contentY, opacity: contentOpacity }}
      >
        <div className="max-w-[40rem]">
          <motion.p className="eyebrow" {...fadeUp(0.35)}>
            A practice for modern minds
          </motion.p>
          <motion.h1
            id="hero-title"
            className="h-display mt-6 sm:mt-7"
            {...fadeUp(0.5)}
          >
            Find your inner <span className="serif-accent text-silver pr-1 text-[1.08em]">frequency.</span>
          </motion.h1>
          <motion.p className="lead mt-6 max-w-[33rem] sm:mt-7" {...fadeUp(0.7)}>
            Make space for clearer thinking, deeper rest and more intentional living. Discover simple
            rituals designed to bring you back to yourself.
          </motion.p>
          <motion.div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4" {...fadeUp(0.9)}>
            <a href="#experiences" className="btn btn-primary">
              Explore Your Rituals
              <ArrowRight size={16} strokeWidth={1.8} className="btn-arrow" aria-hidden="true" />
            </a>
            <a href="#philosophy" className="btn btn-ghost">
              Discover ETHER
            </a>
          </motion.div>
        </div>
      </motion.div>

      {/* ---------- Scroll cue + meta ---------- */}
      <motion.div
        className="pointer-events-none absolute inset-x-0 bottom-6 sm:bottom-8"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.2, delay: 1.5 }}
      >
        <div className="container-ether flex items-end justify-between">
          <span className="meta hidden lg:block">Focus · Restore · Sleep</span>
          <a
            href="#philosophy"
            className="pointer-events-auto mx-auto flex flex-col items-center gap-3 rounded-full px-3 py-1 text-muted transition-colors hover:text-ink lg:mx-0"
            aria-label="Scroll to the ETHER philosophy"
          >
            <span className="text-[0.65rem] font-semibold uppercase tracking-[0.32em]">Scroll</span>
            <span className="scroll-cue__line" aria-hidden="true" />
          </a>
          <span className="meta hidden lg:block">No. 01 — The Inner Frequency</span>
        </div>
      </motion.div>
    </section>
  )
}
