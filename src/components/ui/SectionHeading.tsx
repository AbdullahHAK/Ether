import type { ReactNode } from 'react'
import { Reveal } from './Reveal'

type Props = {
  eyebrow: string
  title: ReactNode
  lead?: ReactNode
  align?: 'left' | 'center'
  id?: string
  className?: string
}

export function SectionHeading({ eyebrow, title, lead, align = 'left', id, className = '' }: Props) {
  const center = align === 'center'
  return (
    <Reveal className={`${center ? 'mx-auto text-center' : ''} max-w-3xl ${className}`}>
      <p className="eyebrow">{eyebrow}</p>
      <h2 id={id} className="h-section mt-6">
        {title}
      </h2>
      {lead && <p className={`lead mt-6 ${center ? 'mx-auto' : ''} max-w-xl`}>{lead}</p>}
    </Reveal>
  )
}
