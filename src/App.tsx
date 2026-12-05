import { MotionConfig } from 'motion/react'
import { BreathingExperience } from './components/BreathingExperience'
import { ExperienceCards } from './components/ExperienceCards'
import { Hero } from './components/Hero'
import { Navbar } from './components/Navbar'
import { Philosophy } from './components/Philosophy'

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <Navbar />
      <main id="main" className="relative overflow-x-clip">
        <Hero />
        <Philosophy />
        <ExperienceCards />
        <BreathingExperience />
      </main>
    </MotionConfig>
  )
}
