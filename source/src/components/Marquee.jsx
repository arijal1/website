import { useRef } from 'react'
import {
  motion, useAnimationFrame, useMotionValue, useScroll, useSpring, useTransform, useVelocity,
} from 'framer-motion'
import { marquee } from '../data'

const wrap = (min, max, v) => {
  const r = max - min
  return ((((v - min) % r) + r) % r) + min
}

// Scroll-reactive marquee: drifts on its own, speeds up and flips direction with your scroll.
export default function Marquee() {
  const base = useMotionValue(0)
  const { scrollY } = useScroll()
  const velocity = useSpring(useVelocity(scrollY), { damping: 50, stiffness: 400 })
  const factor = useTransform(velocity, [0, 1000], [0, 5], { clamp: false })
  const x = useTransform(base, (v) => `${wrap(-25, 0, v)}%`)
  const dir = useRef(-1)

  useAnimationFrame((_, delta) => {
    let move = dir.current * 1.6 * (delta / 1000)
    const f = factor.get()
    if (f < 0) dir.current = 1
    else if (f > 0) dir.current = -1
    move += dir.current * move * Math.abs(f)
    base.set(base.get() + move)
  })

  const items = [...marquee, ...marquee]
  return (
    <div className="marquee" aria-hidden>
      <motion.div className="marquee-track" style={{ x }}>
        {[...items, ...items].map((t, i) => (
          <span className="marquee-item" key={i}>{t}</span>
        ))}
      </motion.div>
    </div>
  )
}
