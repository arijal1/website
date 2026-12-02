import { useEffect, useRef, useState } from 'react'
import {
  AnimatePresence, motion, useMotionValue, useMotionValueEvent, useScroll, useSpring,
  useTransform, useVelocity,
} from 'framer-motion'

const ease = [0.65, 0, 0.15, 1]

/* ---------- confetti (global) ---------- */
const CONFETTI = ['#74acdf', '#f6f7f2', '#e9a23b', '#74acdf', '#1b1a17']

export function burst(x = window.innerWidth / 2, y = window.innerHeight / 2, message) {
  window.dispatchEvent(new CustomEvent('ar-confetti', { detail: { x, y, message } }))
}

export function ConfettiLayer() {
  const [bursts, setBursts] = useState([])
  const [toast, setToast] = useState(null)

  useEffect(() => {
    const on = (e) => {
      const id = Date.now() + Math.random()
      const parts = Array.from({ length: 46 }, (_, i) => ({
        i,
        dx: (Math.random() - 0.5) * 520,
        dy: -Math.random() * 360 - 80,
        r: Math.random() * 720 - 360,
        c: CONFETTI[i % CONFETTI.length],
        w: 6 + Math.random() * 7,
      }))
      setBursts((b) => [...b, { id, x: e.detail.x, y: e.detail.y, parts }])
      if (e.detail.message) setToast(e.detail.message)
      setTimeout(() => setBursts((b) => b.filter((x) => x.id !== id)), 2000)
      setTimeout(() => setToast(null), 2200)
    }
    window.addEventListener('ar-confetti', on)

    // easter egg: type "messi" anywhere
    let buf = ''
    const key = (e) => {
      buf = (buf + (e.key || '')).toLowerCase().slice(-5)
      if (buf === 'messi') burst(undefined, undefined, 'Vamos, Leo!')
    }
    window.addEventListener('keydown', key)
    return () => {
      window.removeEventListener('ar-confetti', on)
      window.removeEventListener('keydown', key)
    }
  }, [])

  return (
    <div className="confetti-layer" aria-hidden>
      {bursts.map((b) =>
        b.parts.map((p) => (
          <motion.i
            key={`${b.id}-${p.i}`}
            style={{ left: b.x, top: b.y, width: p.w, height: p.w * 0.45, background: p.c }}
            initial={{ x: 0, y: 0, rotate: 0, opacity: 1 }}
            animate={{ x: p.dx, y: [0, p.dy, p.dy + 520], rotate: p.r, opacity: [1, 1, 0] }}
            transition={{ duration: 1.8, ease: 'easeOut', y: { duration: 1.8, times: [0, 0.3, 1], ease: ['easeOut', 'easeIn'] } }}
          />
        ))
      )}
      <AnimatePresence>
        {toast && (
          <motion.div
            className="toast"
            initial={{ y: 40, opacity: 0, rotate: -3 }}
            animate={{ y: 0, opacity: 1, rotate: -3 }}
            exit={{ y: -20, opacity: 0 }}
          >
            {toast}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

/* ---------- prayer wheel: spins as you scroll, click to go back up ---------- */
export function PrayerWheel() {
  const { scrollY } = useScroll()
  const [show, setShow] = useState(false)
  useMotionValueEvent(scrollY, 'change', (v) => setShow(v > 700))
  const shift = useTransform(scrollY, (v) => -((v * 0.25) % 24))
  const vel = useSpring(useVelocity(scrollY), { stiffness: 120, damping: 20 })
  const swing = useTransform(vel, [-2500, 0, 2500], [35, 0, -35])

  return (
    <AnimatePresence>
      {show && (
        <motion.button
          className="wheel"
          aria-label="Back to top"
          title="Back to top"
          onClick={() => (window.__lenis ? window.__lenis.scrollTo(0) : window.scrollTo({ top: 0, behavior: 'smooth' }))}
          initial={{ scale: 0, rotate: -30 }}
          animate={{ scale: 1, rotate: 0 }}
          exit={{ scale: 0, rotate: 30 }}
          whileHover={{ y: -4 }}
          transition={{ type: 'spring', stiffness: 300, damping: 18 }}
        >
          <svg viewBox="0 0 64 84" width="52" height="68">
            <defs>
              <clipPath id="drum"><rect x="14" y="22" width="36" height="44" rx="4" /></clipPath>
            </defs>
            <rect x="30.5" y="2" width="3" height="80" rx="1.5" fill="#1b1a17" />
            <rect x="14" y="22" width="36" height="44" rx="4" fill="#e9a23b" />
            <g clipPath="url(#drum)">
              <motion.g style={{ x: shift }}>
                {Array.from({ length: 8 }).map((_, i) => (
                  <g key={i} transform={`translate(${i * 12} 0)`}>
                    <rect x="12" y="32" width="5" height="24" rx="2.5" fill="#c73e1d" />
                    <circle cx="14.5" cy="28" r="1.8" fill="#1b1a17" />
                    <circle cx="14.5" cy="60" r="1.8" fill="#1b1a17" />
                  </g>
                ))}
              </motion.g>
            </g>
            <rect x="12" y="19" width="40" height="6" rx="3" fill="#1b1a17" />
            <rect x="12" y="63" width="40" height="6" rx="3" fill="#1b1a17" />
            <motion.g style={{ rotate: swing, originX: '50px', originY: '22px' }}>
              <line x1="50" y1="22" x2="58" y2="40" stroke="#1b1a17" strokeWidth="1.5" />
              <circle cx="58" cy="42" r="3.5" fill="#c73e1d" />
            </motion.g>
          </svg>
        </motion.button>
      )}
    </AnimatePresence>
  )
}

/* ---------- Parbat → Sydney flight ---------- */
export function Journey() {
  const ref = useRef(null)
  const pathRef = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 80%', 'end 45%'] })
  const p = useSpring(scrollYProgress, { stiffness: 80, damping: 22 })
  const px = useMotionValue(110)
  const py = useMotionValue(70)
  const pr = useMotionValue(30)
  const [km, setKm] = useState(0)

  useMotionValueEvent(p, 'change', (v) => {
    const el = pathRef.current
    if (!el) return
    const t = Math.min(Math.max(v, 0), 1)
    const L = el.getTotalLength()
    const a = el.getPointAtLength(L * t)
    const b = el.getPointAtLength(Math.min(L, L * t + 2))
    px.set(a.x); py.set(a.y)
    pr.set((Math.atan2(b.y - a.y, b.x - a.x) * 180) / Math.PI)
    setKm(Math.round(9906 * t))
  })

  const d = 'M110 70 C 360 -40, 760 40, 1080 250'
  return (
    <section className="journey" ref={ref}>
      <div className="journey-head">
        <span className="label">The long way round</span>
        <p className="journey-km">
          <b>{km.toLocaleString()}</b> km
        </p>
        <p className="journey-sub">Parbat, Nepal to Sydney, Australia, as the crow flies. Still feels close.</p>
      </div>
      <svg className="journey-map" viewBox="0 0 1200 300" aria-hidden>
        <path d={d} fill="none" stroke="#1b1a17" strokeOpacity=".2" strokeWidth="2" strokeDasharray="2 9" strokeLinecap="round" />
        <motion.path ref={pathRef} d={d} fill="none" stroke="#c73e1d" strokeWidth="2.5" style={{ pathLength: p }} />
        <g>
          <motion.circle cx="110" cy="70" r="9" fill="#c73e1d"
            animate={{ scale: [1, 1.8, 1], opacity: [1, 0.35, 1] }} style={{ originX: '110px', originY: '70px' }} transition={{ repeat: Infinity, duration: 2.2 }} />
          <circle cx="110" cy="70" r="6" fill="#c73e1d" />
          <text x="110" y="40" textAnchor="middle" className="map-label">PARBAT</text>
        </g>
        <g>
          <circle cx="1080" cy="250" r="6" fill="#1b1a17" />
          <text x="1080" y="285" textAnchor="middle" className="map-label">SYDNEY</text>
        </g>
        <motion.g style={{ x: px, y: py, rotate: pr }}>
          <path d="M-14 0 L10 0 M-2 0 L-10 -10 M-2 0 L-10 10 M-12 0 L-16 -5 M-12 0 L-16 5" stroke="#1b1a17" strokeWidth="3" strokeLinecap="round" fill="none" />
          <path d="M10 0 L15 0" stroke="#1b1a17" strokeWidth="4" strokeLinecap="round" />
        </motion.g>
      </svg>
    </section>
  )
}

/* ---------- Nepal flag ---------- */
export function NepalFlag() {
  return (
    <motion.div
      className="np-flag"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.9, ease }}
      aria-hidden
    >
      <svg viewBox="0 0 120 150" width="100%">
        <rect x="2" y="4" width="4" height="146" rx="2" fill="#f3ecdf" />
        <motion.g
          animate={{ skewY: [0, -3, 1.5, -2, 0], scaleX: [1, 0.97, 1, 0.98, 1] }}
          transition={{ repeat: Infinity, duration: 3.6, ease: 'easeInOut' }}
          style={{ originX: '6px', originY: '70px' }}
        >
          <path d="M6 6 L104 66 L40 66 L106 136 L6 136 Z" fill="#dc143c" stroke="#2a5bb8" strokeWidth="6" strokeLinejoin="miter" />
          {/* moon */}
          <path d="M18 46 A14 14 0 0 0 46 46 A14 10 0 0 1 18 46 Z" fill="#fff" />
          <circle cx="32" cy="50" r="5" fill="#fff" />
          {/* sun */}
          <g transform="translate(32 106)">
            <circle r="9" fill="#fff" />
            {Array.from({ length: 12 }).map((_, i) => (
              <path key={i} d="M0 -15 L3 -9 L-3 -9 Z" fill="#fff" transform={`rotate(${i * 30})`} />
            ))}
          </g>
        </motion.g>
      </svg>
    </motion.div>
  )
}

/* ---------- greeting by visitor's own clock ---------- */
export function greeting() {
  const h = new Date().getHours()
  if (h < 5) return 'Up late? Same here.'
  if (h < 12) return 'Good morning, wherever you are.'
  if (h < 17) return 'Good afternoon, wherever you are.'
  if (h < 21) return 'Good evening, wherever you are.'
  return 'Good night, wherever you are.'
}

/* ---------- scramble text on hover ---------- */
const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ✺*#'
export function Scramble({ text }) {
  const [out, setOut] = useState(text)
  const timer = useRef(null)
  const run = () => {
    let f = 0
    clearInterval(timer.current)
    timer.current = setInterval(() => {
      f++
      setOut(text.split('').map((c, i) => (c === ' ' || i < f / 2 ? c : GLYPHS[(Math.random() * GLYPHS.length) | 0])).join(''))
      if (f / 2 >= text.length) { clearInterval(timer.current); setOut(text) }
    }, 28)
  }
  useEffect(() => () => clearInterval(timer.current), [])
  return <span onMouseEnter={run} aria-label={text}>{out}</span>
}

