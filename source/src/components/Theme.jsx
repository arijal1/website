import { useEffect, useRef, useState } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { phaseOf, sydneyHour } from './Life'

/* ---------- theme: follows Sydney's clock until you choose ---------- */
function initialTheme() {
  try {
    const saved = localStorage.getItem('ar-theme')
    if (saved === 'light' || saved === 'dark') return saved
  } catch { /* storage blocked */ }
  const q = new URLSearchParams(window.location.search).get('phase')
  if (q) return q === 'night' ? 'dark' : 'light'
  return phaseOf(sydneyHour()) === 'night' ? 'dark' : 'light'
}

export function useTheme() {
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme || initialTheme())
  useEffect(() => {
    const on = () => setTheme(document.documentElement.dataset.theme)
    window.addEventListener('ar-theme', on)
    return () => window.removeEventListener('ar-theme', on)
  }, [])
  return theme
}

export function applyTheme(t, save) {
  document.documentElement.dataset.theme = t
  const meta = document.querySelector('meta[name="theme-color"]')
  if (meta) meta.setAttribute('content', t === 'dark' ? '#131b2e' : '#f3ecdf')
  if (save) { try { localStorage.setItem('ar-theme', t) } catch { /* ignore */ } }
  window.dispatchEvent(new Event('ar-theme'))
}

// set before first paint
applyTheme(initialTheme(), false)

export function ThemeToggle() {
  const theme = useTheme()
  const dark = theme === 'dark'
  return (
    <motion.button
      className="theme-btn"
      onClick={() => applyTheme(dark ? 'light' : 'dark', true)}
      aria-label={dark ? 'Switch to day' : 'Switch to night'}
      title={dark ? 'Day mode' : 'Night mode'}
      whileTap={{ scale: 0.85, rotate: -20 }}
    >
      <svg viewBox="0 0 24 24" width="20" height="20">
        <mask id="moon-cut">
          <rect width="24" height="24" fill="#fff" />
          <motion.circle r="7" fill="#000" initial={false} animate={{ cx: dark ? 17 : 30, cy: dark ? 7 : 0 }} transition={{ type: 'spring', stiffness: 260, damping: 20 }} />
        </mask>
        <motion.circle cx="12" cy="12" r={dark ? 8 : 5} fill="currentColor" mask="url(#moon-cut)" initial={false} animate={{ r: dark ? 8 : 5 }} />
        <motion.g
          stroke="currentColor" strokeWidth="2" strokeLinecap="round"
          initial={false}
          animate={{ opacity: dark ? 0 : 1, rotate: dark ? -45 : 0, scale: dark ? 0.5 : 1 }}
          style={{ originX: '12px', originY: '12px' }}
        >
          {Array.from({ length: 8 }).map((_, i) => {
            const a = (i * Math.PI) / 4
            return <line key={i} x1={12 + Math.cos(a) * 8} y1={12 + Math.sin(a) * 8} x2={12 + Math.cos(a) * 10.5} y2={12 + Math.sin(a) * 10.5} />
          })}
        </motion.g>
      </svg>
    </motion.button>
  )
}

/* ---------- statement that lights up word by word as you scroll ---------- */
function Word({ children, range, progress, accent }) {
  const opacity = useTransform(progress, range, [0.2, 1])
  const y = useTransform(progress, range, [6, 0])
  return (
    <span className="mw">
      <motion.span style={{ opacity, y }} className={accent ? 'mw-accent' : undefined}>{children}</motion.span>{' '}
    </span>
  )
}

const LINES =
  'I grew up in the hills of *Parbat. These days I chase trails around *Sydney, cook food that tastes like *home, stay up for Nepal *cricket, and will argue that *Messi is the greatest with anyone who has five minutes.'

export function Manifesto() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 80%', 'end 55%'] })
  const words = LINES.split(' ')
  return (
    <section className="manifesto" ref={ref}>
      <p className="manifesto-text">
        {words.map((w, i) => {
          const accent = w.startsWith('*')
          const start = i / words.length
          return (
            <Word key={i} progress={scrollYProgress} range={[start, start + 1 / words.length]} accent={accent}>
              {accent ? w.slice(1) : w}
            </Word>
          )
        })}
      </p>
    </section>
  )
}

/* ---------- cursor-following glow for cards ---------- */
export function spotlight(e) {
  const r = e.currentTarget.getBoundingClientRect()
  e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`)
  e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`)
}
