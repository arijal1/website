import { MotionConfig } from 'framer-motion'
import Nav from './components/Nav'
import Hero from './components/Hero'
import Marquee from './components/Marquee'
import Story from './components/Story'
import Loves from './components/Loves'
import Messi from './components/Messi'
import Nepal from './components/Nepal'
import Contact from './components/Contact'

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="grain" aria-hidden />
      <Nav />
      <main>
        <Hero />
        <Marquee />
        <Story />
        <Loves />
        <Messi />
        <Nepal />
        <Contact />
      </main>
    </MotionConfig>
  )
}
