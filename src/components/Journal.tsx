import { motion } from 'motion/react'
import { ArrowUpRight, Clock } from 'lucide-react'
import { useState } from 'react'
import { articles, type Article, type JournalVisual } from '../data/journal'
import { Dialog } from './ui/Dialog'
import { SectionHeading } from './ui/SectionHeading'
import { staggerChild, staggerParent } from './ui/Reveal'

const base = import.meta.env.BASE_URL

/**
 * Journal photography (Unsplash License — see README for credits), graded into
 * the ETHER palette: forest-green shadows, sage midtones, silver highlights.
 */
const imagery: Record<JournalVisual, { src: string; alt: string; position: string }> = {
  attention: {
    src: 'images/journal-attention.webp',
    alt: 'A single desk lamp lights a quiet, dark desk holding a closed laptop and a pair of glasses.',
    position: '28% 50%',
  },
  evening: {
    src: 'images/journal-evening.webp',
    alt: 'A small bedside lamp glows softly over a dark bedroom and gently rumpled sheets.',
    position: '42% 50%',
  },
  ritual: {
    src: 'images/journal-ritual.webp',
    alt: 'Steam rises from a dark ceramic cup set against soft window light.',
    position: '20% 50%',
  },
}

export function Journal() {
  const [active, setActive] = useState<Article | null>(null)

  return (
    <section id="journal" aria-labelledby="journal-title" className="section relative">
      <div className="ambient left-[-10%] top-[20%] h-[560px] w-[560px]" aria-hidden="true" />
      <div className="container-ether relative">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            id="journal-title"
            eyebrow="08 — The Journal"
            title={
              <>
                Thoughts worth <span className="accent-tone">making space for.</span>
              </>
            }
          />
          <p className="body-copy max-w-sm lg:pb-2">
            Short, unhurried reading on attention, rest and the small rituals in between.
          </p>
        </div>

        <motion.ul
          className="mt-14 grid gap-10 sm:mt-20 md:grid-cols-3 md:gap-6"
          variants={staggerParent}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '0px 0px -10% 0px' }}
        >
          {articles.map((a) => {
            const img = imagery[a.visual]
            return (
              <motion.li key={a.id} variants={staggerChild}>
                <article className="group flex h-full flex-col">
                  <button
                    type="button"
                    onClick={() => setActive(a)}
                    className="relative block aspect-[4/5] w-full overflow-hidden rounded-[var(--radius-lg)] border border-line text-left sm:aspect-[4/4.6]"
                    aria-label={`Read “${a.title}”`}
                    aria-haspopup="dialog"
                    tabIndex={-1}
                  >
                    <img
                      src={`${base}${img.src}`}
                      alt={img.alt}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover transition-transform duration-[1600ms] ease-[var(--ease-out)] group-hover:scale-[1.06]"
                      style={{ objectPosition: img.position }}
                    />
                    <span
                      className="absolute inset-0"
                      style={{
                        background:
                          'linear-gradient(180deg, rgba(6,20,17,0.05) 0%, rgba(6,20,17,0.15) 45%, rgba(6,20,17,0.85) 100%)',
                      }}
                      aria-hidden="true"
                    />
                    <span className="absolute left-5 top-5 rounded-full border border-line-strong bg-bg/60 px-3 py-1 text-[0.68rem] font-semibold uppercase tracking-[0.22em] text-ink backdrop-blur-md">
                      {a.category}
                    </span>
                  </button>

                  <div className="flex flex-1 flex-col pt-6">
                    <p className="inline-flex items-center gap-2 text-[0.8rem] text-muted">
                      <Clock size={13} strokeWidth={1.6} aria-hidden="true" />
                      {a.readingTime}
                    </p>
                    <h3 className="h-card mt-3 transition-colors duration-500 group-hover:text-luminous">{a.title}</h3>
                    <p className="body-copy mt-3 text-[0.95rem]">{a.excerpt}</p>
                    <div className="mt-auto pt-6">
                      <button type="button" className="btn-text" onClick={() => setActive(a)} aria-haspopup="dialog">
                        <span className="btn-text__label">Read article</span>
                        <ArrowUpRight size={16} strokeWidth={1.6} aria-hidden="true" />
                        <span className="sr-only">: {a.title}</span>
                      </button>
                    </div>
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
        title={active?.title ?? ''}
        eyebrow={active ? `${active.category} · ${active.readingTime}` : undefined}
        size="lg"
      >
        {active && <ArticleBody article={active} />}
      </Dialog>
    </section>
  )
}

function ArticleBody({ article }: { article: Article }) {
  const img = imagery[article.visual]
  return (
    <div>
      <div className="relative -mx-6 h-48 overflow-hidden sm:-mx-10 sm:h-64">
        <img
          src={`${base}${img.src}`}
          alt={img.alt}
          className="h-full w-full object-cover"
          style={{ objectPosition: img.position }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-bg" aria-hidden="true" />
      </div>
      <div className="mx-auto max-w-[38rem]">
        <p className="mt-4 text-[1.3rem] font-medium leading-snug tracking-[-0.018em] text-ink">{article.excerpt}</p>
        <div className="mt-6 space-y-5">
          {article.body.map((para, i) =>
            para.startsWith('## ') ? (
              <h3 key={i} className="pt-4 text-[1.15rem] font-medium tracking-[-0.01em] text-ink">
                {para.slice(3)}
              </h3>
            ) : (
              <p key={i} className="body-copy leading-[1.8]">
                {para}
              </p>
            ),
          )}
        </div>
        <div className="hairline mt-10" />
        <p className="mt-5 text-[0.8rem] text-muted">
          From the ETHER Journal. Reflective writing for everyday wellbeing — not medical advice.
        </p>
      </div>
    </div>
  )
}
