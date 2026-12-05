import { MotionConfig } from 'motion/react'
import { BreathingExperience } from './components/BreathingExperience'
import { ExperienceCards } from './components/ExperienceCards'
import { FAQ } from './components/FAQ'
import { FinalCTA } from './components/FinalCTA'
import { Footer } from './components/Footer'
import { Hero } from './components/Hero'
import { HowItWorks } from './components/HowItWorks'
import { Journal } from './components/Journal'
import { Membership } from './components/Membership'
import { Navbar } from './components/Navbar'
import { Philosophy } from './components/Philosophy'
import { Principles } from './components/Principles'
import { ProductCatalog } from './components/ProductCatalog'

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
        <ProductCatalog />
        <HowItWorks />
        <Membership />
        <Principles />
        <Journal />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
    </MotionConfig>
  )
}
