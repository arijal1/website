import { Suspense, lazy, useCallback, useEffect, useState } from 'react'
import { AnimatePresence, MotionConfig } from 'framer-motion'
import Nav from './components/Nav'
import Hero from './components/Hero'
import Marquee from './components/Marquee'
import { Cursor, Preloader, ScrollBar, useFirstVisit } from './components/Life'
import { ConfettiLayer, PrayerWheel } from './components/Extras'
import { useSmoothScroll, useTabTitle } from './components/Round6'

// Below-the-fold sections load as separate chunks and mount one at a time after the hero,
// so the first screen appears fast on phones.
const pick = (loader, name) => lazy(() => loader().then((m) => ({ default: name ? m[name] : m.default })))
const SECTIONS = [
  { C: pick(() => import('./components/Theme'), 'Manifesto'), h: 700 },
  { C: pick(() => import('./components/Roots'), 'Lantern'), h: 620 },
  { C: pick(() => import('./components/Story')), id: 'story', h: 1600 },
  { C: pick(() => import('./components/Roots'), 'Journey'), h: 640 },
  { C: pick(() => import('./components/Roots'), 'Beginnings'), h: 900 },
  { C: pick(() => import('./components/Loves')), id: 'loves', h: 1500 },
  { C: pick(() => import('./components/Moments')), id: 'moments', h: 900 },
  { C: pick(() => import('./components/Messi')), id: 'leo', h: 1100 },
  { C: pick(() => import('./components/Nepal')), id: 'nepal', h: 2400 },
  { C: pick(() => import('./components/More'), 'PlacesMap'), id: 'places', h: 1000 },
  { C: pick(() => import('./components/Contact')), id: 'contact', h: 1100 },
]
const Palette = pick(() => import('./components/Palette'))
const AskAnup = pick(() => import('./components/More'), 'AskAnup')

const idle = (fn) => (window.requestIdleCallback ? window.requestIdleCallback(fn, { timeout: 400 }) : setTimeout(fn, 60))

function useStagger(total, start) {
  const [n, setN] = useState(0)
  useEffect(() => {
    if (!start || n >= total) return
    const id = idle(() => setN((v) => v + 1))
    return () => (window.cancelIdleCallback ? window.cancelIdleCallback(id) : clearTimeout(id))
  }, [n, total, start])
  // if someone jumps to a section (nav, ⌘K, skip link) mount everything straight away
  useEffect(() => {
    const all = () => setN(total)
    window.addEventListener('hashchange', all)
    const click = (e) => {
      const a = e.target.closest?.('a[href^="#"], .k-chip')
      if (!a) return
      all()
      const sel = a.getAttribute?.('href')
      if (sel && sel.length > 1) {
        // sections above the target may grow as they mount; aim again once they have
        setTimeout(() => {
          const t = document.querySelector(sel)
          if (t) (window.__lenis ? window.__lenis.scrollTo(t, { offset: -10 }) : t.scrollIntoView({ behavior: 'smooth' }))
        }, 700)
      }
    }
    document.addEventListener('click', click, { capture: true })
    window.addEventListener('ar-palette', all)
    return () => { window.removeEventListener('hashchange', all); document.removeEventListener('click', click, { capture: true }); window.removeEventListener('ar-palette', all) }
  }, [total])
  return n
}

export default function App() {
  const first = useFirstVisit()
  useSmoothScroll()
  useTabTitle()
  useEffect(() => { document.getElementById('boot')?.remove() }, [])
  const [ready, setReady] = useState(!first)
  const done = useCallback(() => setReady(true), [])
  const mounted = useStagger(SECTIONS.length, true)

  return (
    <MotionConfig reducedMotion="user">
      <AnimatePresence>{!ready && <Preloader key="pre" onDone={done} />}</AnimatePresence>
      <a className="skip" href="#story">Skip to content</a>
      <div className="grain" aria-hidden />
      <ScrollBar />
      <Cursor />
      <ConfettiLayer />
      <PrayerWheel />
      <Suspense fallback={null}><Palette /></Suspense>
      {mounted >= SECTIONS.length && <Suspense fallback={null}><AskAnup /></Suspense>}
      <Nav />
      <main>
        {ready ? <Hero /> : <div style={{ height: '100svh' }} />}
        <Marquee />
        {SECTIONS.map(({ C, id, h }, i) => {
          const hold = <div id={id} style={{ minHeight: h }} />
          return i < mounted ? (
            <Suspense key={i} fallback={hold}><C /></Suspense>
          ) : (
            <div key={i} id={id} style={{ minHeight: h }} />
          )
        })}
      </main>
    </MotionConfig>
  )
}
