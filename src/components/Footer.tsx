import { ArrowUp, Mail } from 'lucide-react'
import { useState } from 'react'
import { footerNav, site } from '../config/site'
import { legalDocs, type LegalDoc } from '../data/legal'
import { socialLinks } from '../data/socialLinks'
import { Dialog } from './ui/Dialog'
import { Logo } from './ui/Logo'

export function Footer() {
  const [doc, setDoc] = useState<LegalDoc | null>(null)
  const year = new Date().getFullYear()

  return (
    <footer
      className="relative overflow-hidden"
      style={{ background: 'linear-gradient(180deg, rgba(3,9,8,0) 0%, rgba(3,9,8,0.7) 30%, #030908 100%)' }}
      aria-labelledby="footer-title"
    >
      <h2 id="footer-title" className="sr-only">
        Site footer
      </h2>
      <div
        className="pointer-events-none absolute left-1/2 top-0 h-px w-[70%] -translate-x-1/2 bg-gradient-to-r from-transparent via-luminous/40 to-transparent"
        aria-hidden="true"
      />

      <div className="container-ether relative pt-20 sm:pt-24">
        <div className="grid gap-14 md:grid-cols-12 md:gap-8">
          {/* Brand */}
          <div className="md:col-span-5">
            <a href="#top" className="inline-block rounded-full" aria-label="ETHER — back to top">
              <Logo />
            </a>
            <p className="body-copy mt-6 max-w-sm text-[0.95rem]">{site.description}</p>
            <a
              href={`mailto:${site.contactEmail}`}
              className="mt-8 inline-flex items-center gap-2.5 text-[0.95rem] text-ink transition-colors hover:text-luminous"
            >
              <Mail size={16} strokeWidth={1.6} aria-hidden="true" />
              {site.contactEmail}
            </a>
          </div>

          {/* Navigation */}
          <nav aria-label="Footer" className="md:col-span-3 md:col-start-7">
            <p className="meta">Explore</p>
            <ul className="mt-6 space-y-3">
              {footerNav.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className="text-ink-2 transition-colors hover:text-ink">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Social */}
          <div className="md:col-span-3">
            <p className="meta">Follow</p>
            <ul className="mt-6 flex gap-3">
              {socialLinks.map((s) => (
                <li key={s.name}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`ETHER on ${s.name} (opens in a new tab)`}
                    className="grid h-11 w-11 place-items-center rounded-full border border-line-strong text-ink-2 transition-all duration-500 hover:-translate-y-0.5 hover:border-luminous/50 hover:text-ink hover:shadow-[0_0_24px_rgba(181,217,208,0.2)]"
                  >
                    <svg viewBox="0 0 24 24" className="h-[17px] w-[17px]" fill="currentColor" aria-hidden="true">
                      <path d={s.path} />
                    </svg>
                  </a>
                </li>
              ))}
            </ul>
            <p className="mt-6 max-w-[16rem] text-[0.8rem] text-muted">
              Quiet updates, new soundscapes and the occasional journal entry.
            </p>
          </div>
        </div>

        {/* Oversized wordmark — dissolving into the dark like the hero's light */}
        <p
          className="pointer-events-none mt-20 select-none text-center text-[clamp(5rem,22vw,20rem)] font-light leading-[0.8] tracking-[0.12em] sm:mt-24"
          style={{
            background: 'linear-gradient(180deg, rgba(240,243,239,0.14) 0%, rgba(240,243,239,0) 85%)',
            WebkitBackgroundClip: 'text',
            backgroundClip: 'text',
            color: 'transparent',
          }}
          aria-hidden="true"
        >
          ETHER
        </p>

        <div className="relative flex flex-col gap-5 border-t border-line py-8 text-[0.8rem] text-muted sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-col gap-1.5">
            <p>© {year} ETHER. A design concept — not a clinical service.</p>
            <p>
              Designed &amp; built by{' '}
              <a
                href={site.creator.href}
                target="_blank"
                rel="noopener noreferrer author"
                className="font-medium text-ink-2 underline decoration-line-strong underline-offset-4 transition-colors hover:text-ink hover:decoration-luminous"
              >
                {site.creator.name}
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
            {legalDocs.map((d) => (
              <button
                key={d.id}
                type="button"
                onClick={() => setDoc(d)}
                className="transition-colors hover:text-ink"
                aria-haspopup="dialog"
              >
                {d.title}
              </button>
            ))}
            <a href="#top" className="inline-flex items-center gap-1.5 transition-colors hover:text-ink">
              Back to top <ArrowUp size={13} strokeWidth={1.8} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>

      <Dialog open={!!doc} onClose={() => setDoc(null)} title={doc?.title ?? ''} eyebrow="ETHER">
        <div className="space-y-4">
          {doc?.body.map((p) => (
            <p key={p} className="body-copy">
              {p}
            </p>
          ))}
        </div>
      </Dialog>
    </footer>
  )
}
