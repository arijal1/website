import React from 'react'
import ReactDOM from 'react-dom/client'
import { motion } from 'framer-motion'
import Layout from './Layout'

const NOW = {
  updated: 'December 2026',
  items: [
    { t: 'Rebuilding this website', d: "You're looking at it. It started as a CV and turned into this. Much better." },
    { t: 'Growing Hideout Nepal', d: 'Adding more places, treks and hidden spots, so more people see the Nepal I grew up in.' },
    { t: 'Summer trails around Sydney', d: 'Early starts before the heat. The views are worth the alarm.' },
    { t: 'Following Nepal cricket', d: 'Every match, every scorecard, whatever the time difference.' },
    { t: 'Finishing a Community Services degree', d: 'Studying on the side, and learning a lot about people.' },
    { t: 'Dialling in espresso', d: 'Still chasing the perfect shot. Getting closer.' },
  ],
}

function Now() {
  return (
    <Layout kicker={`Now · updated ${NOW.updated}`} title="What I'm up to" accent="right now." intro="Inspired by the /now page movement: a snapshot of what I'm focused on this month, not a CV. I update it every few weeks.">
      <ol className="now-items">
        {NOW.items.map((it, i) => (
          <motion.li key={it.t} initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: i * 0.06 }}>
            <span className="now-n">{String(i + 1).padStart(2, '0')}</span>
            <div><h2>{it.t}</h2><p>{it.d}</p></div>
          </motion.li>
        ))}
      </ol>
    </Layout>
  )
}

ReactDOM.createRoot(document.getElementById('root')).render(<React.StrictMode><Now /></React.StrictMode>)
