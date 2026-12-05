import { ArrowRight } from 'lucide-react'
import { Orbit } from './ui/Orbit'
import { Reveal } from './ui/Reveal'

export function FinalCTA() {
  return (
    <section aria-labelledby="final-title" className="section relative overflow-hidden !pb-[calc(var(--section-y)*1.1)]">
      {/* luminous orbital — the hero's halo, distilled */}
      <div className="pointer-events-none absolute inset-0 grid place-items-center" aria-hidden="true">
        <div
          className="anim-drift absolute h-[520px] w-[900px] max-w-none rounded-[50%] blur-3xl"
          style={{ background: 'radial-gradient(closest-side, rgba(181,217,208,0.16), rgba(181,217,208,0))' }}
        />
        <Orbit className="w-[1100px] max-w-none opacity-35 sm:w-[1200px] sm:opacity-60" rings={8} tilt={0.26} animated core />
      </div>

      <div className="container-ether relative text-center">
        <Reveal>
          <p className="eyebrow justify-center">Begin</p>
          <h2 id="final-title" className="h-section mx-auto mt-8 max-w-4xl !text-[var(--text-statement)] !leading-[1]">
            Give your mind <span className="serif-accent text-silver">a little more room.</span>
          </h2>
          <p className="lead mx-auto mt-8 max-w-md">Your next moment of clarity can start with something small.</p>
          <div className="mt-11 flex justify-center">
            <a href="#reset" className="btn btn-primary !min-h-[56px] !px-8">
              Begin Your Journey
              <ArrowRight size={16} strokeWidth={1.8} className="btn-arrow" aria-hidden="true" />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
