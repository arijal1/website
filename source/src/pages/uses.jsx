import React from 'react'
import ReactDOM from 'react-dom/client'
import { motion } from 'framer-motion'
import Layout from './Layout'

const USES = [
  {
    group: 'On the trail',
    c: '#23453a',
    items: [
      ['Day pack', 'Light, with room for a jacket. Sydney weather changes its mind.'],
      ['Refillable bottle', 'Two litres in summer. Minimum.'],
      ['Flask of tea', 'The real reason I make it to the top.'],
      ['Trail shoes', 'Grip over looks. Sandstone gets slippery.'],
    ],
  },
  {
    group: 'Coffee corner',
    c: '#8a4b22',
    items: [
      ['Espresso machine', 'The daily ritual starts here.'],
      ['Burr grinder', 'Where most of the flavour is won or lost.'],
      ['Scale', '18 g in, 36 g out. Measure, or guess forever.'],
      ['Fresh beans', 'Roasted in the last few weeks, from a local roaster.'],
    ],
  },
  {
    group: 'Football',
    c: '#c73e1d',
    items: [
      ['Boots', 'One pair for turf, one for grass.'],
      ['A ball in the car', 'You never know when a kickabout happens.'],
      ['Argentina shirt', 'Number 10. Obviously.'],
    ],
  },
  {
    group: 'Home lab',
    c: '#16386f',
    items: [
      ['Raspberry Pi', 'Small computer, big jobs. Runs most of the stuff below.'],
      ['Pi-hole', 'Blocks ads and trackers for the whole house.'],
      ['Nextcloud', 'My own private cloud for files and photos.'],
      ['Bitwarden', 'Self-hosted passwords.'],
      ['Docker', 'Everything runs in containers, so it’s easy to rebuild.'],
    ],
  },
  {
    group: 'Kitchen',
    c: '#e9a23b',
    items: [
      ['Pressure cooker', 'Dal in fifteen minutes. Every Nepali home has one.'],
      ['Steamer', 'For momo. Multi-tier, because one batch is never enough.'],
      ['Mortar and pestle', 'For achar, the proper way.'],
    ],
  },
]

function Uses() {
  return (
    <Layout kicker="Uses" title="Stuff I" accent="use." intro="The kit behind the hobbies. Nothing sponsored, nothing fancy, just what earns its place.">
      <div className="uses">
        {USES.map((g, gi) => (
          <motion.section key={g.group} className="uses-group" style={{ '--c': g.c }}
            initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-60px' }} transition={{ duration: 0.7, delay: (gi % 2) * 0.08 }}>
            <h2>{g.group}</h2>
            <ul>
              {g.items.map(([n, d]) => (
                <motion.li key={n} whileHover={{ x: 8 }}>
                  <b>{n}</b><span>{d}</span>
                </motion.li>
              ))}
            </ul>
          </motion.section>
        ))}
      </div>
    </Layout>
  )
}

ReactDOM.createRoot(document.getElementById('root')).render(<React.StrictMode><Uses /></React.StrictMode>)
