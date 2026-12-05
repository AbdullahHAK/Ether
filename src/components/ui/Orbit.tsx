import { useId } from 'react'

type OrbitProps = {
  className?: string
  /** Number of concentric rings. */
  rings?: number
  /** Vertical squash of the ellipses (1 = circle). */
  tilt?: number
  /** Adds slow rotation (disabled automatically for reduced motion). */
  animated?: boolean
  /** Adds a soft luminous core. */
  core?: boolean
}

/**
 * Decorative orbital halo — an abstract echo of the hero photograph's
 * spinning light. Pure SVG, purely decorative.
 */
export function Orbit({ className = '', rings = 6, tilt = 0.32, animated = false, core = false }: OrbitProps) {
  const id = useId()
  const items = Array.from({ length: rings }, (_, i) => i)
  return (
    <svg viewBox="0 0 600 600" fill="none" aria-hidden="true" focusable="false" className={className}>
      <defs>
        <linearGradient id={`${id}-stroke`} x1="0" y1="300" x2="600" y2="300" gradientUnits="userSpaceOnUse">
          <stop stopColor="#A8C7BB" stopOpacity="0" />
          <stop offset="0.3" stopColor="#B5D9D0" stopOpacity="0.55" />
          <stop offset="0.52" stopColor="#FFFFFF" stopOpacity="0.95" />
          <stop offset="0.75" stopColor="#B5D9D0" stopOpacity="0.4" />
          <stop offset="1" stopColor="#A8C7BB" stopOpacity="0" />
        </linearGradient>
        <radialGradient id={`${id}-core`} cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(300 300) scale(170)">
          <stop stopColor="#B5D9D0" stopOpacity="0.35" />
          <stop offset="0.5" stopColor="#A8C7BB" stopOpacity="0.08" />
          <stop offset="1" stopColor="#A8C7BB" stopOpacity="0" />
        </radialGradient>
      </defs>
      {core && <circle cx="300" cy="300" r="170" fill={`url(#${id}-core)`} />}
      <g transform={`translate(300 300) scale(1 ${tilt}) translate(-300 -300)`}>
        {items.map((i) => {
          const r = 285 - i * (230 / Math.max(rings, 1))
          return (
            <g key={i} className={animated ? (i % 2 ? 'anim-orbit-mid' : 'anim-orbit-slow') : undefined}>
              <circle
                cx="300"
                cy="300"
                r={r}
                stroke={`url(#${id}-stroke)`}
                strokeWidth={i === 0 ? 1.4 : 1}
                strokeOpacity={1 - i * (0.7 / rings)}
                strokeDasharray={i % 3 === 1 ? '2 7' : undefined}
                transform={`rotate(${i * 37} 300 300)`}
              />
            </g>
          )
        })}
      </g>
    </svg>
  )
}
