export type ProductVisual = 'focus' | 'sleep' | 'restore' | 'daily' | 'teams'

export type Product = {
  id: string
  name: string
  /** Short descriptor shown above the name. */
  kicker: string
  description: string
  visual: ProductVisual
  /** Sample sessions shown in the detail panel (concept content). */
  sessions: { title: string; length: string }[]
  detail: string
}

export const products: Product[] = [
  {
    id: 'focus-studio',
    name: 'ETHER Focus Studio',
    kicker: 'Deep work',
    description: 'Deep-work experiences, concentration sessions and focus soundscapes.',
    visual: 'focus',
    detail:
      'A quiet room for your attention. Focus Studio pairs structured work intervals with soundscapes designed to fade into the background, so the work stays in front.',
    sessions: [
      { title: 'Single-task sprint', length: '25 min' },
      { title: 'Deep-work arc', length: '90 min' },
      { title: 'Low-tide soundscape', length: 'Continuous' },
    ],
  },
  {
    id: 'sleep',
    name: 'ETHER Sleep',
    kicker: 'Evenings',
    description: 'Sleep soundscapes, evening wind-down routines and sleep-focused audio experiences.',
    visual: 'sleep',
    detail:
      'A slower close to the day. ETHER Sleep gathers wind-down routines and soft audio for the hour before bed — designed to help evenings feel less rushed.',
    sessions: [
      { title: 'The last hour', length: '12 min' },
      { title: 'Rain over still water', length: '60 min' },
      { title: 'Body scan for bedtime', length: '18 min' },
    ],
  },
  {
    id: 'restore',
    name: 'ETHER Restore',
    kicker: 'Resets',
    description: 'Guided meditation, breathing exercises and short mental resets.',
    visual: 'restore',
    detail:
      'Small pauses that fit inside a busy day. Restore offers guided breathing and meditation in lengths that respect your calendar — from one minute to twenty.',
    sessions: [
      { title: 'One-minute reset', length: '1 min' },
      { title: 'Box breathing', length: '5 min' },
      { title: 'Open-awareness sit', length: '15 min' },
    ],
  },
  {
    id: 'daily',
    name: 'ETHER Daily',
    kicker: 'Rituals',
    description: 'Daily rituals, reflective practices and habit-building programs.',
    visual: 'daily',
    detail:
      'Consistency over intensity. Daily offers short morning and evening rituals, reflective prompts and gentle multi-week programs for building steady habits.',
    sessions: [
      { title: 'Morning intention', length: '4 min' },
      { title: 'Evening reflection', length: '6 min' },
      { title: 'Twenty-one quiet days', length: 'Program' },
    ],
  },
  {
    id: 'teams',
    name: 'ETHER for Teams',
    kicker: 'Workplace',
    description: 'Workplace wellbeing programs and guided team experiences.',
    visual: 'teams',
    detail:
      'Shared space for shared work. ETHER for Teams brings guided focus blocks and collective resets into the working week, with flexible access for groups of any size.',
    sessions: [
      { title: 'Team focus block', length: '50 min' },
      { title: 'Meeting-free reset', length: '5 min' },
      { title: 'Quarterly quiet week', length: 'Program' },
    ],
  },
]
