import { useRef, useState } from 'react'
import { motion, useScroll, useSpring } from 'framer-motion'
import { me, story } from '../data'

const ease = [0.65, 0, 0.15, 1]

export function Reveal({ children, delay = 0, y = 40, className }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.9, delay, ease }}
    >
      {children}
    </motion.div>
  )
}

function Photo() {
  const [failed, setFailed] = useState(false)
  return (
    <motion.div
      className="photo"
      initial={{ rotate: -6, opacity: 0, y: 60 }}
      whileInView={{ rotate: -3, opacity: 1, y: 0 }}
      whileHover={{ rotate: 0, scale: 1.03 }}
      viewport={{ once: true }}
      transition={{ type: 'spring', stiffness: 120, damping: 14 }}
    >
      <span className="tape" />
      <div className="photo-inner">
        {failed ? (
          <div className="photo-fallback">A.</div>
        ) : (
          <img src="anup-hike-700.webp" srcSet="anup-hike-400.webp 400w, anup-hike-700.webp 680w" sizes="(max-width: 900px) 80vw, 340px" width="680" height="850" alt="Anup Rijal on a bush walk near Sydney" loading="lazy" decoding="async" onError={() => setFailed(true)} />
        )}
      </div>
      <span className="photo-caption">me, somewhere uphill</span>
    </motion.div>
  )
}

export default function Story() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 65%', 'end 60%'] })
  const fill = useSpring(scrollYProgress, { stiffness: 90, damping: 25 })

  return (
    <section className="section" id="story">
      <Reveal>
        <span className="label">01 — The short version</span>
        <h2 className="section-head">
          From the hills of Nepal<br />to the streets of <em>Sydney.</em>
        </h2>
      </Reveal>

      <div className="story-grid">
        <div className="story-aside">
          <Photo />
          <Reveal delay={0.2}>
            <p>
              Two homes, one heart. I carry Nepal with me everywhere: in the food I cook, the teams I shout for,
              and the trails I go looking for.
            </p>
          </Reveal>
        </div>

        <div className="timeline" ref={ref}>
          <div className="timeline-rail">
            <motion.div className="timeline-fill" style={{ scaleY: fill }} />
          </div>
          {story.map((s, i) => (
            <motion.div
              className="tl-item"
              key={s.place}
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.8, ease }}
            >
              <motion.span
                className="tl-dot"
                initial={{ scale: 0 }}
                whileInView={{ scale: 1, backgroundColor: '#c73e1d' }}
                viewport={{ once: true, margin: '-45% 0px' }}
                transition={{ type: 'spring', stiffness: 300, damping: 15 }}
              />
              <span className="label">{String(i + 1).padStart(2, '0')} · {s.place}</span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
