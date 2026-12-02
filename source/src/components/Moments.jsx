import { useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { moments } from '../data'
import { Reveal } from './Story'

// where each polaroid lands on the "table" (desktop); phones get a simple stacked flow
const SPOTS = [
  { l: '3%', t: '10%', r: -6 },
  { l: '24%', t: '2%', r: 4 },
  { l: '46%', t: '20%', r: -3 },
  { l: '77%', t: '6%', r: 5 },
]

export default function Moments() {
  const table = useRef(null)
  const [top, setTop] = useState(null)
  const [moved, setMoved] = useState(false)

  return (
    <section className="section moments" id="moments">
      <Reveal>
        <span className="label">Moments</span>
        <h2 className="section-head">
          A few frames<br />from <em>the camera roll.</em>
        </h2>
        <p className="moments-sub">
          {moved ? 'Nice. You can make a proper mess of them.' : 'Go on, pick them up and move them around.'}
        </p>
      </Reveal>

      <div className="table" ref={table}>
        {moments.map((m, i) => {
          const s = SPOTS[i % SPOTS.length]
          return (
            <motion.figure
              key={m.src}
              className={m.w > m.h ? 'moment wide' : 'moment'}
              style={{ '--l': s.l, '--t': s.t, zIndex: top === i ? 10 : i + 1 }}
              drag
              dragConstraints={table}
              dragElastic={0.15}
              dragMomentum
              onDragStart={() => { setTop(i); setMoved(true) }}
              onPointerDown={() => setTop(i)}
              initial={{ opacity: 0, y: 120, rotate: s.r * 3 }}
              whileInView={{ opacity: 1, y: 0, rotate: s.r }}
              viewport={{ once: true, margin: '-80px' }}
              whileHover={{ scale: 1.04, rotate: 0 }}
              whileDrag={{ scale: 1.08, rotate: 0, boxShadow: '0 40px 60px -20px rgba(27,26,23,.5)' }}
              transition={{ type: 'spring', stiffness: 110, damping: 14, delay: i * 0.12 }}
            >
              <img src={m.src} alt={m.caption} draggable="false" loading="lazy" decoding="async" width={m.w} height={m.h} />
              <figcaption>{m.caption}</figcaption>
            </motion.figure>
          )
        })}
      </div>
    </section>
  )
}
