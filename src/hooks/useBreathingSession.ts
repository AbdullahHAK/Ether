import { useMotionValue, type MotionValue } from 'motion/react'
import { useCallback, useEffect, useRef, useState } from 'react'

export const SESSION_MS = 60_000
export const PHASE_MS = 4_000

export type BreathStatus = 'idle' | 'running' | 'paused' | 'complete'
export type BreathPhase = 'inhale' | 'exhale'

const easeInOutSine = (t: number) => -(Math.cos(Math.PI * t) - 1) / 2

/** Breath level 0 (empty) → 1 (full) for a given elapsed time. */
function breathAt(elapsed: number) {
  const idx = Math.floor(elapsed / PHASE_MS)
  const p = (elapsed % PHASE_MS) / PHASE_MS
  return idx % 2 === 0 ? easeInOutSine(p) : 1 - easeInOutSine(p)
}

export type BreathingSession = {
  status: BreathStatus
  phase: BreathPhase
  /** Whole seconds left in the current inhale/exhale (4 → 1). */
  phaseCount: number
  elapsed: number
  remainingSeconds: number
  progress: number
  /** 0 → 1 breath level, updated every frame without re-rendering. */
  breath: MotionValue<number>
  start: () => void
  pause: () => void
  reset: () => void
}

/**
 * Timing engine for the 60-second ETHER Reset.
 * Uses requestAnimationFrame + timestamps so pause/resume is exact, and
 * drives a MotionValue for smooth 60fps visuals with ~10 React renders/sec.
 */
export function useBreathingSession(): BreathingSession {
  const [status, setStatus] = useState<BreathStatus>('idle')
  const [elapsed, setElapsed] = useState(0)
  const breath = useMotionValue(0.35)

  const elapsedRef = useRef(0)
  const lastTs = useRef<number | null>(null)
  const raf = useRef<number | null>(null)

  const stopLoop = () => {
    if (raf.current !== null) cancelAnimationFrame(raf.current)
    raf.current = null
    lastTs.current = null
  }

  const tick = useCallback(
    (ts: number) => {
      if (lastTs.current === null) lastTs.current = ts
      const dt = ts - lastTs.current
      lastTs.current = ts
      const next = Math.min(SESSION_MS, elapsedRef.current + dt)
      const prevTenth = Math.floor(elapsedRef.current / 100)
      elapsedRef.current = next
      breath.set(breathAt(next))
      if (Math.floor(next / 100) !== prevTenth) setElapsed(next)

      if (next >= SESSION_MS) {
        stopLoop()
        setElapsed(SESSION_MS)
        setStatus('complete')
        breath.set(0.55)
        return
      }
      raf.current = requestAnimationFrame(tick)
    },
    [breath],
  )

  const start = useCallback(() => {
    if (status === 'running') return
    if (status === 'complete') {
      elapsedRef.current = 0
      setElapsed(0)
    }
    setStatus('running')
    lastTs.current = null
    raf.current = requestAnimationFrame(tick)
  }, [status, tick])

  const pause = useCallback(() => {
    if (status !== 'running') return
    stopLoop()
    setElapsed(elapsedRef.current)
    setStatus('paused')
  }, [status])

  const reset = useCallback(() => {
    stopLoop()
    elapsedRef.current = 0
    setElapsed(0)
    setStatus('idle')
    breath.set(0.35)
  }, [breath])

  // Pause automatically if the tab is hidden, so the session never "runs away".
  useEffect(() => {
    const onVis = () => {
      if (document.hidden && raf.current !== null) {
        stopLoop()
        setElapsed(elapsedRef.current)
        setStatus('paused')
      }
    }
    document.addEventListener('visibilitychange', onVis)
    return () => document.removeEventListener('visibilitychange', onVis)
  }, [])

  useEffect(() => stopLoop, [])

  const phaseIdx = Math.floor(Math.min(elapsed, SESSION_MS - 1) / PHASE_MS)
  const phase: BreathPhase = phaseIdx % 2 === 0 ? 'inhale' : 'exhale'
  const phaseCount = Math.max(1, Math.ceil((PHASE_MS - (elapsed % PHASE_MS)) / 1000))

  return {
    status,
    phase,
    phaseCount,
    elapsed,
    remainingSeconds: Math.ceil((SESSION_MS - elapsed) / 1000),
    progress: elapsed / SESSION_MS,
    breath,
    start,
    pause,
    reset,
  }
}
