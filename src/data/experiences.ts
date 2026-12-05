export type ExperienceKind = 'focus' | 'restore' | 'sleep'

export type Experience = {
  id: ExperienceKind
  label: string
  heading: string
  description: string
  includes: string[]
  /** Which catalog product this experience leads to. */
  productId: string
}

export const experiences: Experience[] = [
  {
    id: 'focus',
    label: 'Focus',
    heading: 'For moments that deserve your full attention.',
    description: 'Deep-work sessions, focus timers and concentration soundscapes.',
    includes: ['Deep-work sessions', 'Focus timers', 'Soundscapes'],
    productId: 'focus-studio',
  },
  {
    id: 'restore',
    label: 'Restore',
    heading: 'For the moments when you need to pause.',
    description: 'Guided breathing, meditation and short mental resets.',
    includes: ['Guided breathing', 'Meditation', 'Mental resets'],
    productId: 'restore',
  },
  {
    id: 'sleep',
    label: 'Sleep',
    heading: 'For evenings that deserve a slower pace.',
    description: 'Sleep soundscapes, evening rituals and wind-down guides.',
    includes: ['Sleep soundscapes', 'Evening rituals', 'Wind-down guides'],
    productId: 'sleep',
  },
]
