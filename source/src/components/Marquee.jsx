import { motion } from 'framer-motion'
import { marquee } from '../data'

export default function Marquee() {
  const items = [...marquee, ...marquee]
  return (
    <div className="marquee" aria-hidden>
      <motion.div
        className="marquee-track"
        animate={{ x: ['0%', '-50%'] }}
        transition={{ repeat: Infinity, duration: 28, ease: 'linear' }}
      >
        {[...items, ...items].map((t, i) => (
          <span className="marquee-item" key={i}>{t}</span>
        ))}
      </motion.div>
    </div>
  )
}
