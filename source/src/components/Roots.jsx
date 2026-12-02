import { useEffect, useRef, useState } from 'react'
import {
  animate, motion, useMotionTemplate, useMotionValue, useMotionValueEvent, useScroll, useSpring, useInView,
} from 'framer-motion'

const ease = [0.65, 0, 0.15, 1]

/* ---------- Before the lights: a dark panel you light with a lantern ---------- */
export function Lantern() {
  const ref = useRef(null)
  const x = useMotionValue(50)
  const y = useMotionValue(50)
  const sx = useSpring(x, { stiffness: 120, damping: 20 })
  const sy = useSpring(y, { stiffness: 120, damping: 20 })
  const mask = useMotionTemplate`radial-gradient(circle clamp(140px, 22vw, 260px) at ${sx}% ${sy}%, #000 0%, rgba(0,0,0,.85) 35%, transparent 100%)`
  const glow = useMotionTemplate`radial-gradient(circle clamp(160px, 26vw, 300px) at ${sx}% ${sy}%, rgba(233,162,59,.28), transparent 70%)`
  const inView = useInView(ref, { margin: '-20%' })
  const [touched, setTouched] = useState(false)

  // drift on its own until someone moves the lantern (and always on touch screens)
  useEffect(() => {
    if (!inView || touched) return
    const a = animate(x, [22, 78, 60, 30, 22], { duration: 9, repeat: Infinity, ease: 'easeInOut' })
    const b = animate(y, [40, 55, 30, 62, 40], { duration: 9, repeat: Infinity, ease: 'easeInOut' })
    return () => { a.stop(); b.stop() }
  }, [inView, touched, x, y])

  const move = (e) => {
    if (e.pointerType === 'touch') return
    const r = ref.current.getBoundingClientRect()
    setTouched(true)
    x.set(((e.clientX - r.left) / r.width) * 100)
    y.set(((e.clientY - r.top) / r.height) * 100)
  }

  return (
    <section className="lantern" ref={ref} onPointerMove={move} onPointerLeave={() => setTouched(false)} aria-label="Where I started">
      <motion.div className="lantern-glow" style={{ background: glow }} aria-hidden />
      <motion.div className="lantern-content" style={{ WebkitMaskImage: mask, maskImage: mask }}>
        <span className="label">Sankarpokhari, Kusma · Parbat</span>
        <p className="lantern-big">
          No roads.<br />No electricity.<br />Nearest city? A <em>two-hour walk.</em>
        </p>
        <p className="lantern-small">That's the village I was born in. Everything since has felt like a bonus.</p>
      </motion.div>
      <span className="lantern-hint label" aria-hidden>{touched ? '' : 'move your cursor to light the way'}</span>
      {/* screen readers get the text without the mask */}
      <p className="sr-only">
        Born in Sankarpokhari, Kusma, Parbat. No roads, no electricity, and the nearest city was a two-hour walk.
      </p>
    </section>
  )
}

/* ---------- Multi-stop journey: village → Kusma → Chitwan → Sydney ---------- */
const STOPS = [
  { at: 0, x: 90, y: 80, name: 'Sankarpokhari', note: 'Born here. Roads came later.', below: false },
  { at: 0.17, x: 250, y: 150, name: 'Kusma', note: 'Moved here at five.', below: true },
  { at: 0.34, x: 450, y: 235, name: 'Chitwan', note: 'Better schools, bigger world.', below: true },
  { at: 1, x: 1100, y: 250, name: 'Sydney', note: 'Uni, work, hikes, home number two.', below: true },
]
const WALK = 'M90 80 C150 70 200 120 250 150 C300 180 380 200 450 235'
const FLY = 'M450 235 C 620 -10, 920 20, 1100 250'

export function Journey() {
  const ref = useRef(null)
  const walkRef = useRef(null)
  const flyRef = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 75%', 'end 50%'] })
  const p = useSpring(scrollYProgress, { stiffness: 80, damping: 22 })
  const px = useMotionValue(90)
  const py = useMotionValue(80)
  const pr = useMotionValue(0)
  const walkLen = useMotionValue(0)
  const flyLen = useMotionValue(0)
  const [km, setKm] = useState(0)
  const [flying, setFlying] = useState(false)
  const [reached, setReached] = useState(0)

  useMotionValueEvent(p, 'change', (v) => {
    const t = Math.min(Math.max(v, 0), 1)
    const split = STOPS[2].at
    const walking = t < split
    const el = walking ? walkRef.current : flyRef.current
    if (!el) return
    const local = walking ? t / split : (t - split) / (1 - split)
    const L = el.getTotalLength()
    const a = el.getPointAtLength(L * local)
    const b = el.getPointAtLength(Math.min(L, L * local + 2))
    px.set(a.x); py.set(a.y)
    pr.set(walking ? 0 : (Math.atan2(b.y - a.y, b.x - a.x) * 180) / Math.PI)
    walkLen.set(walking ? local : 1)
    flyLen.set(walking ? 0 : local)
    setFlying(!walking)
    setKm(Math.round(9906 * t))
    setReached(STOPS.filter((s) => t >= s.at - 0.01).length)
  })

  return (
    <section className="journey" ref={ref}>
      <div className="journey-head">
        <span className="label">The long way round</span>
        <p className="journey-km"><b>{km.toLocaleString()}</b> km</p>
        <p className="journey-sub">Village to valley to city to the other side of the world. Roughly the straight-line distance from Parbat to Sydney.</p>
      </div>
      <svg className="journey-map" viewBox="0 0 1200 320" aria-hidden>
        <path d={WALK} fill="none" className="j-ghost" strokeWidth="2" strokeDasharray="2 8" strokeLinecap="round" />
        <path d={FLY} fill="none" className="j-ghost" strokeWidth="2" strokeDasharray="2 9" strokeLinecap="round" />
        <path ref={walkRef} d={WALK} fill="none" stroke="none" />
        <path ref={flyRef} d={FLY} fill="none" stroke="none" />
        <motion.path d={WALK} fill="none" stroke="#2f8a4e" strokeWidth="3" strokeDasharray="6 6" style={{ pathLength: walkLen }} />
        <motion.path d={FLY} fill="none" stroke="#c73e1d" strokeWidth="2.5" style={{ pathLength: flyLen }} />
        {STOPS.map((s, i) => {
          const on = reached > i
          const below = s.below
          return (
            <g key={s.name}>
              <motion.circle cx={s.x} cy={s.y} r="7" initial={false}
                animate={{ scale: on ? 1 : 0.6, fill: on ? (i === 3 ? '#c73e1d' : '#2f8a4e') : '#9b9484' }}
                style={{ originX: `${s.x}px`, originY: `${s.y}px` }} />
              <text x={s.x} y={below ? s.y + 32 : s.y - 22} textAnchor="middle" className="map-label">{s.name.toUpperCase()}</text>
              <motion.text
                x={s.x} y={below ? s.y + 52 : s.y - 42} textAnchor="middle" className="map-note"
                initial={false} animate={{ opacity: on ? 1 : 0, y: on ? 0 : 6 }}
              >
                {s.note}
              </motion.text>
            </g>
          )
        })}
        <motion.g style={{ x: px, y: py, rotate: pr }}>
          {flying ? (
            <g>
              <path d="M-14 0 L10 0 M-2 0 L-10 -10 M-2 0 L-10 10 M-12 0 L-16 -5 M-12 0 L-16 5" className="j-ink" strokeWidth="3" strokeLinecap="round" fill="none" />
              <path d="M10 0 L15 0" className="j-ink" strokeWidth="4" strokeLinecap="round" />
            </g>
          ) : (
            <g transform="translate(0 -4)">
              <rect x="-8" y="-24" width="7" height="10" rx="2" fill="#c73e1d" />
              <line x1="0" y1="-23" x2="0" y2="-10" className="j-ink" strokeWidth="3" strokeLinecap="round" />
              <circle cx="0" cy="-28" r="4.5" className="j-ink-fill" />
              <path d="M0 -10 L-4 0 M0 -10 L4 0" className="j-ink" strokeWidth="3" strokeLinecap="round" />
            </g>
          )}
        </motion.g>
      </svg>
    </section>
  )
}

/* ---------- Pull quote + dad ---------- */
export function Beginnings() {
  const words = "Your beginnings don't define you. Your growth does.".split(' ')
  return (
    <section className="beginnings">
      <motion.span className="quote-mark" initial={{ scale: 0, rotate: -20 }} whileInView={{ scale: 1, rotate: 0 }}
        viewport={{ once: true }} transition={{ type: 'spring', stiffness: 200, damping: 12 }} aria-hidden>“</motion.span>
      <motion.blockquote className="big-quote" initial="hide" whileInView="show" viewport={{ once: true, margin: '-60px' }}>
        {words.map((w, i) => (
          <span key={i} className="bq-w">
            <motion.span
              variants={{ hide: { y: '110%' }, show: { y: 0 } }}
              transition={{ duration: 0.8, delay: i * 0.06, ease }}
              className={w.startsWith('growth') ? 'bq-hl' : undefined}
            >
              {w}
            </motion.span>{' '}
          </span>
        ))}
        <svg className="bq-underline" viewBox="0 0 300 20" preserveAspectRatio="none" aria-hidden>
          <motion.path d="M4 14 C 80 4, 160 18, 296 8" fill="none" stroke="#e9a23b" strokeWidth="5" strokeLinecap="round"
            variants={{ hide: { pathLength: 0 }, show: { pathLength: 1 } }}
            transition={{ duration: 1, delay: 0.9, ease: 'easeInOut' }} />
        </svg>
      </motion.blockquote>
      <p className="label bq-by">Something I keep coming back to</p>

      <motion.div
        className="dad"
        initial={{ opacity: 0, y: 40, rotate: -2 }} whileInView={{ opacity: 1, y: 0, rotate: -1 }}
        viewport={{ once: true, margin: '-60px' }} transition={{ duration: 0.9, ease }}
      >
        <svg className="dad-badge" viewBox="0 0 60 60" aria-hidden>
          <circle cx="30" cy="30" r="27" fill="none" stroke="currentColor" strokeWidth="2" />
          <circle cx="30" cy="30" r="21" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="2 3" />
          <path d="M30 14 L34 25 L46 25 L36 32 L40 44 L30 37 L20 44 L24 32 L14 25 L26 25 Z" fill="#e9a23b" />
        </svg>
        <div>
          <span className="label">For Dad</span>
          <p>My father, a proud Gurkha in the Indian Army, was our stepping stone.</p>
        </div>
      </motion.div>
    </section>
  )
}
