import { MotionConfig } from 'framer-motion'
import Hero from './components/Hero'
import Principle from './components/Principle'
import Levels from './components/Levels'
import Matrix from './components/Matrix'
import Climb from './components/Climb'
import QuickWins from './components/QuickWins'
import Pitfalls from './components/Pitfalls'
import QuietClose from './components/QuietClose'

export default function App() {
  // reducedMotion="user" — уважает системную настройку, гасит transform-анимации.
  return (
    <MotionConfig reducedMotion="user">
      <a
        href="#levels"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-blue-deep focus:px-4 focus:py-2 focus:text-sm focus:text-white"
      >
        К уровням
      </a>

      <main>
        <Hero />
        <Principle />
        <Levels />
        <Matrix />
        <Climb />
        <QuickWins />
        <Pitfalls />
        <QuietClose />
      </main>
    </MotionConfig>
  )
}
