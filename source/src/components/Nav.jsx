import { useState } from 'react'
import { motion, useScroll, useMotionValueEvent } from 'framer-motion'

export default function Nav() {
  const { scrollY } = useScroll()
  const [hidden, setHidden] = useState(false)

  useMotionValueEvent(scrollY, 'change', (y) => {
    const prev = scrollY.getPrevious() ?? 0
    setHidden(y > prev && y > 200)
  })

  return (
    <motion.header
      className="nav"
      initial={{ y: -80 }}
      animate={{ y: hidden ? -80 : 0 }}
      transition={{ duration: 0.45, ease: [0.7, 0, 0.2, 1] }}
    >
      <a href="#top" className="nav-logo">
        AR<span>.</span>
      </a>
      <nav className="nav-links label">
        <a href="#story">Story</a>
        <a href="#loves">Loves</a>
        <a href="#leo">Leo</a>
        <a href="#nepal">Nepal</a>
        <a href="#contact">Say hi</a>
      </nav>
    </motion.header>
  )
}
