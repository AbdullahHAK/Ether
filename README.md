# ETHER — Find your inner frequency.

**Live site → [abdullahhak.github.io/Ether](https://abdullahhak.github.io/Ether/)**

A one-page website for **ETHER**, a fictional mental wellness and performance brand. It's built as a portfolio piece and designed to be read as one continuous scroll: a cinematic hero photograph whose orbital halo shows up again across the page as light, rings and type.

> ETHER is a **design concept**. It is not a real product or a clinical service. Prices, products and social links are placeholders.

## Features

- **Cinematic hero.** The original *Luminous Vortex Halo Silhouette* artwork, preloaded. It dissolves into the page background through CSS masks and gradients, so there's no hard edge where the hero ends.
- **ETHER Reset.** A working 60-second breathing exercise (4 s in, 4 s out) with start, pause/resume and reset controls, a remaining-time ring, a breath counter and a completion state. It pauses itself when the tab is hidden, announces each phase through `aria-live`, and has a reduced-motion variant that changes light instead of scale.
- **Frontend-only interactions.** Product detail dialogs, journal articles that open in reading modals, a "Plus" dialog that stands in for a checkout, a mailto link for Teams, and legal notices. No backend, and nothing that pretends to be one.
- **Accessibility.** Semantic landmarks, a single `h1`, a skip link, visible focus states, focus-trapped dialogs that close on Escape, and an ARIA accordion. Everything respects `prefers-reduced-motion`.
- **Responsive.** Separate layouts for 375 / 768 / 1024 / 1440 px, plus a full-screen mobile menu.

## Stack

Vite · React · TypeScript · Tailwind CSS v4 · Motion for React · Lucide React · Simple Icons

## Getting started

```bash
npm install
npm run dev        # http://localhost:5173/Ether/
npm run build      # type-check + production build → dist/
npm run preview    # serve the production build
```

## Project structure

```
src/
  components/        One component per section (Navbar, Hero, Philosophy, …, Footer)
    ui/              Shared primitives: Logo, Orbit, Visuals, Dialog, Reveal, SectionHeading
  config/site.ts     Brand name, contact email (placeholder), navigation
  data/              Content: products, experiences, membership (pricing), journal, faq, legal, socialLinks
  hooks/             useBreathingSession, useActiveSection, useScrolled
  lib/scroll.ts      Anchor-scroll helpers
  styles/            tokens.css (design tokens) · globals.css · animations.css
public/
  images/            Hero + crops derived from it (WebP)
  icons/             Favicon (SVG + PNG fallback), Apple touch icon, PWA icons
  manifest.webmanifest
design/              Full-resolution app-icon source (not deployed)
```

### Editing content

| What | Where |
| --- | --- |
| Membership prices and features (illustrative) | `src/data/membership.ts` |
| Social profile URLs (currently each platform's home page) | `src/data/socialLinks.ts` |
| Contact email (currently `hello@ether.example`, a reserved domain) | `src/config/site.ts` |
| Colors, type scale, spacing, radii | `src/styles/tokens.css` |

## Deploying to GitHub Pages

The repo includes `.github/workflows/deploy.yml`, which builds and deploys on every push to `main`.

1. Push the repository to GitHub.
2. In the repository, open **Settings → Pages → Build and deployment** and set **Source** to **GitHub Actions**.
3. Push to `main`, or run the workflow manually from the **Actions** tab.
4. The site will be published at `https://<user>.github.io/<repo>/`.

**Base path.** `vite.config.ts` defaults to `base: '/Ether/'`. The workflow overrides it with `VITE_BASE=/<repository-name>/`, so renaming the repository just works. For a user/organization site (`<user>.github.io`) or a custom domain, set `VITE_BASE=/` in the workflow.

**Refreshes.** The site is a single page that uses hash anchors. The build also copies `index.html` to `404.html` as a fallback, so refreshing never shows a broken page.

Reference: [Vite: Deploying a static site](https://vite.dev/guide/static-deploy.html#github-pages)

## Assets, sources and licenses

| Asset | Source | Notes |
| --- | --- | --- |
| `ether-hero.webp` | Supplied original artwork, *Luminous Vortex Halo Silhouette* | Converted from PNG to WebP. Aspect ratio unchanged. |
| `ether-halo-detail.webp` | Crop of the same supplied artwork | Atmospheric backdrop in the Principles section. |
| `journal-attention.webp` | [Black desk lamp on brown wooden table](https://unsplash.com/photos/black-desk-lamp-on-brown-wooden-table-okUB5th8QtQ) by Beth Stevenson | [Unsplash License](https://unsplash.com/license). Recoloured into the ETHER palette. |
| `journal-evening.webp` | [Table lamp turned on near bed](https://unsplash.com/photos/table-lamp-turned-on-near-bed-DE9MM2voqKc) by Jp Valery | [Unsplash License](https://unsplash.com/license). Recoloured into the ETHER palette. |
| `journal-ritual.webp` | [Black ceramic teacup on table](https://unsplash.com/photos/black-ceramic-teacup-on-table-_S6eV1Uz5A8) by Ioann-Mark Kuznietsov | [Unsplash License](https://unsplash.com/license). Recoloured into the ETHER palette. |
| Orbital graphics, card visuals, logo mark, waveform | Original SVG, written in code | No third-party artwork. |
| General Sans (the only typeface) | [Fontshare](https://www.fontshare.com/fonts/general-sans) by Indian Type Foundry | ITF Free Font License: free for personal and commercial use. Served from the Fontshare CDN. |
| UI icons | [Lucide](https://lucide.dev/) | ISC License |
| Instagram, TikTok, YouTube, Spotify marks | [Simple Icons](https://simpleicons.org/) | CC0. The brand marks remain trademarks of their owners; follow each brand's guidelines. |

The three Journal photos come from Unsplash and are graded through a gradient map (shadows `#030908`, midtones forest and sage, highlights `#F0F3EF`) so they match the hero. Check the rights to the supplied hero artwork, and to any images you add later, before any commercial use.

## Credits

Designed and built by **Abdullah** ([@AbdullahHAK](https://github.com/AbdullahHAK)).

## Disclaimer

ETHER content is for general wellbeing only. It is not medical, psychological or therapeutic advice, and it is not a substitute for professional care.

## License

Code is released under the MIT License (see `LICENSE`). The supplied hero artwork is not covered by that license.
