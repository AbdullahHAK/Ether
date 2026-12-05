import { MotionConfig } from 'motion/react'
import { Hero } from './components/Hero'
import { Navbar } from './components/Navbar'

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <Navbar />
      <main id="main" className="relative">
        <Hero />
      </main>
    </MotionConfig>
  )
}
