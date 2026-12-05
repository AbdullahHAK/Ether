import { motion } from 'motion/react'
import { ArrowRight, Check } from 'lucide-react'
import { useState, type MouseEvent } from 'react'
import { site } from '../config/site'
import { currencyNote, membershipPlans, type MembershipPlan } from '../data/membership'
import { scrollToHashAfterClose } from '../lib/scroll'
import { Dialog } from './ui/Dialog'
import { Orbit } from './ui/Orbit'
import { SectionHeading } from './ui/SectionHeading'
import { staggerChild, staggerParent } from './ui/Reveal'

export function Membership() {
  const [plusOpen, setPlusOpen] = useState(false)
  const plus = membershipPlans.find((p) => p.action === 'plus')

  return (
    <section id="membership" aria-labelledby="membership-title" className="section relative">
      <div
        className="pointer-events-none absolute left-1/2 top-[38%] h-[720px] w-[1100px] max-w-none -translate-x-1/2 rounded-[50%] opacity-70 blur-3xl"
        style={{ background: 'radial-gradient(closest-side, rgba(168,199,187,0.12), transparent)' }}
        aria-hidden="true"
      />
      <div className="container-ether relative">
        <SectionHeading
          id="membership-title"
          eyebrow="06 — Membership"
          align="center"
          title={
            <>
              Make room for <span className="serif-accent">yourself.</span>
            </>
          }
          lead="Begin with a few quiet minutes. Stay for as long as it helps."
        />

        <motion.ul
          className="mx-auto mt-14 grid max-w-6xl items-stretch gap-5 sm:mt-20 lg:grid-cols-3 lg:gap-6"
          variants={staggerParent}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '0px 0px -10% 0px' }}
        >
          {membershipPlans.map((plan) => (
            <motion.li key={plan.id} variants={staggerChild} className={plan.featured ? 'lg:-my-6' : ''}>
              <PlanCard plan={plan} onPlus={() => setPlusOpen(true)} />
            </motion.li>
          ))}
        </motion.ul>

        <p className="mt-12 text-center text-[0.8rem] text-muted">
          {currencyNote} There is no live subscription or payment on this site.
        </p>
      </div>

      <Dialog
        open={plusOpen}
        onClose={() => setPlusOpen(false)}
        title="ETHER Plus is coming into focus."
        eyebrow="ETHER Plus"
      >
        <p className="lead">
          ETHER is currently a design concept, so there is no subscription to start yet. Here is what Plus is
          designed to include:
        </p>
        <ul className="mt-6 space-y-3">
          {plus?.features.map((f) => (
            <li key={f} className="flex items-start gap-3 text-ink-2">
              <Check size={17} strokeWidth={1.6} className="mt-1 flex-none text-luminous" aria-hidden="true" />
              {f}
            </li>
          ))}
        </ul>
        <p className="mt-6 text-[0.85rem] text-muted">
          In the meantime, the one-minute ETHER Reset on this page is free to use, right now.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <a
            href="#reset"
            data-autofocus
            className="btn btn-primary"
            onClick={(e: MouseEvent) => {
              e.preventDefault()
              setPlusOpen(false)
              scrollToHashAfterClose('#reset')
            }}
          >
            Try the free Reset
            <ArrowRight size={16} strokeWidth={1.8} className="btn-arrow" aria-hidden="true" />
          </a>
          <button type="button" className="btn btn-ghost" onClick={() => setPlusOpen(false)}>
            Close
          </button>
        </div>
      </Dialog>
    </section>
  )
}

function PlanCard({ plan, onPlus }: { plan: MembershipPlan; onPlus: () => void }) {
  const featured = !!plan.featured

  const cta = (() => {
    const cls = `btn w-full ${featured ? 'btn-primary' : 'btn-ghost'}`
    const arrow = <ArrowRight size={16} strokeWidth={1.8} className="btn-arrow" aria-hidden="true" />
    switch (plan.action) {
      case 'explore':
        return (
          <a href="#reset" className={cls}>
            {plan.cta}
            {arrow}
          </a>
        )
      case 'plus':
        return (
          <button type="button" className={cls} onClick={onPlus} aria-haspopup="dialog">
            {plan.cta}
            {arrow}
          </button>
        )
      case 'contact':
        return (
          <a href={`mailto:${site.contactEmail}?subject=${encodeURIComponent('ETHER for Teams')}`} className={cls}>
            {plan.cta}
            {arrow}
          </a>
        )
    }
  })()

  const card = (
    <article
      className={`relative flex h-full flex-col overflow-hidden rounded-[calc(var(--radius-lg)-1px)] p-8 sm:p-10 ${
        featured ? '' : 'surface'
      }`}
      style={
        featured
          ? { background: 'linear-gradient(180deg, #172d27 0%, #10231f 55%, #0b1b17 100%)' }
          : undefined
      }
      aria-label={`${plan.name} membership`}
    >
      {featured && (
        <Orbit
          className="pointer-events-none absolute left-1/2 top-[-34%] w-[190%] max-w-none -translate-x-1/2 opacity-50"
          rings={5}
          tilt={0.34}
          animated
          core
        />
      )}
      <div className="relative flex items-center justify-between gap-4">
        <h3 className="text-[0.8rem] font-semibold uppercase tracking-[0.3em] text-ink">{plan.name}</h3>
        {featured && (
          <span className="rounded-full border border-luminous/40 bg-luminous/10 px-3 py-1 text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-luminous">
            Full library
          </span>
        )}
      </div>

      <p className="relative mt-10 flex items-baseline gap-1.5">
        <span
          className={`font-extralight tracking-[-0.05em] ${
            plan.price === 'Custom' ? 'font-serif text-[3.4rem] italic !tracking-[-0.02em]' : 'text-[4rem]'
          } leading-none ${featured ? 'text-silver' : 'text-ink'}`}
        >
          {plan.price}
        </span>
        {plan.cadence && <span className="text-ink-2">{plan.cadence}</span>}
      </p>
      <p className="body-copy relative mt-5 text-[0.95rem]">{plan.summary}</p>

      <div className="hairline relative my-8" />

      <ul className="relative space-y-4">
        {plan.features.map((f) => (
          <li key={f} className="flex items-start gap-3 text-[0.95rem] text-ink-2">
            <span className="mt-[3px] grid h-5 w-5 flex-none place-items-center rounded-full border border-line-strong text-luminous">
              <Check size={12} strokeWidth={2} aria-hidden="true" />
            </span>
            {f}
          </li>
        ))}
      </ul>

      <div className="relative mt-auto pt-10">{cta}</div>
    </article>
  )

  if (!featured) return card

  // Featured: luminous gradient hairline border + soft glow.
  return (
    <div className="relative h-full rounded-[var(--radius-lg)] p-px shadow-[0_40px_100px_-40px_rgba(181,217,208,0.35)]"
      style={{ background: 'linear-gradient(160deg, rgba(240,243,239,0.7), rgba(181,217,208,0.18) 35%, rgba(220,240,230,0.08) 70%, rgba(181,217,208,0.35))' }}
    >
      {card}
    </div>
  )
}
