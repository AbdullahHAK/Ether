import { motion } from 'motion/react'
import { ArrowRight, ArrowUpRight, Clock } from 'lucide-react'
import { useState, type MouseEvent } from 'react'
import { products, type Product, type ProductVisual } from '../data/products'
import { scrollToHashAfterClose } from '../lib/scroll'
import { Dialog } from './ui/Dialog'
import { SectionHeading } from './ui/SectionHeading'
import { staggerChild, staggerParent } from './ui/Reveal'
import { AbstractVisual } from './ui/Visuals'

/** Bento layout per product — a curated collection rather than a uniform grid. */
const layout: Record<ProductVisual, string> = {
  focus: 'md:col-span-2 lg:col-span-4 lg:min-h-[460px]',
  sleep: 'lg:col-span-2 lg:min-h-[460px]',
  restore: 'lg:col-span-2',
  daily: 'lg:col-span-2',
  teams: 'md:col-span-2 lg:col-span-2',
}

/** Light direction per product, all drawn from the same palette. */
const light: Record<ProductVisual, string> = {
  focus: 'radial-gradient(90% 120% at 78% 30%, rgba(181,217,208,0.16), rgba(6,20,17,0) 60%)',
  sleep: 'radial-gradient(100% 90% at 70% 10%, rgba(181,217,208,0.09), rgba(3,9,8,0.4) 75%)',
  restore: 'radial-gradient(110% 90% at 20% 20%, rgba(168,199,187,0.14), rgba(6,20,17,0) 65%)',
  daily: 'radial-gradient(110% 100% at 50% 100%, rgba(181,217,208,0.14), rgba(6,20,17,0) 65%)',
  teams: 'radial-gradient(100% 100% at 50% 40%, rgba(168,199,187,0.13), rgba(6,20,17,0) 65%)',
}

export function ProductCatalog() {
  const [active, setActive] = useState<Product | null>(null)

  return (
    <section id="catalog" aria-labelledby="catalog-title" className="section relative">
      <div className="ambient right-[-14%] top-[8%] h-[640px] w-[640px]" aria-hidden="true" />
      <div className="container-ether relative">
        <SectionHeading
          id="catalog-title"
          eyebrow="04 — The Collection"
          title={
            <>
              A little more space for <span className="serif-accent">what matters.</span>
            </>
          }
          lead="Five families of experiences, each designed around a different part of your day."
        />

        <motion.ul
          className="mt-14 grid gap-5 sm:mt-20 md:grid-cols-2 lg:grid-cols-6 lg:gap-6"
          variants={staggerParent}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '0px 0px -10% 0px' }}
        >
          {products.map((p, i) => {
            const large = p.visual === 'focus'
            return (
              <motion.li key={p.id} variants={staggerChild} className={layout[p.visual]}>
                <article
                  id={`product-${p.id}`}
                  className="product-card group surface relative flex h-full min-h-[380px] flex-col overflow-hidden transition-[border-color,box-shadow,transform] duration-700 ease-[var(--ease-out)] hover:-translate-y-1 hover:border-line-strong"
                  style={{ background: `${light[p.visual]}, linear-gradient(180deg, rgba(23,45,39,0.5), rgba(16,35,31,0.22))` }}
                >
                  <div
                    className={`pointer-events-none absolute ${
                      large ? 'inset-y-0 right-0 w-full lg:w-[62%]' : 'inset-x-0 top-0 h-[62%]'
                    }`}
                    style={{
                      maskImage: large
                        ? 'linear-gradient(90deg, transparent 0%, #000 35%)'
                        : 'linear-gradient(180deg, #000 45%, transparent 100%)',
                      WebkitMaskImage: large
                        ? 'linear-gradient(90deg, transparent 0%, #000 35%)'
                        : 'linear-gradient(180deg, #000 45%, transparent 100%)',
                    }}
                  >
                    <AbstractVisual
                      kind={p.visual}
                      className="h-full w-full opacity-90 transition-transform duration-[1600ms] ease-[var(--ease-out)] group-hover:scale-[1.05]"
                    />
                  </div>

                  <div className="relative flex items-center justify-between p-7 sm:p-8">
                    <span className="meta">{p.kicker}</span>
                    <span className="font-serif text-base italic text-muted">No. 0{i + 1}</span>
                  </div>

                  <div className={`relative mt-auto p-7 pt-0 sm:p-8 sm:pt-0 ${large ? 'lg:max-w-[46%]' : ''}`}>
                    <p className="text-[0.68rem] font-semibold uppercase tracking-[0.42em] text-accent" aria-hidden="true">
                      Ether
                    </p>
                    <h3
                      className={`mt-2 font-light tracking-[-0.03em] ${
                        large ? 'text-[clamp(2rem,1.4rem+2vw,3rem)] leading-[1.02]' : 'text-[1.65rem] leading-[1.1]'
                      }`}
                    >
                      <span className="sr-only">ETHER </span>
                      {p.name.replace('ETHER ', '')}
                    </h3>
                    <p className="body-copy mt-4 max-w-sm text-[0.95rem]">{p.description}</p>
                    <button
                      type="button"
                      className="btn-text mt-6"
                      onClick={() => setActive(p)}
                      aria-haspopup="dialog"
                    >
                      <span className="btn-text__label">Explore {p.name}</span>
                      <ArrowUpRight size={16} strokeWidth={1.6} aria-hidden="true" />
                    </button>
                  </div>
                </article>
              </motion.li>
            )
          })}
        </motion.ul>
      </div>

      <Dialog
        open={!!active}
        onClose={() => setActive(null)}
        title={active?.name ?? ''}
        eyebrow={active?.kicker}
        size="lg"
      >
        {active && <ProductDetail product={active} onClose={() => setActive(null)} />}
      </Dialog>
    </section>
  )
}

function ProductDetail({ product, onClose }: { product: Product; onClose: () => void }) {
  const go = (hash: string) => (e: MouseEvent) => {
    e.preventDefault()
    onClose()
    scrollToHashAfterClose(hash)
  }
  return (
    <div>
      <div className="relative -mx-6 h-44 overflow-hidden sm:-mx-10 sm:h-52" aria-hidden="true">
        <AbstractVisual
          kind={product.visual}
          className="h-full w-full"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-bg" />
      </div>
      <p className="lead mt-2">{product.detail}</p>

      <h3 className="meta mt-10">Sample sessions</h3>
      <ul className="mt-4 divide-y divide-line border-y border-line">
        {product.sessions.map((s) => (
          <li key={s.title} className="flex items-center justify-between gap-4 py-4">
            <span className="text-ink">{s.title}</span>
            <span className="inline-flex items-center gap-2 text-sm text-muted">
              <Clock size={14} strokeWidth={1.6} aria-hidden="true" />
              {s.length}
            </span>
          </li>
        ))}
      </ul>
      <p className="mt-4 text-[0.8rem] text-muted">
        ETHER is a design concept — sessions shown here illustrate the experience and are not yet available to stream.
      </p>

      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <a href="#reset" onClick={go('#reset')} className="btn btn-primary" data-autofocus>
          Try the one-minute Reset
          <ArrowRight size={16} strokeWidth={1.8} className="btn-arrow" aria-hidden="true" />
        </a>
        <a href="#membership" onClick={go('#membership')} className="btn btn-ghost">
          View membership
        </a>
      </div>
    </div>
  )
}
