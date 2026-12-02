import { useRef, useState } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { me } from '../data'
import { Clocks, PrayerFlags, phaseLine, phaseOf, sydneyHour } from './Life'
import { useTheme } from './Theme'
import { Ripples, singingBowl } from './Round6'

const ease = [0.65, 0, 0.15, 1]

function Word({ text, delay, dot }) {
  return (
    <span className="line">
      {text.split('').map((c, i) => (
        <motion.span
          key={i}
          className="char"
          initial={{ y: '105%', rotate: 6 }}
          animate={{ y: 0, rotate: 0 }}
          whileHover={{ y: '-12%', rotate: i % 2 ? 6 : -6, color: '#c73e1d', transition: { type: 'spring', stiffness: 500, damping: 10 } }}
          transition={{ duration: 1, ease, delay: delay + i * 0.05 }}
        >
          {c}
        </motion.span>
      ))}
      {dot && (
        <motion.span
          className="char dot"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', stiffness: 400, damping: 12, delay: delay + 0.55 }}
        >
          .
        </motion.span>
      )}
    </span>
  )
}

function Stamp() {
  const [n, setN] = useState(0)
  const [spin, setSpin] = useState(0)
  return (
    <motion.div
      role="button"
      tabIndex={0}
      title="Tap me"
      onClick={() => { singingBowl(); setN((v) => v + 1); setSpin((v) => v + 1) }}
      onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); singingBowl(); setN((v) => v + 1); setSpin((v) => v + 1) } }}
      whileHover={{ scale: 1.06 }}
      whileTap={{ scale: 0.92 }}
      className="stamp"
      initial={{ opacity: 0, scale: 0.6 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 1.2, duration: 0.8, ease }}
    >
      <motion.svg
        viewBox="0 0 100 100"
        animate={{ rotate: 360 }}
        aria-hidden
        transition={{ repeat: Infinity, duration: 22, ease: 'linear' }}
      >
        <defs>
          <path id="circ" d="M50,50 m-38,0 a38,38 0 1,1 76,0 a38,38 0 1,1 -76,0" />
        </defs>
        <circle cx="50" cy="50" r="49" fill="none" stroke="currentColor" strokeWidth="1" />
        <text fontFamily="JetBrains Mono, monospace" fontSize="8.6" fill="currentColor" textLength="232" lengthAdjust="spacing">
          <textPath href="#circ" textLength="232" lengthAdjust="spacing">PARBAT ✺ NEPAL ✺ SYDNEY ✺ SINCE DAY ONE ✺</textPath>
        </text>
      </motion.svg>
      <Ripples n={n} />
      <span className="sr-only">Ring the singing bowl</span>
      <div className="stamp-center" aria-hidden>
        <svg viewBox="0 0 40 28" width="34"><path d="M2 26 L14 8 L20 16 L26 4 L38 26 Z" fill="#c73e1d" /><path d="M23 9 L26 4 L29 9 L26.5 8 Z" fill="#f3ecdf" /></svg>
      </div>
    </motion.div>
  )
}

export default function Hero() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const back = useTransform(scrollYProgress, [0, 1], ['0%', '25%'])
  const mid = useTransform(scrollYProgress, [0, 1], ['0%', '12%'])
  const sunY = useTransform(scrollYProgress, [0, 1], ['0%', '60%'])
  const nameY = useTransform(scrollYProgress, [0, 1], ['0%', '-30%'])
  const [timePhase] = useState(() => {
    const q = new URLSearchParams(window.location.search).get('phase')
    return ['dawn', 'day', 'dusk', 'night'].includes(q) ? q : phaseOf(sydneyHour())
  })
  const theme = useTheme()
  const phase = theme === 'dark' ? 'night' : timePhase === 'night' ? 'dawn' : timePhase
  const realNight = phaseOf(sydneyHour()) === 'night'

  return (
    <section className={`hero phase-${phase}`} id="top" ref={ref}>
      {phase === 'night' && (
        <div className="stars stars-top" aria-hidden>
          {Array.from({ length: 40 }).map((_, i) => (
            <motion.i
              key={i}
              style={{ left: `${(i * 41 + 7) % 100}%`, top: `${(i * 29 + 11) % 100}%` }}
              animate={{ opacity: [0.15, 0.9, 0.15] }}
              transition={{ repeat: Infinity, duration: 2.4 + (i % 5) * 0.7, delay: (i % 9) * 0.35 }}
            />
          ))}
        </div>
      )}
      <div className="hero-top">
        <motion.p
          className="label hero-namaste"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <b>नमस्ते</b> &nbsp;— Hello, I'm
        </motion.p>
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6, duration: 0.8 }}>
          <Clocks />
          <p className="label phase-line">{realNight && theme === 'light' ? 'Night in Sydney, but you picked day' : !realNight && theme === 'dark' ? 'Night mode, your call' : phaseLine[phase]}</p>
        </motion.div>
        <Stamp />
      </div>

      <div className="hero-body">
      <motion.h1 className="hero-name" style={{ y: nameY }}>
        <Word text={me.first} delay={0.3} />
        <Word text={me.last} delay={0.55} dot />
      </motion.h1>

      <motion.p
        className="hero-intro"
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 1.1, ease }}
      >
        I'm <strong>from Nepal</strong> and live in <strong>Sydney</strong>. Most weekends I'm on a trail, staying up for Nepal's cricket
        team, or cooking something that takes far too long.
      </motion.p>
      </div>

      <div className="mountains">
        <motion.div className="sky" aria-hidden initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1.6, delay: 0.4 }} />
        {phase === 'night' && (
          <div className="stars" aria-hidden>
            {Array.from({ length: 34 }).map((_, i) => (
              <motion.i
                key={i}
                style={{ left: `${(i * 37) % 100}%`, top: `${(i * 53) % 55}%` }}
                animate={{ opacity: [0.2, 1, 0.2], scale: [0.8, 1.2, 0.8] }}
                transition={{ repeat: Infinity, duration: 2 + (i % 5) * 0.6, delay: (i % 7) * 0.3 }}
              />
            ))}
          </div>
        )}
        <PrayerFlags />
        <motion.div style={{ y: sunY }} className="sun-wrap" aria-hidden>
          <motion.div
            className={phase === 'night' ? 'sun moon' : 'sun'}
            initial={{ y: '140%' }}
            animate={{ y: 0 }}
            transition={{ duration: 1.8, delay: 0.6, ease }}
          />
        </motion.div>
        <motion.svg viewBox="0 0 1440 340" preserveAspectRatio="none" style={{ y: back }} aria-hidden>
          <motion.path
            d="M0 340 L0 210 L120 150 L210 190 L330 80 L420 150 L520 110 L640 190 L760 60 L860 140 L980 100 L1100 180 L1220 90 L1330 160 L1440 120 L1440 340 Z"
            fill="#c73e1d"
            initial={{ y: 120 }}
            animate={{ y: 0 }}
            transition={{ duration: 1.4, delay: 0.5, ease }}
          />
          {/* snow caps line */}
          <motion.path
            d="M0 210 L120 150 L210 190 L330 80 L420 150 L520 110 L640 190 L760 60 L860 140 L980 100 L1100 180 L1220 90 L1330 160 L1440 120"
            fill="none" stroke="#f3ecdf" strokeWidth="2"
            initial={{ pathLength: 0, y: 120 }}
            animate={{ pathLength: 1, y: 0 }}
            transition={{ pathLength: { duration: 2.2, delay: 1.4, ease: 'easeInOut' }, y: { duration: 1.4, delay: 0.5, ease } }}
          />
        </motion.svg>
        <motion.svg viewBox="0 0 1440 340" preserveAspectRatio="none" style={{ y: mid }} aria-hidden>
          <motion.path
            d="M0 340 L0 270 L160 200 L300 250 L450 170 L600 240 L720 200 L880 260 L1040 190 L1200 250 L1320 210 L1440 240 L1440 340 Z"
            fill="#23453a"
            initial={{ y: 140 }}
            animate={{ y: 0 }}
            transition={{ duration: 1.4, delay: 0.7, ease }}
          />
        </motion.svg>
        <svg viewBox="0 0 1440 340" preserveAspectRatio="none" aria-hidden>
          <motion.path
            d="M0 340 L0 300 C200 270 360 320 560 290 C760 260 900 310 1100 285 C1250 268 1350 290 1440 280 L1440 340 Z"
            fill="#1b1a17"
            initial={{ y: 80 }}
            animate={{ y: 0 }}
            transition={{ duration: 1.2, delay: 0.9, ease }}
          />
        </svg>
        <motion.a
          href="#story"
          className="scroll-cue label"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.2 }}
        >
          <motion.span animate={{ y: [0, 5, 0] }} transition={{ repeat: Infinity, duration: 1.6 }}>↓</motion.span>
          Scroll, it gets better
        </motion.a>
      </div>
    </section>
  )
}
