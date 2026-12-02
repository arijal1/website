import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useMotionValue, useScroll, useSpring } from 'framer-motion'
import { useWeather } from './Round6'

/* ---------- time helpers ---------- */
const fmt = (tz) =>
  new Intl.DateTimeFormat('en-AU', { hour: '2-digit', minute: '2-digit', hour12: false, timeZone: tz }).format(new Date())

export function sydneyHour() {
  return Number(new Intl.DateTimeFormat('en-AU', { hour: 'numeric', hour12: false, timeZone: 'Australia/Sydney' }).format(new Date())) % 24
}

export function phaseOf(h) {
  if (h >= 5 && h < 7) return 'dawn'
  if (h >= 7 && h < 17) return 'day'
  if (h >= 17 && h < 19) return 'dusk'
  return 'night'
}

export const phaseLine = {
  dawn: 'Sun is coming up in Sydney',
  day: "Sun's out in Sydney",
  dusk: 'Golden hour in Sydney',
  night: "It's night in Sydney. Moon's out",
}

export function useNow(ms = 1000) {
  const [, tick] = useState(0)
  useEffect(() => {
    const id = setInterval(() => tick((t) => t + 1), ms)
    return () => clearInterval(id)
  }, [ms])
}

export function Clocks() {
  useNow(1000)
  const w = useWeather()
  const blink = new Date().getSeconds() % 2 === 0
  const show = (t) => {
    const [h, m] = t.split(':')
    return (
      <>
        {h}<span style={{ opacity: blink ? 1 : 0.2 }}>:</span>{m}
      </>
    )
  }
  return (
    <div className="clocks label">
      <span><i className="dot-live" /> Sydney {show(fmt('Australia/Sydney'))}{w && <em className="wx"> · {w.syd}</em>}</span>
      <span className="clock-sep">/</span>
      <span>Parbat {show(fmt('Asia/Kathmandu'))}{w && <em className="wx"> · {w.pbt}</em>}</span>
    </div>
  )
}

/* ---------- prayer flags ---------- */
const FLAG_COLOURS = ['#2a5bb8', '#f6f3ea', '#d8352a', '#2f8a4e', '#f2c230']

export function PrayerFlags() {
  const count = 26
  // gentle catenary between two posts
  const yAt = (t) => 20 + 46 * (1 - Math.pow(2 * t - 1, 2))
  return (
    <svg className="flags" viewBox="0 0 1440 140" preserveAspectRatio="none" aria-hidden>
      <motion.path
        d={`M0 20 Q720 112 1440 20`}
        fill="none" stroke="#1b1a17" strokeWidth="1.4"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 1.6, delay: 1.2, ease: 'easeInOut' }}
      />
      {Array.from({ length: count }).map((_, i) => {
        const t = (i + 0.5) / count
        const x = t * 1440
        const y = yAt(t)
        return (
          <motion.g
            key={i}
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.4 + i * 0.035, type: 'spring', stiffness: 200, damping: 12 }}
          >
            <motion.rect
              x={x - 17} y={y} width="34" height="42" rx="1.5"
              fill={FLAG_COLOURS[i % 5]}
              stroke="#1b1a17" strokeOpacity=".18"
              style={{ originX: `${x}px`, originY: `${y}px` }}
              animate={{ rotate: [-6, 7, -4, 5, -6], skewX: [0, 4, -3, 2, 0] }}
              transition={{ repeat: Infinity, duration: 3.2 + (i % 4) * 0.4, delay: i * 0.12, ease: 'easeInOut' }}
            />
          </motion.g>
        )
      })}
    </svg>
  )
}

/* ---------- preloader ---------- */
const GREETINGS = ['नमस्ते', 'Namaste', "G'day", 'Hello', 'नमस्ते']

export function Preloader({ onDone }) {
  const [i, setI] = useState(0)
  useEffect(() => {
    if (i >= GREETINGS.length - 1) {
      const t = setTimeout(onDone, 450)
      return () => clearTimeout(t)
    }
    const t = setTimeout(() => setI(i + 1), i === 0 ? 650 : 300)
    return () => clearTimeout(t)
  }, [i, onDone])

  return (
    <motion.div
      className="preloader"
      initial={{ y: 0 }}
      exit={{ y: '-100%', borderBottomLeftRadius: '50% 30%', borderBottomRightRadius: '50% 30%' }}
      transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
    >
      <AnimatePresence mode="wait">
        <motion.span
          key={i}
          className="preloader-word"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -24 }}
          transition={{ duration: 0.18 }}
        >
          <i /> {GREETINGS[i]}
        </motion.span>
      </AnimatePresence>
    </motion.div>
  )
}

/* ---------- cursor follower (mouse only) ---------- */
export function Cursor() {
  const x = useMotionValue(-100)
  const y = useMotionValue(-100)
  const sx = useSpring(x, { stiffness: 500, damping: 40, mass: 0.4 })
  const sy = useSpring(y, { stiffness: 500, damping: 40, mass: 0.4 })
  const [big, setBig] = useState(false)
  const [enabled, setEnabled] = useState(false)

  useEffect(() => {
    const fine = window.matchMedia('(pointer: fine)').matches
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!fine || calm) return
    setEnabled(true)
    const move = (e) => {
      x.set(e.clientX)
      y.set(e.clientY)
      setBig(!!e.target.closest('a, button, .ball, .jersey, .photo'))
    }
    window.addEventListener('mousemove', move)
    return () => window.removeEventListener('mousemove', move)
  }, [x, y])

  if (!enabled) return null
  return (
    <motion.div
      className="cursor"
      style={{ x: sx, y: sy }}
      animate={{ scale: big ? 2.6 : 1 }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
    />
  )
}

/* ---------- scroll progress ---------- */
export function ScrollBar() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30 })
  return <motion.div className="scrollbar" style={{ scaleX }} />
}

/* ---------- small helper: run once per tab session ---------- */
export function useFirstVisit() {
  const ref = useRef(null)
  if (ref.current === null) {
    try {
      ref.current = !sessionStorage.getItem('ar-intro')
      sessionStorage.setItem('ar-intro', '1')
    } catch {
      ref.current = true
    }
  }
  return ref.current
}
