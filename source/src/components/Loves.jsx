import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, animate, motion, useInView, useMotionValue, useMotionValueEvent, useTransform } from 'framer-motion'
import { Reveal } from './Story'
import { spotlight } from './Theme'

const ease = [0.65, 0, 0.15, 1]

export function Count({ to, suffix = '', plain = false }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true })
  const [v, setV] = useState(0)
  useEffect(() => {
    if (!inView) return
    const c = animate(0, to, { duration: 1.6, ease: 'easeOut', onUpdate: (n) => setV(Math.round(n)) })
    return () => c.stop()
  }, [inView, to])
  return <span ref={ref}>{plain ? v : v.toLocaleString()}{suffix}</span>
}

function Card({ className, children, i }) {
  return (
    <motion.article
      className={`card spot ${className}`}
      onMouseMove={spotlight}
      initial={{ opacity: 0, y: 70, rotate: i % 2 ? 2 : -2 }}
      whileInView={{ opacity: 1, y: 0, rotate: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.9, delay: (i % 2) * 0.12, ease }}
    >
      {children}
    </motion.article>
  )
}

function Hiker({ pathRef, run }) {
  const t = useMotionValue(0)
  const x = useMotionValue(0)
  const y = useMotionValue(150)
  useEffect(() => {
    if (!run) return
    const c = animate(t, [0, 1], { duration: 9, ease: 'linear', repeat: Infinity, repeatDelay: 1.5, delay: 2.2 })
    return () => c.stop()
  }, [run, t])
  useMotionValueEvent(t, 'change', (v) => {
    const el = pathRef.current
    if (!el) return
    const pt = el.getPointAtLength(el.getTotalLength() * v)
    x.set(pt.x); y.set(pt.y)
  })
  return (
    <motion.g style={{ x, y }}>
      <motion.g animate={run ? { y: [0, -2, 0] } : {}} transition={{ repeat: Infinity, duration: 0.45 }}>
        <rect x="-9" y="-26" width="7" height="11" rx="2" fill="#c73e1d" />
        <line x1="0" y1="-25" x2="0" y2="-11" stroke="#1b1a17" strokeWidth="3" strokeLinecap="round" />
        <circle cx="0" cy="-30" r="4.5" fill="#1b1a17" />
        <line x1="4" y1="-22" x2="9" y2="-4" stroke="#1b1a17" strokeWidth="1.6" />
        <motion.path
          d="M0 -11 L-4 -1 M0 -11 L4 -1" stroke="#1b1a17" strokeWidth="3" strokeLinecap="round"
          animate={run ? { d: ['M0 -11 L-4 -1 M0 -11 L4 -1', 'M0 -11 L3 -1 M0 -11 L-3 -1', 'M0 -11 L-4 -1 M0 -11 L4 -1'] } : {}}
          transition={{ repeat: Infinity, duration: 0.45 }}
        />
      </motion.g>
    </motion.g>
  )
}

function HikeArt() {
  const trailRef = useRef(null)
  const wrap = useRef(null)
  const seen = useInView(wrap, { once: true })
  const trail = 'M0 150 L60 138 L110 120 L150 128 L200 92 L250 100 L300 58 L340 70 L390 30 L430 46 L480 80 L540 64 L600 110 L660 96 L720 130'
  return (
    <div className="card-art" ref={wrap}>
      <svg viewBox="0 0 720 170" width="100%" style={{ overflow: 'visible' }}>
        <motion.path
          d={`${trail} L720 170 L0 170 Z`}
          fill="#23453a" fillOpacity=".12"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 1.2, duration: 0.8 }}
        />
        <path ref={trailRef} d={trail} fill="none" stroke="none" />
        <motion.path
          d={trail} fill="none" stroke="#23453a" strokeWidth="3" strokeLinejoin="round"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 2.2, ease: 'easeInOut' }}
        />
        <motion.g
          initial={{ scale: 0, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 1.1, type: 'spring', stiffness: 300, damping: 12 }}
          style={{ originX: '390px', originY: '30px' }}
        >
          <line x1="390" y1="30" x2="390" y2="-8" stroke="#1b1a17" strokeWidth="2" />
          <motion.path
            d="M390 -8 L416 -1 L390 6 Z" fill="#c73e1d"
            animate={{ skewY: [0, -6, 0, 4, 0] }}
            transition={{ repeat: Infinity, duration: 2.4 }}
          />
        </motion.g>
        <Hiker pathRef={trailRef} run={seen} />
      </svg>
      <div className="label" style={{ display: 'flex', justifyContent: 'space-between', marginTop: '.5rem', color: '#5b554b' }}>
        <span>trailhead</span>
        <span>summit · <Count to={2140} suffix=" m" /></span>
        <span>tea</span>
      </div>
    </div>
  )
}

function Ball() {
  const pitch = useRef(null)
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const rotate = useTransform(x, [-300, 300], [-360, 360])
  const [goals, setGoals] = useState(0)
  const [flash, setFlash] = useState(null)
  const busy = useRef(false)

  const check = () => {
    const el = pitch.current
    if (!el || busy.current) return
    const maxX = el.clientWidth / 2 - 28
    if (Math.abs(x.get()) > maxX - 6 && Math.abs(y.get()) < 38) {
      busy.current = true
      setGoals((g) => g + 1)
      setFlash(x.get() < 0 ? 'left' : 'right')
      setTimeout(() => {
        animate(x, 0, { type: 'spring', stiffness: 120, damping: 14 })
        animate(y, 0, { type: 'spring', stiffness: 120, damping: 14 })
        setFlash(null)
        busy.current = false
      }, 1100)
    }
  }
  useMotionValueEvent(x, 'change', check)

  return (
    <>
      <div className="pitch" ref={pitch}>
        <span className="goal goal-l" />
        <span className="goal goal-r" />
        <AnimatePresence>
          {flash && (
            <motion.span
              className="goal-flash"
              initial={{ scale: 0.2, rotate: -12, opacity: 0 }}
              animate={{ scale: 1, rotate: -4, opacity: 1 }}
              exit={{ scale: 1.6, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 400, damping: 12 }}
            >
              GOAL!
            </motion.span>
          )}
        </AnimatePresence>
        <motion.div
          className="ball"
          drag
          dragConstraints={pitch}
          dragElastic={0.35}
          dragTransition={{ bounceStiffness: 500, bounceDamping: 12, power: 0.4 }}
          whileTap={{ scale: 0.9 }}
          whileHover={{ scale: 1.08 }}
          style={{ x, y, rotate }}
        >
          <svg viewBox="0 0 56 56" width="56" height="56">
            <circle cx="28" cy="28" r="26" fill="#f3ecdf" stroke="#1b1a17" strokeWidth="2" />
            <path d="M28 17 L37 23.5 L33.5 34 L22.5 34 L19 23.5 Z" fill="#1b1a17" />
            <path d="M28 17 L28 3 M37 23.5 L50 19 M33.5 34 L41 46 M22.5 34 L15 46 M19 23.5 L6 19" stroke="#1b1a17" strokeWidth="2" />
          </svg>
        </motion.div>
      </div>
      <span className="hint">
        {goals === 0 ? '↑ flick the ball into a net' : `Goals: ${goals}. ${goals >= 5 ? 'Messi would be proud.' : 'Go again.'}`}
      </span>
    </>
  )
}

const DISHES = ['Dal bhat', 'Momo', 'Chicken curry', 'Sel roti', 'Aloo tama', 'Chowmein']

function Pot() {
  const [i, setI] = useState(0)
  const [puff, setPuff] = useState(0)
  const stir = () => { setI((n) => (n + 1) % DISHES.length); setPuff((n) => n + 1) }
  return (
    <div className="card-art pot-art">
      <div className="on-stove">
        <span className="label">On the stove</span>
        <AnimatePresence mode="wait">
          <motion.b
            key={i}
            initial={{ y: 18, opacity: 0, rotate: -4 }}
            animate={{ y: 0, opacity: 1, rotate: 0 }}
            exit={{ y: -18, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 300, damping: 18 }}
          >
            {DISHES[i]}
          </motion.b>
        </AnimatePresence>
      </div>
      <motion.button className="pot-btn" onClick={stir} whileTap={{ scale: 0.92, rotate: -4 }} aria-label="Cook something else">
        <svg viewBox="0 0 220 170" width="210">
          {[60, 110, 160].map((sx, k) => (
            <motion.path
              key={`${sx}-${puff}`}
              d={`M${sx} 70 C${sx - 14} 55 ${sx + 14} 40 ${sx} 22 C${sx - 12} 10 ${sx + 8} 0 ${sx} -8`}
              fill="none" stroke="#1b1a17" strokeWidth="3" strokeLinecap="round"
              animate={{ y: [8, -10], opacity: [0, 0.8, 0] }}
              transition={{ repeat: Infinity, duration: puff ? 1.2 : 2.4, delay: k * 0.4, ease: 'easeOut' }}
            />
          ))}
          <motion.g
            animate={{ rotate: [0, -1.5, 1.5, 0] }}
            transition={{ repeat: Infinity, duration: 3 }}
            style={{ originX: '110px', originY: '130px' }}
          >
            <motion.g key={puff} initial={{ y: puff ? -14 : 0, rotate: puff ? -8 : 0 }} animate={{ y: 0, rotate: 0 }} transition={{ type: 'spring', stiffness: 300, damping: 9 }} style={{ originX: '110px', originY: '85px' }}>
              <rect x="22" y="78" width="176" height="14" rx="7" fill="#1b1a17" />
              <circle cx="110" cy="72" r="7" fill="#1b1a17" />
            </motion.g>
            <path d="M34 92 H186 V130 Q186 160 156 160 H64 Q34 160 34 130 Z" fill="#c73e1d" stroke="#1b1a17" strokeWidth="3" />
            <rect x="4" y="100" width="30" height="10" rx="5" fill="#1b1a17" />
            <rect x="186" y="100" width="30" height="10" rx="5" fill="#1b1a17" />
          </motion.g>
        </svg>
      </motion.button>
      <span className="hint" style={{ textAlign: 'right' }}>tap the pot to cook something else</span>
    </div>
  )
}

function Espresso() {
  return (
    <svg viewBox="0 0 160 120" width="170" aria-hidden>
      <motion.path
        d="M80 0 L80 38"
        stroke="#8a4b22" strokeWidth="5" strokeLinecap="round"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: [0, 1, 1, 0] }}
        viewport={{ once: false }}
        transition={{ duration: 2.4, times: [0, 0.3, 0.75, 1], repeat: Infinity, repeatDelay: 1 }}
      />
      <path d="M38 44 H122 L114 98 Q112 108 100 108 H60 Q48 108 46 98 Z" fill="#f3ecdf" />
      <path d="M122 56 Q144 56 142 72 Q140 86 118 86" fill="none" stroke="#f3ecdf" strokeWidth="7" />
      <ellipse cx="80" cy="46" rx="40" ry="6" fill="#c98b4a" />
      <rect x="22" y="110" width="116" height="6" rx="3" fill="#f3ecdf" opacity=".5" />
    </svg>
  )
}

export default function Loves() {
  return (
    <section className="section loves" id="loves">
      <Reveal>
        <span className="label">02 — Off the clock</span>
        <h2 className="section-head">
          Things that keep<br />me <em>happy.</em>
        </h2>
        <p className="loves-sub">Not in order of importance. Okay, maybe a little.</p>
      </Reveal>

      <div className="cards">
        <Card className="card-hike" i={0}>
          <span className="label">Hikes</span>
          <h3>Trails over treadmills.</h3>
          <p>Nepal ruined flat walks for me. Give me a steep climb, a view at the top and a flask of tea.</p>
          <HikeArt />
        </Card>

        <Card className="card-ball" i={1}>
          <span className="label">Football</span>
          <h3>Ninety minutes, no phone.</h3>
          <p>Playing it, watching it, arguing about it. Messi, obviously. More on that below.</p>
          <Ball />
        </Card>

        <Card className="card-cook" i={2}>
          <span className="label">Cooking</span>
          <h3>Mostly by feel.</h3>
          <p>Home food from Nepal, plus whatever I'm trying this week. Measuring is optional.</p>
          <Pot />
        </Card>

        <Card className="card-coffee" i={3}>
          <span className="label" style={{ color: '#e9a23b' }}>Espresso</span>
          <h3>Pulled properly.</h3>
          <p>The small daily ritual. Dialled in until it's right, then dialled in again tomorrow.</p>
          <div className="coffee-row">
            <div className="shot-stats">
              <div><Count to={18} />g<small>dose</small></div>
              <div><Count to={36} />g<small>yield</small></div>
              <div><Count to={28} />s<small>shot</small></div>
            </div>
            <Espresso />
          </div>
        </Card>
      </div>
    </section>
  )
}
