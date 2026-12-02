import { useState } from 'react'
import { motion, useScroll, useMotionValueEvent } from 'framer-motion'
import { Scramble } from './Extras'
import { openPalette } from './Palette'
import { ThemeToggle } from './Theme'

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
        <a href="#story"><Scramble text="Story" /></a>
        <a href="#loves"><Scramble text="Loves" /></a>
        <a href="#leo"><Scramble text="Leo" /></a>
        <a href="#nepal"><Scramble text="Nepal" /></a>
        <a href="#contact"><Scramble text="Say hi" /></a>
        <ThemeToggle />
        <button className="k-chip" onClick={openPalette} aria-label="Open quick menu">
          <kbd>⌘K</kbd>
        </button>
      </nav>
    </motion.header>
  )
}
