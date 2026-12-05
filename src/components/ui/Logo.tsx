import { useId } from 'react'

type LogoProps = { className?: string; showWordmark?: boolean }

/** Original ETHER mark: a tilted orbital halo above a single point of light. */
export function LogoMark({ className = 'h-7 w-7' }: { className?: string }) {
  const id = useId()
  return (
    <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={`${id}-g`} x1="2" y1="18" x2="38" y2="18" gradientUnits="userSpaceOnUse">
          <stop stopColor="#B5D9D0" stopOpacity="0.25" />
          <stop offset="0.5" stopColor="#FFFFFF" />
          <stop offset="1" stopColor="#A8C7BB" stopOpacity="0.35" />
        </linearGradient>
      </defs>
      <ellipse cx="20" cy="17" rx="17" ry="6" stroke={`url(#${id}-g)`} strokeWidth="1.6" />
      <ellipse cx="20" cy="17" rx="9.5" ry="3.2" stroke="#F0F3EF" strokeOpacity="0.7" strokeWidth="1.3" />
      <circle cx="20" cy="27" r="3.4" fill="#B5D9D0" />
      <circle cx="20" cy="27" r="6.5" fill="#B5D9D0" fillOpacity="0.12" />
    </svg>
  )
}

export function Logo({ className = '', showWordmark = true }: LogoProps) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <LogoMark />
      {showWordmark && (
        <span className="text-[0.95rem] font-semibold tracking-[0.42em] text-ink">ETHER</span>
      )}
    </span>
  )
}
