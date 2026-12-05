import { siInstagram, siSpotify, siTiktok, siYoutube } from 'simple-icons'

/**
 * Social links — PLACEHOLDERS.
 * These point at each platform's home page. Replace `href` with the brand's
 * real profile URLs once accounts exist. Icons come from Simple Icons (CC0).
 */
export type SocialLink = {
  name: string
  href: string
  /** SVG path data (24×24 viewBox) */
  path: string
}

export const socialLinks: SocialLink[] = [
  { name: 'Instagram', href: 'https://www.instagram.com/', path: siInstagram.path },
  { name: 'TikTok', href: 'https://www.tiktok.com/', path: siTiktok.path },
  { name: 'YouTube', href: 'https://www.youtube.com/', path: siYoutube.path },
  { name: 'Spotify', href: 'https://open.spotify.com/', path: siSpotify.path },
]
