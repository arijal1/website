import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import Lenis from 'lenis'

const ease = [0.65, 0, 0.15, 1]

/* ---------- smooth scrolling (skipped for reduced motion) ---------- */
export function useSmoothScroll() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const lenis = new Lenis({ duration: 1.1, smoothWheel: true })
    window.__lenis = lenis
    let id
    const raf = (t) => { lenis.raf(t); id = requestAnimationFrame(raf) }
    id = requestAnimationFrame(raf)
    // in-page links glide with lenis
    const click = (e) => {
      const a = e.target.closest('a[href^="#"]')
      if (!a) return
      const target = document.querySelector(a.getAttribute('href'))
      if (!target) return
      e.preventDefault()
      lenis.scrollTo(target, { offset: -10 })
    }
    document.addEventListener('click', click)
    return () => { cancelAnimationFrame(id); document.removeEventListener('click', click); lenis.destroy(); window.__lenis = null }
  }, [])
}

/* ---------- live weather (open-meteo, no key) ---------- */
const WMO = (c) => {
  if (c === 0) return 'clear'
  if (c <= 2) return 'partly cloudy'
  if (c === 3) return 'cloudy'
  if (c <= 48) return 'foggy'
  if (c <= 67) return 'rain'
  if (c <= 77) return 'snow'
  if (c <= 82) return 'showers'
  return 'storms'
}

export function useWeather() {
  const [w, setW] = useState(null)
  useEffect(() => {
    let dead = false
    const url = 'https://api.open-meteo.com/v1/forecast?latitude=-33.87,28.22&longitude=151.21,83.68&current=temperature_2m,weather_code'
    fetch(url)
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then((d) => {
        if (dead) return
        const [syd, pbt] = Array.isArray(d) ? d : [d]
        if (!syd?.current || !pbt?.current) return
        setW({
          syd: `${Math.round(syd.current.temperature_2m)}°, ${WMO(syd.current.weather_code)}`,
          pbt: `${Math.round(pbt.current.temperature_2m)}°, ${WMO(pbt.current.weather_code)}`,
        })
      })
      .catch(() => {})
    return () => { dead = true }
  }, [])
  return w
}

/* ---------- singing bowl ---------- */
let ctx
export function singingBowl() {
  try {
    ctx = ctx || new (window.AudioContext || window.webkitAudioContext)()
    const now = ctx.currentTime
    const master = ctx.createGain()
    master.gain.setValueAtTime(0.0001, now)
    master.gain.exponentialRampToValueAtTime(0.22, now + 0.02)
    master.gain.exponentialRampToValueAtTime(0.0001, now + 5.5)
    master.connect(ctx.destination)
    ;[[220, 1], [528.2, 0.5], [880.4, 0.28], [1312, 0.12]].forEach(([f, g], i) => {
      const o = ctx.createOscillator()
      const gn = ctx.createGain()
      o.type = 'sine'
      o.frequency.setValueAtTime(f, now)
      const lfo = ctx.createOscillator()
      const lg = ctx.createGain()
      lfo.frequency.value = 3 + i
      lg.gain.value = g * 0.25
      lfo.connect(lg).connect(gn.gain)
      gn.gain.value = g
      o.connect(gn).connect(master)
      o.start(now); lfo.start(now)
      o.stop(now + 5.6); lfo.stop(now + 5.6)
    })
  } catch { /* audio not available */ }
}

export function Ripples({ n }) {
  return (
    <AnimatePresence>
      {n > 0 && [0, 1, 2].map((i) => (
        <motion.span
          key={`${n}-${i}`}
          className="ripple"
          initial={{ scale: 0.6, opacity: 0.7 }}
          animate={{ scale: 2.6, opacity: 0 }}
          transition={{ duration: 2.2, delay: i * 0.35, ease: 'easeOut' }}
        />
      ))}
    </AnimatePresence>
  )
}

/* ---------- tab title when you leave ---------- */
export function useTabTitle() {
  useEffect(() => {
    const base = document.title
    const on = () => { document.title = document.hidden ? 'Pheri bhetaunla! Come back soon' : base }
    document.addEventListener('visibilitychange', on)
    return () => document.removeEventListener('visibilitychange', on)
  }, [])
}

/* ---------- quick Nepal quiz ---------- */
const QUIZ = [
  {
    q: "What's unusual about Nepal's flag?",
    a: ["It's the only national flag that isn't a rectangle", 'It has no red in it', 'It changes every year'],
    right: 0,
    why: 'Two stacked pennants. Nothing else like it.',
  },
  {
    q: "The world's highest mountain is on Nepal's border. What do Nepalis call it?",
    a: ['Annapurna', 'Sagarmatha', 'Machapuchare'],
    right: 1,
    why: 'Sagarmatha. Most of the world knows it as Everest.',
  },
  {
    q: 'Which birthplace is in Nepal?',
    a: ['Gautama Buddha, in Lumbini', 'Mahatma Gandhi', 'Confucius'],
    right: 0,
    why: 'Lumbini, in southern Nepal. A UNESCO World Heritage Site.',
  },
]

export function Quiz() {
  const [i, setI] = useState(0)
  const [pick, setPick] = useState(null)
  const [score, setScore] = useState(0)
  const done = i >= QUIZ.length
  const cur = QUIZ[i]

  const choose = (k) => {
    if (pick !== null) return
    setPick(k)
    if (k === cur.right) setScore((s) => s + 1)
  }
  const next = () => { setPick(null); setI((n) => n + 1) }
  const reset = () => { setI(0); setPick(null); setScore(0) }

  return (
    <div className="quiz">
      <div className="quiz-top">
        <span className="label">Pop quiz</span>
        <span className="label">{done ? 'Done' : `${i + 1} / ${QUIZ.length}`}</span>
      </div>
      <AnimatePresence mode="wait">
        {done ? (
          <motion.div key="done" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ ease }}>
            <p className="quiz-q">{score === 3 ? 'Three from three. Honorary Nepali.' : score === 2 ? 'Two out of three. Not bad at all.' : 'Plenty to discover. Start with Hideout Nepal.'}</p>
            <button className="quiz-next" onClick={reset}>Try again</button>
          </motion.div>
        ) : (
          <motion.div key={i} initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }} transition={{ duration: 0.35, ease }}>
            <p className="quiz-q">{cur.q}</p>
            <div className="quiz-opts">
              {cur.a.map((t, k) => {
                const state = pick === null ? '' : k === cur.right ? 'right' : k === pick ? 'wrong' : 'dim'
                return (
                  <motion.button
                    key={t} className={`quiz-opt ${state}`} onClick={() => choose(k)}
                    whileHover={pick === null ? { x: 6 } : {}} whileTap={pick === null ? { scale: 0.97 } : {}}
                    animate={state === 'wrong' ? { x: [0, -8, 8, -5, 5, 0] } : {}}
                    transition={{ duration: 0.4 }}
                  >
                    {t}
                  </motion.button>
                )
              })}
            </div>
            <AnimatePresence>
              {pick !== null && (
                <motion.div className="quiz-why" initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }}>
                  <p>{pick === cur.right ? 'Correct. ' : 'Not quite. '}{cur.why}</p>
                  <button className="quiz-next" onClick={next}>{i === QUIZ.length - 1 ? 'See score' : 'Next'} →</button>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

/* ---------- build date ---------- */
// eslint-disable-next-line no-undef
export const BUILT = typeof __BUILT__ !== 'undefined' ? __BUILT__ : ''
