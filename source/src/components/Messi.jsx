import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { Reveal } from './Story'
import { Count } from './Loves'
import { burst } from './Extras'

const ease = [0.65, 0, 0.15, 1]

function Jersey() {
  return (
    <motion.div
      className="jersey"
      onClick={(e) => burst(e.clientX, e.clientY)}
      role="button"
      aria-label="Celebrate"
      title="Tap for a celebration"
      initial={{ y: 80, rotate: 8, opacity: 0 }}
      whileInView={{ y: 0, rotate: -4, opacity: 1 }}
      whileHover={{ rotate: 2, scale: 1.04 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ type: 'spring', stiffness: 90, damping: 13 }}
    >
      <svg viewBox="0 0 300 320" width="100%">
        <defs>
          <clipPath id="shirt">
            <path d="M95 20 Q150 48 205 20 L290 62 L262 136 L232 124 L232 305 L68 305 L68 124 L38 136 L10 62 Z" />
          </clipPath>
        </defs>
        <g clipPath="url(#shirt)">
          <rect width="300" height="320" fill="#f6f7f2" />
          {[52, 116, 180, 244].map((x) => (
            <rect key={x} x={x} y="0" width="34" height="320" fill="#74acdf" />
          ))}
        </g>
        <path d="M95 20 Q150 48 205 20 L290 62 L262 136 L232 124 L232 305 L68 305 L68 124 L38 136 L10 62 Z"
          fill="none" stroke="#1b1a17" strokeWidth="4" strokeLinejoin="round" />
        <path d="M118 30 Q150 52 182 30" fill="none" stroke="#1b1a17" strokeWidth="4" />
        <motion.text
          x="150" y="215" textAnchor="middle"
          fontFamily="Fraunces Variable, Georgia, serif" fontWeight="800" fontSize="120"
          fill="#1b1a17"
          initial={{ opacity: 0, scale: 0.4 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ type: 'spring', stiffness: 260, damping: 14, delay: 0.9 }}
          style={{ originX: '150px', originY: '180px' }}
        >
          10
        </motion.text>
      </svg>
    </motion.div>
  )
}

function Dribble() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 90%', 'end 40%'] })
  const draw = useTransform(scrollYProgress, [0, 1], [0, 1])
  const ballOpacity = useTransform(scrollYProgress, [0.85, 1], [0, 1])
  const path = 'M10 70 C120 10 170 120 270 60 S420 10 500 70 S650 120 720 50 S880 0 960 60 S1110 110 1180 40'
  return (
    <div className="dribble" ref={ref} aria-hidden>
      <svg viewBox="0 0 1200 130" width="100%" preserveAspectRatio="none">
        <motion.path d={path} fill="none" stroke="#1b1a17" strokeWidth="2.5"
          strokeLinecap="round" style={{ pathLength: draw }} />
        {[150, 390, 610, 850, 1060].map((x, i) => (
          <motion.g key={x} style={{ opacity: useTransform(scrollYProgress, [i * 0.16, i * 0.16 + 0.12], [1, 0.25]) }}>
            <circle cx={x} cy={i % 2 ? 98 : 30} r="11" fill="none" stroke="#1b1a17" strokeWidth="2" />
            <path d={`M${x - 5} ${i % 2 ? 98 : 30} l10 0 M${x} ${(i % 2 ? 98 : 30) - 5} l0 10`} stroke="#1b1a17" strokeWidth="2" transform={`rotate(45 ${x} ${i % 2 ? 98 : 30})`} />
          </motion.g>
        ))}
        <motion.g style={{ opacity: ballOpacity }}>
          <circle cx="1180" cy="40" r="14" fill="#f6f7f2" stroke="#1b1a17" strokeWidth="2.5" />
          <circle cx="1180" cy="40" r="5" fill="#1b1a17" />
        </motion.g>
      </svg>
      <div className="dribble-labels label">
        <span>Picks it up</span>
        <span>five defenders later…</span>
        <span>Goal.</span>
      </div>
    </div>
  )
}

export default function Messi() {
  return (
    <section className="section leo" id="leo">
      <div className="leo-grid">
        <div>
          <Reveal>
            <span className="label">03 — The GOAT</span>
            <h2 className="section-head">
              For the love<br />of <em>Leo.</em>
            </h2>
          </Reveal>
          <Reveal delay={0.15}>
            <p className="leo-text">
              I've watched a lot of football, and nobody comes close to Messi. The ball stuck to his left foot,
              defenders falling over just from standing near him, the pass nobody else saw. What I admire most is
              how he did it: quietly, without the noise, and he never stopped working.
            </p>
            <p className="leo-text">
              Then Qatar 2022 happened, and the story finally got the ending it deserved. I still rewatch that final.
            </p>
          </Reveal>
          <div className="leo-stats">
            <Reveal delay={0.2}><div className="stat"><b><Count to={8} /></b><small>Ballon d'Ors</small></div></Reveal>
            <Reveal delay={0.3}><div className="stat"><b><Count to={2022} plain /></b><small>World Cup, finally</small></div></Reveal>
            <Reveal delay={0.4}><div className="stat"><b>∞</b><small>Times I've said "he's the best ever"</small></div></Reveal>
          </div>
        </div>
        <div className="jersey-wrap">
          <Jersey />
          <span className="jersey-hint label">tap the shirt</span>
        </div>
      </div>
      <Dribble />
    </section>
  )
}
