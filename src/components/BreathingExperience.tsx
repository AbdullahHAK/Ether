import { AnimatePresence, motion, useReducedMotion, useTransform } from 'motion/react'
import { Pause, Play, RotateCcw } from 'lucide-react'
import { useEffect, useId, useState } from 'react'
import { useBreathingSession, type BreathStatus } from '../hooks/useBreathingSession'
import { Orbit } from './ui/Orbit'
import { Reveal } from './ui/Reveal'

const TICKS = 60

function formatTime(s: number) {
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`
}

function centerLabel(status: BreathStatus, phase: 'inhale' | 'exhale') {
  if (status === 'idle') return 'Ready'
  if (status === 'complete') return 'Welcome back'
  if (status === 'paused') return 'Paused'
  return phase === 'inhale' ? 'Breathe in' : 'Breathe out'
}

export function BreathingExperience() {
  const session = useBreathingSession()
  const { status, phase, phaseCount, remainingSeconds, progress, breath } = session
  const reduce = useReducedMotion()
  const gid = useId().replace(/:/g, '')

  // Visual mapping. With reduced motion the orb barely changes size; light carries the rhythm instead.
  const orbScale = useTransform(breath, [0, 1], reduce ? [0.9, 0.94] : [0.62, 1])
  const haloScale = useTransform(breath, [0, 1], reduce ? [0.96, 1] : [0.72, 1.14])
  const glow = useTransform(breath, [0, 1], [0.35, 1])
  const haloOpacity = useTransform(breath, [0, 1], [0.25, 0.75])

  // Announce phase changes (not every second) to assistive tech.
  const [announcement, setAnnouncement] = useState('')
  useEffect(() => {
    if (status === 'running') setAnnouncement(phase === 'inhale' ? 'Breathe in' : 'Breathe out')
    else if (status === 'complete') setAnnouncement('Session complete. Welcome back.')
    else if (status === 'paused') setAnnouncement('Paused')
  }, [status, phase])

  const elapsedTicks = Math.floor(progress * TICKS)
  const running = status === 'running'
  const R = 176
  const C = 2 * Math.PI * R

  const primary = () => (running ? session.pause() : session.start())
  const primaryLabel =
    status === 'running' ? 'Pause' : status === 'paused' ? 'Resume' : status === 'complete' ? 'Begin again' : 'Start'
  const PrimaryIcon = running ? Pause : status === 'complete' ? RotateCcw : Play

  return (
    <section id="reset" aria-labelledby="reset-title" className="section relative overflow-hidden">
      {/* Soft vertical light column — the section glows rather than sits in a box */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(60% 55% at 70% 50%, rgba(168,199,187,0.10) 0%, rgba(6,20,17,0) 70%), linear-gradient(180deg, rgba(3,9,8,0) 0%, rgba(3,9,8,0.55) 50%, rgba(3,9,8,0) 100%)',
        }}
        aria-hidden="true"
      />

      <div className="container-ether relative grid items-center gap-14 lg:grid-cols-12 lg:gap-10">
        {/* ---------- Copy + controls ---------- */}
        <Reveal className="lg:col-span-5">
          <p className="eyebrow">03 — The ETHER Reset</p>
          <h2 id="reset-title" className="h-section mt-8 !text-[clamp(2.5rem,1.6rem+2.9vw,4.4rem)]">
            Take a moment.{' '}
            <span className="accent-tone block pt-1">Come back to yourself.</span>
          </h2>
          <p className="lead mt-7 max-w-md">
            A one-minute paced-breathing exercise: four seconds in, four seconds out. Follow the light, or
            simply read along. Stop whenever you like.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={primary}
              className="btn btn-primary min-w-[9.5rem]"
              aria-label={`${primaryLabel} breathing session`}
            >
              <PrimaryIcon size={16} strokeWidth={1.8} aria-hidden="true" />
              {primaryLabel}
            </button>
            <button
              type="button"
              onClick={session.reset}
              disabled={status === 'idle'}
              className="btn btn-ghost disabled:cursor-not-allowed disabled:opacity-40"
            >
              <RotateCcw size={15} strokeWidth={1.8} aria-hidden="true" />
              Reset
            </button>
          </div>

          <dl className="mt-10 grid max-w-md grid-cols-3 border-t border-line pt-6">
            <div>
              <dt className="meta">Remaining</dt>
              <dd className="mt-2 text-2xl font-light tabular-nums tracking-tight">{formatTime(remainingSeconds)}</dd>
            </div>
            <div>
              <dt className="meta">Rhythm</dt>
              <dd className="mt-2 text-2xl font-light tracking-tight">4 · 4</dd>
            </div>
            <div>
              <dt className="meta">Breaths</dt>
              <dd className="mt-2 text-2xl font-light tabular-nums tracking-tight">
                {status === 'idle' ? 0 : Math.min(8, Math.floor(session.elapsed / 8000) + 1)}
                <span className="text-muted">/8</span>
              </dd>
            </div>
          </dl>

          <p className="mt-8 max-w-md text-[0.8rem] leading-relaxed text-muted">
            This is a simple, general relaxation exercise — not a medical or therapeutic treatment. If you feel
            light-headed or uncomfortable, return to your natural breathing.
          </p>
        </Reveal>

        {/* ---------- Instrument ---------- */}
        <Reveal delay={0.15} className="lg:col-span-7">
          <div className="relative mx-auto aspect-square w-full max-w-[560px]">
            <Orbit
              className={`absolute inset-[-12%] h-[124%] w-[124%] max-w-none opacity-50 ${running ? '' : '[&_*]:![animation-play-state:paused]'}`}
              rings={5}
              tilt={0.3}
              animated
            />

            {/* Time ring + ticks */}
            <svg viewBox="0 0 400 400" className="absolute inset-0 h-full w-full -rotate-90" aria-hidden="true">
              <defs>
                <linearGradient id={`${gid}-arc`} x1="0" y1="0" x2="400" y2="400" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#F0F3EF" />
                  <stop offset="1" stopColor="#A8C7BB" />
                </linearGradient>
              </defs>
              <circle cx="200" cy="200" r={R} fill="none" stroke="rgba(220,240,230,0.10)" strokeWidth="1" />
              <circle
                cx="200"
                cy="200"
                r={R}
                fill="none"
                stroke={`url(#${gid}-arc)`}
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeDasharray={C}
                strokeDashoffset={C * (1 - progress)}
                style={{ transition: 'stroke-dashoffset 120ms linear' }}
              />
              {Array.from({ length: TICKS }, (_, i) => {
                const a = (i / TICKS) * Math.PI * 2
                const r1 = 188
                const r2 = i % 5 === 0 ? 197 : 193
                return (
                  <line
                    key={i}
                    x1={200 + Math.cos(a) * r1}
                    y1={200 + Math.sin(a) * r1}
                    x2={200 + Math.cos(a) * r2}
                    y2={200 + Math.sin(a) * r2}
                    stroke={i < elapsedTicks ? '#B5D9D0' : 'rgba(220,240,230,0.18)'}
                    strokeWidth={i % 5 === 0 ? 1.4 : 1}
                    style={{ transition: 'stroke 400ms ease' }}
                  />
                )
              })}
            </svg>

            {/* Breathing halo ring */}
            <motion.div
              className="absolute inset-[18%] rounded-full border border-luminous/40"
              style={{ scale: haloScale, opacity: haloOpacity }}
              aria-hidden="true"
            />

            {/* Luminous orb */}
            <motion.div
              className="absolute inset-[22%] rounded-full"
              style={{
                scale: orbScale,
                background:
                  'radial-gradient(circle at 50% 38%, rgba(240,243,239,0.34) 0%, rgba(181,217,208,0.2) 34%, rgba(168,199,187,0.1) 58%, rgba(16,35,31,0.35) 100%)',
                boxShadow:
                  'inset 0 1px 0 0 rgba(255,255,255,0.35), inset 0 0 60px rgba(181,217,208,0.25), 0 0 0 1px rgba(240,243,239,0.22), 0 0 80px rgba(181,217,208,0.18)',
                backdropFilter: 'blur(6px)',
              }}
              aria-hidden="true"
            >
              <motion.div
                className="absolute inset-[-30%] rounded-full blur-2xl"
                style={{
                  opacity: glow,
                  background: 'radial-gradient(closest-side, rgba(181,217,208,0.45), rgba(181,217,208,0))',
                }}
              />
            </motion.div>

            {/* Center readout */}
            <div className="absolute inset-0 grid place-items-center text-center">
              <div className="rounded-full px-6 py-4">
                <AnimatePresence mode="wait">
                  <motion.p
                    key={centerLabel(status, phase)}
                    initial={{ opacity: 0, y: 8, filter: 'blur(6px)' }}
                    animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                    exit={{ opacity: 0, y: -8, filter: 'blur(6px)' }}
                    transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                    className="text-[clamp(1.6rem,1.15rem+1.9vw,2.5rem)] font-medium leading-none tracking-[-0.035em] text-ink [text-shadow:0_2px_24px_rgba(3,9,8,0.65)]"
                  >
                    {centerLabel(status, phase)}
                  </motion.p>
                </AnimatePresence>
                <p className="mt-3 h-6 text-[0.72rem] font-semibold uppercase tracking-[0.22em] text-ink-2 tabular-nums">
                  {status === 'running' && (
                    <span className="text-[1.05rem] font-medium tracking-[0.08em] text-ink">{phaseCount}</span>
                  )}
                  {status === 'idle' && '60 seconds'}
                  {status === 'paused' && `${formatTime(remainingSeconds)} left`}
                  {status === 'complete' && 'One minute, well spent'}
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>

      <p className="sr-only" aria-live="polite" role="status">
        {announcement}
      </p>
    </section>
  )
}
