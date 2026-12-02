import { MotionConfig, motion } from 'framer-motion'
import '@fontsource-variable/fraunces/full.css'
import '@fontsource-variable/fraunces/full-italic.css'
import '@fontsource-variable/bricolage-grotesque'
import '@fontsource/jetbrains-mono/400.css'
import '../index.css'
import '../pages.css'
import { ThemeToggle } from '../components/Theme'
import { Cursor, ScrollBar } from '../components/Life'
import { ConfettiLayer } from '../components/Extras'
import { AskAnup } from '../components/More'
import { BUILT } from '../components/Round6'

const ease = [0.65, 0, 0.15, 1]

export default function Layout({ kicker, title, accent, intro, children }) {
  return (
    <MotionConfig reducedMotion="user">
      <div className="grain" aria-hidden />
      <ScrollBar />
      <Cursor />
      <ConfettiLayer />
      <header className="nav">
        <a href="./" className="nav-logo">AR<span>.</span></a>
        <nav className="nav-links label">
          <a href="now.html">Now</a>
          <a href="recipes.html">Recipes</a>
          <a href="uses.html">Uses</a>
          <ThemeToggle />
        </nav>
      </header>
      <main className="page">
        <a href="./" className="back label">← Back home</a>
        <span className="label page-kicker">{kicker}</span>
        <h1 className="page-title">
          {title.split(' ').map((w, i) => (
            <span key={i} className="pt-w">
              <motion.span initial={{ y: '110%' }} animate={{ y: 0 }} transition={{ duration: 0.9, delay: 0.1 + i * 0.07, ease }}>{w}</motion.span>
            </span>
          ))}{' '}
          {accent && (
            <span className="pt-w"><motion.em initial={{ y: '110%' }} animate={{ y: 0 }} transition={{ duration: 0.9, delay: 0.5, ease }}>{accent}</motion.em></span>
          )}
        </h1>
        {intro && <motion.p className="page-intro" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6, duration: 0.8 }}>{intro}</motion.p>}
        {children}
      </main>
      <footer className="page-foot label">
        <a href="./">anuprijal.com</a>
        <span>{BUILT ? `Updated ${BUILT}` : ''}</span>
      </footer>
      <AskAnup />
    </MotionConfig>
  )
}
