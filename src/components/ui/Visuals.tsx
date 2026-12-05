import { useId } from 'react'

export type VisualKind = 'focus' | 'restore' | 'sleep' | 'daily' | 'teams'

/**
 * Abstract, original SVG compositions — each a variation on the hero's
 * orbital light. Decorative only (aria-hidden). Scales to its container.
 */
export function AbstractVisual({ kind, className = '' }: { kind: VisualKind; className?: string }) {
  const id = useId().replace(/:/g, '')
  return (
    <svg
      viewBox="0 0 400 300"
      preserveAspectRatio="xMidYMid slice"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <radialGradient id={`${id}-glow`} cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#B5D9D0" stopOpacity="0.5" />
          <stop offset="0.45" stopColor="#A8C7BB" stopOpacity="0.12" />
          <stop offset="1" stopColor="#A8C7BB" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${id}-line`} x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor="#B5D9D0" stopOpacity="0" />
          <stop offset="0.5" stopColor="#F0F3EF" stopOpacity="0.9" />
          <stop offset="1" stopColor="#B5D9D0" stopOpacity="0" />
        </linearGradient>
        <linearGradient id={`${id}-fade`} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#F0F3EF" stopOpacity="0.95" />
          <stop offset="1" stopColor="#A8C7BB" stopOpacity="0.1" />
        </linearGradient>
      </defs>
      {renderKind(kind, id)}
    </svg>
  )
}

function renderKind(kind: VisualKind, id: string) {
  switch (kind) {
    case 'focus':
      // Concentric rings narrowing to a single bright point — attention gathering.
      return (
        <g>
          <circle cx="200" cy="150" r="150" fill={`url(#${id}-glow)`} opacity="0.55" />
          {[132, 104, 80, 58, 40, 25].map((r, i) => (
            <circle
              key={r}
              cx="200"
              cy="150"
              r={r}
              fill="none"
              stroke="#F0F3EF"
              strokeOpacity={0.1 + i * 0.1}
              strokeWidth={i === 5 ? 1.2 : 0.8}
              strokeDasharray={i % 2 ? undefined : '1 5'}
            />
          ))}
          <line x1="20" y1="150" x2="380" y2="150" stroke={`url(#${id}-line)`} strokeWidth="0.8" opacity="0.6" />
          <line x1="200" y1="10" x2="200" y2="290" stroke="#B5D9D0" strokeOpacity="0.14" strokeWidth="0.8" />
          <circle cx="200" cy="150" r="5" fill="#F0F3EF" />
          <circle cx="200" cy="150" r="14" fill="#B5D9D0" opacity="0.25" />
        </g>
      )
    case 'restore':
      // Long, slow waves — a breath moving through still air.
      return (
        <g>
          <ellipse cx="200" cy="150" rx="190" ry="110" fill={`url(#${id}-glow)`} opacity="0.5" />
          {Array.from({ length: 9 }, (_, i) => {
            const y = 70 + i * 20
            const a = 18 - Math.abs(4 - i) * 3
            return (
              <path
                key={i}
                d={`M-10 ${y} C 70 ${y - a}, 130 ${y + a}, 200 ${y} S 330 ${y - a}, 410 ${y}`}
                fill="none"
                stroke={`url(#${id}-line)`}
                strokeWidth={i === 4 ? 1.4 : 0.8}
                opacity={0.25 + (1 - Math.abs(4 - i) / 4) * 0.7}
              />
            )
          })}
        </g>
      )
    case 'sleep':
      // A thin crescent and a scattering of distant points.
      return (
        <g>
          <circle cx="250" cy="130" r="130" fill={`url(#${id}-glow)`} opacity="0.45" />
          <mask id={`${id}-moon`}>
            <rect width="400" height="300" fill="#000" />
            <circle cx="250" cy="130" r="62" fill="#fff" />
            <circle cx="276" cy="112" r="58" fill="#000" />
          </mask>
          <circle cx="250" cy="130" r="62" fill={`url(#${id}-fade)`} mask={`url(#${id}-moon)`} />
          <circle cx="250" cy="130" r="92" fill="none" stroke="#F0F3EF" strokeOpacity="0.08" />
          {[
            [70, 60, 1.4], [120, 210, 1], [330, 230, 1.2], [360, 70, 0.9], [60, 250, 0.8],
            [160, 90, 0.8], [300, 40, 1], [40, 150, 1.1], [190, 260, 0.7], [370, 160, 0.8],
          ].map(([x, y, r], i) => (
            <circle key={i} cx={x} cy={y} r={r} fill="#F0F3EF" opacity={0.35 + (i % 3) * 0.2} />
          ))}
          <path d="M0 268 Q 200 238 400 268" fill="none" stroke={`url(#${id}-line)`} strokeWidth="0.8" opacity="0.5" />
        </g>
      )
    case 'daily':
      // A low horizon with arcs rising — the same light, returning each day.
      return (
        <g>
          <ellipse cx="200" cy="215" rx="200" ry="120" fill={`url(#${id}-glow)`} opacity="0.55" />
          {[150, 118, 88, 60, 34].map((r, i) => (
            <path
              key={r}
              d={`M ${200 - r} 215 A ${r} ${r} 0 0 1 ${200 + r} 215`}
              fill="none"
              stroke="#F0F3EF"
              strokeOpacity={0.12 + i * 0.16}
              strokeWidth={i === 4 ? 1.3 : 0.8}
            />
          ))}
          <line x1="0" y1="215" x2="400" y2="215" stroke={`url(#${id}-line)`} strokeWidth="1" />
          <circle cx="200" cy="215" r="6" fill="#F0F3EF" />
        </g>
      )
    case 'teams':
      // Several orbits sharing one centre — individual rhythms, moving together.
      return (
        <g>
          <circle cx="200" cy="150" r="140" fill={`url(#${id}-glow)`} opacity="0.5" />
          {[0, 60, 120].map((rot, i) => (
            <ellipse
              key={rot}
              cx="200"
              cy="150"
              rx="150"
              ry="46"
              fill="none"
              stroke={`url(#${id}-line)`}
              strokeWidth="1"
              opacity={0.55 + i * 0.15}
              transform={`rotate(${rot - 15} 200 150)`}
            />
          ))}
          {[
            [338, 113], [118, 32], [113, 251],
          ].map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r="3.2" fill="#B5D9D0" />
          ))}
          <circle cx="200" cy="150" r="7" fill="#F0F3EF" />
          <circle cx="200" cy="150" r="20" fill="#B5D9D0" opacity="0.18" />
        </g>
      )
  }
}
