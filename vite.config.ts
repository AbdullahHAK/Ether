import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { copyFileSync } from 'node:fs'
import { resolve } from 'node:path'

/**
 * GitHub Pages base path.
 * - Project site (https://<user>.github.io/Ether/)  -> '/Ether/'
 * - User/org site or custom domain                  -> '/'
 * Override at build time with:  VITE_BASE=/ npm run build
 */
const base = process.env.VITE_BASE ?? '/Ether/'

/** GitHub Pages serves 404.html for unknown paths — mirror index.html so refreshes never break. */
function spaFallback(): Plugin {
  return {
    name: 'ether-spa-fallback',
    apply: 'build',
    closeBundle() {
      const out = resolve(import.meta.dirname, 'dist')
      copyFileSync(resolve(out, 'index.html'), resolve(out, '404.html'))
    },
  }
}

export default defineConfig({
  base,
  plugins: [react(), tailwindcss(), spaFallback()],
})
