import { motion } from 'framer-motion'
import { links } from '../data'
import { Reveal } from './Story'
import { greeting } from './Extras'
import { BUILT } from './Round6'

export default function Contact() {
  return (
    <section className="section contact" id="contact">
      <Reveal>
        <span className="label" style={{ opacity: 0.6 }}>05 — Say hi</span>
      </Reveal>
      <motion.h2 className="section-head" initial="hide" whileInView="show" viewport={{ once: true }}>
        {['Say', 'namaste.'].map((w, i) => (
          <span key={w} style={{ display: 'block', overflow: 'hidden' }}>
            <motion.span
              style={{ display: 'inline-block', fontStyle: i ? 'italic' : 'normal', color: i ? '#e9a23b' : undefined }}
              variants={{ hide: { y: '100%' }, show: { y: 0 } }}
              transition={{ duration: 1, delay: i * 0.12, ease: [0.65, 0, 0.15, 1] }}
            >
              {w}
            </motion.span>
          </span>
        ))}
      </motion.h2>

      <Reveal>
        <p className="contact-sub">
          <b className="greet">{greeting()}</b>
          <br />
          A hiking route, a five-a-side spot, a Messi debate, a good café in Sydney or a question about Nepal.
          Pick whichever way suits you.
        </p>
      </Reveal>

      <div className="link-list">
        {links.map((l, i) => (
          <Reveal key={l.name} delay={i * 0.06} y={24}>
            <motion.a
              className="link-row"
              href={l.url}
              target={l.url.startsWith('mailto') ? undefined : '_blank'}
              rel="noreferrer"
              initial="rest"
              animate="rest"
              whileHover="hover"
            >
              <motion.span
                className="wash"
                variants={{ rest: { scaleY: 0 }, hover: { scaleY: 1 } }}
                transition={{ duration: 0.4, ease: [0.7, 0, 0.2, 1] }}
              />
              <motion.span
                className="link-name"
                variants={{ rest: { x: 0, color: '#f3ecdf' }, hover: { x: 14, color: '#1b1a17' } }}
                transition={{ type: 'spring', stiffness: 300, damping: 24 }}
              >
                {l.name}
              </motion.span>
              <motion.span className="link-handle label" variants={{ rest: { color: 'rgba(243,236,223,.6)' }, hover: { color: '#1b1a17' } }}>
                {l.handle}
              </motion.span>
              <motion.span
                className="link-arrow"
                variants={{ rest: { rotate: 0, color: '#e9a23b' }, hover: { rotate: -45, color: '#1b1a17' } }}
              >
                →
              </motion.span>
            </motion.a>
          </Reveal>
        ))}
      </div>

      <footer className="footer label">
        <span>© {new Date().getFullYear()} Anup Rijal · Sydney</span>
        <span>Made in Sydney, raised in Nepal{BUILT ? ` · Updated ${BUILT}` : ''}</span>
      </footer>
    </section>
  )
}
