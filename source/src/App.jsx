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
import { ConfettiLayer, PrayerWheel } from './components/Extras'
import { Beginnings, Journey, Lantern } from './components/Roots'
import { useSmoothScroll, useTabTitle } from './components/Round6'
import { AskAnup, BucketList, Guestbook, MoreOfMe, PlacesMap } from './components/More'
import Moments from './components/Moments'
import Palette from './components/Palette'
import { Manifesto } from './components/Theme'

export default function App() {
  const first = useFirstVisit()
  useSmoothScroll()
  useTabTitle()
  const [ready, setReady] = useState(!first)
  const done = useCallback(() => setReady(true), [])

  return (
    <MotionConfig reducedMotion="user">
      <AnimatePresence>{!ready && <Preloader key="pre" onDone={done} />}</AnimatePresence>
      <a className="skip" href="#story">Skip to content</a>
      <div className="grain" aria-hidden />
      <ScrollBar />
      <Cursor />
      <ConfettiLayer />
      <PrayerWheel />
      <Palette />
      <AskAnup />
      <Nav />
      <main>
        {ready ? <Hero /> : <div style={{ height: '100svh' }} />}
        <Marquee />
        <Manifesto />
        <Lantern />
        <Story />
        <Journey />
        <Beginnings />
        <Loves />
        <Moments />
        <Messi />
        <Nepal />
        <BucketList />
        <PlacesMap />
        <Guestbook />
        <MoreOfMe />
        <Contact />
      </main>
    </MotionConfig>
  )
}
