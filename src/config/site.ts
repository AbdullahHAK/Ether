/**
 * ETHER — site-wide configuration.
 *
 * Everything here is a PLACEHOLDER for a concept brand. Replace the social
 * URLs and contact email with real accounts before any public/commercial use.
 * No real handles or contact details have been invented.
 */

export const site = {
  name: 'ETHER',
  tagline: 'Find your inner frequency.',
  description:
    'ETHER is a mental wellness and performance concept helping people build healthier relationships with focus, rest, sleep and everyday clarity.',
  /** Placeholder — uses the reserved `.example` domain so it can never reach a real inbox. */
  contactEmail: 'hello@ether.example',
  /** Site credit shown in the footer. */
  creator: { name: 'Abdullah', href: 'https://github.com/AbdullahHAK' },
} as const

export type NavItem = { label: string; href: `#${string}` }

export const primaryNav: NavItem[] = [
  { label: 'The Philosophy', href: '#philosophy' },
  { label: 'Experiences', href: '#experiences' },
  { label: 'Membership', href: '#membership' },
  { label: 'Journal', href: '#journal' },
]

export const footerNav: NavItem[] = [
  { label: 'Philosophy', href: '#philosophy' },
  { label: 'Experiences', href: '#experiences' },
  { label: 'Membership', href: '#membership' },
  { label: 'Journal', href: '#journal' },
  { label: 'FAQ', href: '#faq' },
]
