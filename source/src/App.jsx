import { useCallback, useState } from 'react'
import { AnimatePresence, MotionConfig } from 'framer-motion'
import Nav from './components/Nav'
import Hero from './components/Hero'
import Marquee from './components/Marquee'
import Story from './components/Story'
import Loves from './components/Loves'
import Messi from './components/Messi'
import Nepal from './components/Nepal'
import Contact from './components/Contact'
import { Cursor, Preloader, ScrollBar, useFirstVisit } from './components/Life'
import { ConfettiLayer, Journey, PrayerWheel } from './components/Extras'
import Moments from './components/Moments'
import Palette from './components/Palette'

export default function App() {
  const first = useFirstVisit()
  const [ready, setReady] = useState(!first)
  const done = useCallback(() => setReady(true), [])

  return (
    <MotionConfig reducedMotion="user">
      <AnimatePresence>{!ready && <Preloader key="pre" onDone={done} />}</AnimatePresence>
      <div className="grain" aria-hidden />
      <ScrollBar />
      <Cursor />
      <ConfettiLayer />
      <PrayerWheel />
      <Palette />
      <Nav />
      <main>
        {ready ? <Hero /> : <div style={{ height: '100svh' }} />}
        <Marquee />
        <Story />
        <Journey />
        <Loves />
        <Moments />
        <Messi />
        <Nepal />
        <Contact />
      </main>
    </MotionConfig>
  )
}
