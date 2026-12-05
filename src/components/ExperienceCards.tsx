import { motion } from 'motion/react'
import { ArrowUpRight, Moon, Target, Wind, type LucideIcon } from 'lucide-react'
import { experiences, type ExperienceKind } from '../data/experiences'
import { SectionHeading } from './ui/SectionHeading'
import { staggerChild, staggerParent } from './ui/Reveal'
import { AbstractVisual } from './ui/Visuals'

const icons: Record<ExperienceKind, LucideIcon> = {
  focus: Target,
  restore: Wind,
  sleep: Moon,
}

/** Per-card atmosphere: same palette, different light direction. */
const atmosphere: Record<ExperienceKind, string> = {
  focus: 'radial-gradient(120% 80% at 50% 0%, rgba(181,217,208,0.16) 0%, rgba(16,35,31,0.2) 55%, rgba(6,20,17,0) 100%)',
  restore: 'radial-gradient(120% 80% at 0% 10%, rgba(168,199,187,0.14) 0%, rgba(16,35,31,0.2) 55%, rgba(6,20,17,0) 100%)',
  sleep: 'radial-gradient(120% 80% at 100% 0%, rgba(181,217,208,0.10) 0%, rgba(3,9,8,0.35) 60%, rgba(3,9,8,0.2) 100%)',
}

export function ExperienceCards() {
  return (
    <section id="experiences" aria-labelledby="experiences-title" className="section relative">
      <div className="ambient left-[-12%] top-[30%] h-[520px] w-[520px]" aria-hidden="true" />
      <div className="container-ether relative">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            id="experiences-title"
            eyebrow="02 — Experiences"
            title={
              <>
                Find your <span className="serif-accent">rhythm.</span>
              </>
            }
          />
          <p className="body-copy max-w-sm lg:pb-2">
            Three ways into the same quiet. Choose the one that meets you where you are today.
          </p>
        </div>

        <motion.ul
          className="mt-14 grid gap-5 sm:mt-20 md:grid-cols-3 lg:gap-6"
          variants={staggerParent}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '0px 0px -10% 0px' }}
        >
          {experiences.map((exp, i) => {
            const Icon = icons[exp.id]
            return (
              <motion.li key={exp.id} variants={staggerChild} className={i === 1 ? 'md:mt-12' : ''}>
                <article className="group surface flex h-full flex-col overflow-hidden transition-[border-color,transform,box-shadow] duration-700 ease-[var(--ease-out)] hover:-translate-y-1.5 hover:border-line-strong hover:shadow-[0_40px_80px_-40px_rgba(181,217,208,0.25)]">
                  <div
                    className="relative aspect-[4/3] overflow-hidden"
                    style={{
                      background: atmosphere[exp.id],
                      maskImage: 'linear-gradient(180deg, #000 55%, transparent 100%)',
                      WebkitMaskImage: 'linear-gradient(180deg, #000 55%, transparent 100%)',
                    }}
                  >
                    <AbstractVisual
                      kind={exp.id}
                      className="absolute inset-0 h-full w-full transition-transform duration-[1400ms] ease-[var(--ease-out)] group-hover:scale-[1.06]"
                    />
                    <span className="meta absolute right-5 top-5 font-serif !text-base !normal-case !tracking-normal italic">
                      0{i + 1}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col p-7 pt-6 sm:p-8">
                    <div className="flex items-center gap-3">
                      <span className="icon-badge">
                        <Icon size={18} strokeWidth={1.5} aria-hidden="true" />
                      </span>
                      <span className="text-[0.72rem] font-semibold uppercase tracking-[0.3em] text-accent">
                        {exp.label}
                      </span>
                    </div>
                    <h3 className="h-card mt-6">{exp.heading}</h3>
                    <p className="body-copy mt-4 text-[0.95rem]">{exp.description}</p>
                    <ul className="mt-6 flex flex-wrap gap-2" aria-label={`${exp.label} includes`}>
                      {exp.includes.map((inc) => (
                        <li
                          key={inc}
                          className="rounded-full border border-line px-3 py-1 text-[0.75rem] text-ink-2"
                        >
                          {inc}
                        </li>
                      ))}
                    </ul>
                    <div className="mt-auto pt-8">
                      <a href={`#product-${exp.productId}`} className="btn-text">
                        <span className="btn-text__label">Explore {exp.label}</span>
                        <ArrowUpRight size={16} strokeWidth={1.6} aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </article>
              </motion.li>
            )
          })}
        </motion.ul>
      </div>
    </section>
  )
}
