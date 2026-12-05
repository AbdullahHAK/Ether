import { motion } from 'motion/react'
import { useId, useMemo } from 'react'
import { Orbit } from './ui/Orbit'
import { Reveal } from './ui/Reveal'

/** Builds a waveform that starts as noise and resolves into a single calm frequency. */
function useWavePath(width = 1200, height = 120, points = 240) {
  return useMemo(() => {
    // Deterministic pseudo-random so the shape is stable between renders.
    let seed = 7
    const rand = () => {
      seed = (seed * 16807) % 2147483647
      return seed / 2147483647 - 0.5
    }
    const mid = height / 2
    let d = ''
    for (let i = 0; i <= points; i++) {
      const t = i / points
      const x = t * width
      const calm = Math.min(1, Math.max(0, (t - 0.28) / 0.42)) // 0 = noise, 1 = calm
      const eased = calm * calm * (3 - 2 * calm)
      const noise = rand() * height * 0.78 * (1 - eased)
      const sine = Math.sin(t * Math.PI * 9) * height * 0.22 * eased
      const y = mid + noise + sine
      d += `${i === 0 ? 'M' : 'L'}${x.toFixed(1)} ${y.toFixed(1)} `
    }
    return d.trim()
  }, [width, height, points])
}

export function Philosophy() {
  const wave = useWavePath()
  const gid = useId()

  return (
    <section id="philosophy" aria-labelledby="philosophy-title" className="section relative !pt-[calc(var(--section-y)*0.55)]">
      {/* ambient light + orbit rising out of the hero */}
      <div className="ambient -top-40 right-[-10%] h-[620px] w-[620px]" aria-hidden="true" />
      <Orbit
        className="pointer-events-none absolute -top-[18%] right-[-30%] w-[880px] max-w-none opacity-20 sm:right-[-18%] sm:opacity-35 lg:-top-[26%] lg:right-[-8%] lg:w-[980px]"
        rings={7}
        tilt={0.3}
        animated
      />

      <div className="container-ether relative">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
          <Reveal className="lg:col-span-8">
            <p className="eyebrow">01 — The Philosophy</p>
            <h2 id="philosophy-title" className="h-section mt-8 !text-[var(--text-statement)] !leading-[1]">
              The world is loud.{' '}
              <span className="serif-accent block pt-2 text-[1.06em]">Your mind doesn&rsquo;t have to be.</span>
            </h2>
          </Reveal>

          <Reveal delay={0.15} className="flex flex-col justify-end lg:col-span-4 lg:pb-3">
            <div className="max-w-sm border-l border-line pl-6">
              <p className="body-copy">
                Between constant notifications, endless expectations and everyday distractions, finding space
                to think clearly has become increasingly important.
              </p>
              <p className="mt-6 font-serif text-[1.65rem] italic leading-snug text-ink">
                ETHER exists to make that space.
              </p>
            </div>
          </Reveal>
        </div>

        {/* Noise → frequency */}
        <Reveal delay={0.1} className="mt-20 sm:mt-28">
          <div className="flex items-center justify-between">
            <span className="meta">Noise</span>
            <span className="meta text-accent">Your frequency</span>
          </div>
          <svg
            viewBox="0 0 1200 120"
            preserveAspectRatio="none"
            className="mt-5 h-20 w-full sm:h-28"
            role="img"
            aria-label="A jagged, noisy line gradually smoothing into a calm, regular wave."
          >
            <defs>
              <linearGradient id={gid} x1="0" x2="1200" y1="0" y2="0" gradientUnits="userSpaceOnUse">
                <stop stopColor="#84968D" stopOpacity="0.25" />
                <stop offset="0.45" stopColor="#B4C1BA" stopOpacity="0.6" />
                <stop offset="0.8" stopColor="#F0F3EF" />
                <stop offset="1" stopColor="#B5D9D0" />
              </linearGradient>
            </defs>
            <motion.path
              d={wave}
              fill="none"
              stroke={`url(#${gid})`}
              strokeWidth="1.25"
              vectorEffect="non-scaling-stroke"
              strokeLinejoin="round"
              initial={{ pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true, margin: '0px 0px -10% 0px' }}
              transition={{ duration: 2.6, ease: [0.65, 0, 0.35, 1] }}
            />
          </svg>
          <div className="hairline mt-5" />
        </Reveal>
      </div>
    </section>
  )
}
