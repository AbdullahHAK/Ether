/**
 * Membership plans — ILLUSTRATIVE CONCEPT PRICING.
 * These are not real commercial offers and no payment system exists.
 * Edit prices, features and CTAs here; the UI reads from this file only.
 */

export type PlanAction = 'explore' | 'plus' | 'contact'

export type MembershipPlan = {
  id: string
  name: string
  price: string
  cadence?: string
  summary: string
  features: string[]
  cta: string
  action: PlanAction
  featured?: boolean
}

export const currencyNote = 'Concept pricing shown for illustration only.'

export const membershipPlans: MembershipPlan[] = [
  {
    id: 'explore',
    name: 'Explore',
    price: 'Free',
    summary: 'A gentle introduction to the ETHER way of working and resting.',
    features: [
      'Selected guided resets',
      'Introductory focus experiences',
      'A small collection of soundscapes',
    ],
    cta: 'Start Exploring',
    action: 'explore',
  },
  {
    id: 'plus',
    name: 'ETHER Plus',
    price: '$8',
    cadence: '/month',
    summary: 'The complete library, for people making space a daily habit.',
    features: [
      'Full experience library',
      'Focus and sleep collections',
      'Complete guided reset library',
      'Daily ritual programs',
    ],
    cta: 'Explore Plus',
    action: 'plus',
    featured: true,
  },
  {
    id: 'teams',
    name: 'ETHER Teams',
    price: 'Custom',
    summary: 'Shared rituals for teams that want calmer, clearer work.',
    features: [
      'Team-oriented experiences',
      'Workplace wellbeing programs',
      'Flexible group access',
    ],
    cta: 'Contact Us',
    action: 'contact',
  },
]
