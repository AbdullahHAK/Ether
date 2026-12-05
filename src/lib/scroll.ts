/** Smoothly scrolls to an in-page anchor (respecting reduced motion) and updates the URL hash. */
export function scrollToHash(hash: string) {
  const id = hash.replace(/^#/, '')
  const el = document.getElementById(id)
  if (!el) return
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' })
  history.replaceState(null, '', `#${id}`)
}

/** Run after a dialog closes, so scroll-lock has been released first. */
export function scrollToHashAfterClose(hash: string) {
  window.setTimeout(() => scrollToHash(hash), 80)
}
