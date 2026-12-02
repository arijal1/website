import { motion } from 'framer-motion'
import { Reveal } from './Story'
import { NepalFlag } from './Extras'
import { spotlight } from './Theme'
import { useState } from 'react'
import { phrases } from '../data'
import { Quiz } from './Round6'

const ease = [0.65, 0, 0.15, 1]

function Wicket() {
  // ball flies in, bails fly off
  return (
    <svg viewBox="0 0 260 190" style={{ overflow: 'visible', width: 'min(100%, 320px)' }} aria-hidden>
      <line x1="0" y1="182" x2="260" y2="182" stroke="#f3ecdf" strokeOpacity=".35" strokeWidth="2" />
      {[150, 172, 194].map((x) => (
        <rect key={x} x={x} y="80" width="9" height="102" rx="3" fill="#f3ecdf" />
      ))}
      {[{ x: 150, r: -70, dx: -30, dy: -60 }, { x: 177, r: 110, dx: 40, dy: -75 }].map((b, i) => (
        <motion.rect
          key={i} x={b.x} y="72" width="27" height="7" rx="3.5" fill="#e9a23b"
          initial={{ x: 0, y: 0, rotate: 0 }}
          whileInView={{ x: b.dx, y: [0, b.dy, b.dy + 140], rotate: b.r }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ delay: 1.05, duration: 1.1, ease: 'easeOut', y: { delay: 1.05, duration: 1.1, times: [0, 0.35, 1] } }}
        />
      ))}
      <motion.g
        initial={{ x: -170, y: -40 }}
        whileInView={{ x: [-170, -60, 0, 30], y: [-40, 40, 0, 10] }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 1.2, ease: 'easeIn', times: [0, 0.55, 0.85, 1] }}
      >
        <motion.g
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 0.6, ease: 'linear' }}
          style={{ originX: '140px', originY: '130px' }}
        >
          <circle cx="140" cy="130" r="13" fill="#c73e1d" stroke="#f3ecdf" strokeWidth="1.5" />
          <path d="M131 121 Q140 130 131 139 M149 121 Q140 130 149 139" stroke="#f3ecdf" strokeWidth="1.3" fill="none" />
        </motion.g>
      </motion.g>
    </svg>
  )
}

function Growth() {
  const bars = [
    { w: 38, t: 'Grounds' },
    { w: 62, t: 'Coaching' },
    { w: 82, t: 'Pathways for kids' },
    { w: 100, t: 'Belief' },
  ]
  return (
    <div className="growth">
      {bars.map((b, i) => (
        <div className="growth-row" key={b.t}>
          <span>{b.t}</span>
          <div className="growth-track">
            <motion.div
              className="growth-bar"
              initial={{ width: 0 }}
              whileInView={{ width: `${b.w}%` }}
              viewport={{ once: true }}
              transition={{ duration: 1.2, delay: 0.2 + i * 0.15, ease }}
            />
          </div>
        </div>
      ))}
    </div>
  )
}

function BrowserMock() {
  return (
    <motion.div
      className="browser"
      initial={{ y: 40, rotate: 3, opacity: 0 }}
      whileInView={{ y: 0, rotate: 0, opacity: 1 }}
      whileHover={{ y: -8 }}
      viewport={{ once: true }}
      transition={{ type: 'spring', stiffness: 100, damping: 15 }}
    >
      <div className="browser-bar">
        <i /><i /><i />
        <span>hideoutnepal.com</span>
      </div>
      <svg viewBox="0 0 400 200" width="100%" preserveAspectRatio="xMidYMid slice" aria-hidden>
        <rect width="400" height="200" fill="#dfe8ee" />
        <motion.circle cx="300" cy="62" r="22" fill="#e9a23b"
          animate={{ cy: [66, 58, 66] }} transition={{ repeat: Infinity, duration: 5 }} />
        <path d="M0 200 L0 120 L70 60 L120 100 L180 40 L240 110 L300 70 L400 130 L400 200 Z" fill="#23453a" />
        <path d="M160 58 L180 40 L198 60 L186 56 L178 62 Z M58 70 L70 60 L82 72 L72 69 Z" fill="#f3ecdf" />
        <path d="M0 200 L0 160 Q100 130 200 160 T400 150 L400 200 Z" fill="#1b1a17" />
        <rect x="24" y="22" width="120" height="12" rx="6" fill="#1b1a17" opacity=".85" />
        <rect x="24" y="42" width="80" height="8" rx="4" fill="#1b1a17" opacity=".4" />
      </svg>
    </motion.div>
  )
}

function Phrase({ p, i }) {
  const [flip, setFlip] = useState(false)
  return (
    <motion.button
      className="phrase"
      onClick={() => { if (window.matchMedia('(hover: none)').matches) setFlip((f) => !f) }}
      onHoverStart={() => setFlip(true)}
      onHoverEnd={() => setFlip(false)}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: i * 0.08, ease }}
      aria-label={`${p.rom}: ${p.en}`}
    >
      <motion.div className="phrase-inner" animate={{ rotateY: flip ? 180 : 0 }} transition={{ type: 'spring', stiffness: 160, damping: 18 }}>
        <div className="phrase-face">
          <span className="phrase-np">{p.np}</span>
          <span className="label">{p.rom}</span>
        </div>
        <div className="phrase-face phrase-back">
          <span className="label">{p.rom}</span>
          <span className="phrase-en">{p.en}</span>
        </div>
      </motion.div>
    </motion.button>
  )
}

export default function Nepal() {
  return (
    <section className="section nepal" id="nepal">
      <NepalFlag />
      <Reveal>
        <span className="label">04 — Home team</span>
        <h2 className="section-head">
          Rooting for<br /><em>Nepal.</em>
        </h2>
        <p className="nepal-sub">
          I'll always back the red and blue, whatever the sport and whatever hour the match lands in Sydney.
        </p>
      </Reveal>

      <div className="nepal-grid">
        <motion.article onMouseMove={spotlight} className="spot ncard ncard-cricket"
          initial={{ opacity: 0, y: 60 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }} transition={{ duration: 0.9, ease }}>
          <span className="label">Cricket</span>
          <h3>Nepal cricket fan, for life.</h3>
          <p>
            Few teams have fans like ours. Packed grounds, rooftops full of people, the whole country holding its
            breath on every ball. I'm one of those people, just from further away.
          </p>
          <div className="ncard-art"><Wicket /></div>
        </motion.article>

        <motion.article onMouseMove={spotlight} className="spot ncard ncard-dev"
          initial={{ opacity: 0, y: 60 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }} transition={{ duration: 0.9, delay: 0.12, ease }}>
          <span className="label">Sport back home</span>
          <h3>The talent is already there.</h3>
          <p>
            What Nepal needs is the rest: proper grounds, good coaching and real pathways for young players, in
            cricket, football and everything else. I want to see it happen, and I want to help.
          </p>
          <Growth />
        </motion.article>

        <motion.article onMouseMove={spotlight} className="spot ncard ncard-hideout"
          initial={{ opacity: 0, y: 60 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }} transition={{ duration: 0.9, ease }}>
          <div className="hideout-copy">
            <span className="label">Something I made</span>
            <h3>Hideout Nepal</h3>
            <p>
              A travel platform for Nepal, built so more people get to see the places I grew up loving: the
              trails, the villages, the quiet spots tourists usually miss.
            </p>
            <motion.a
              href="https://hideoutnepal.com" target="_blank" rel="noreferrer"
              className="pill-btn"
              whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.96 }}
            >
              Visit hideoutnepal.com <span aria-hidden>↗</span>
            </motion.a>
          </div>
          <motion.a href="https://hideoutnepal.com" target="_blank" rel="noreferrer" className="hideout-logo"
            initial={{ opacity: 0, y: 40, rotate: 4 }} whileInView={{ opacity: 1, y: 0, rotate: 0 }} viewport={{ once: true }}
            whileHover={{ scale: 1.04, rotate: -1.5 }} transition={{ type: 'spring', stiffness: 120, damping: 14 }}>
            <motion.img src="hideout-logo.webp" alt="Hideout Nepal logo" width="720" height="551" loading="lazy"
              animate={{ y: [0, -8, 0] }} transition={{ repeat: Infinity, duration: 5, ease: 'easeInOut' }} />
          </motion.a>
        </motion.article>
      </div>

      <div className="phrasebook">
        <Reveal>
          <span className="label">A little Nepali</span>
          <h3 className="phrasebook-head">Five words that'll get you far.</h3>
        </Reveal>
        <div className="phrases">
          {phrases.map((p, i) => <Phrase key={p.rom} p={p} i={i} />)}
        </div>
      </div>
      <Reveal><Quiz /></Reveal>
    </section>
  )
}
