import React, { useState } from 'react'
import ReactDOM from 'react-dom/client'
import { AnimatePresence, motion } from 'framer-motion'
import Layout from './Layout'

const RECIPES = [
  {
    id: 'momo',
    name: 'Chicken momo',
    np: 'मःम',
    blurb: 'The dumpling every Nepali kitchen argues about. Juicy filling, thin wrappers, a sharp tomato achar on the side.',
    time: '1 h 15 min',
    serves: 4,
    groups: [
      {
        title: 'Wrappers',
        items: [[300, 'g', 'plain flour'], [160, 'ml', 'water, roughly'], [0.5, 'tsp', 'salt']],
      },
      {
        title: 'Filling',
        items: [[500, 'g', 'chicken mince (thigh, not breast)'], [1, '', 'large red onion, finely chopped'], [3, '', 'spring onions, chopped'],
          [1, 'tbsp', 'ginger-garlic paste'], [1, 'handful', 'coriander, chopped'], [1, 'tsp', 'cumin powder'], [0.5, 'tsp', 'turmeric'],
          [1, 'tsp', 'momo masala or garam masala'], [2, 'tbsp', 'melted butter or oil'], [1, 'tsp', 'salt']],
      },
      {
        title: 'Tomato achar',
        items: [[4, '', 'ripe tomatoes'], [3, '', 'dried red chillies'], [2, '', 'garlic cloves'], [1, 'tbsp', 'toasted sesame seeds'],
          [0.5, 'tsp', 'timur (Sichuan pepper), optional'], [1, 'handful', 'coriander'], [0.5, '', 'lemon, juiced']],
      },
    ],
    steps: [
      'Mix flour, salt and water into a firm, smooth dough. Cover and rest 30 minutes.',
      'Mix all filling ingredients well with your hands. The butter keeps it juicy, so don’t skip it.',
      'Roast or char the tomatoes, chillies and garlic, then blend with sesame, timur, coriander, lemon and salt. That’s the achar.',
      'Roll the dough into a log, cut small pieces, and roll each into a thin round, thinner at the edges.',
      'Add a spoon of filling, pleat the edges and twist closed. Ugly ones taste the same.',
      'Steam on an oiled steamer for 10 to 12 minutes, until the wrappers turn slightly see-through.',
      'Serve straight away with the achar. Count how many you eat. Don’t tell anyone.',
    ],
  },
  {
    id: 'dalbhat',
    name: 'Dal bhat',
    np: 'दाल भात',
    blurb: 'Lentils and rice. Twice a day for most of Nepal, and never boring. “Dal bhat power, 24 hour.”',
    time: '45 min',
    serves: 4,
    groups: [
      { title: 'Bhat (rice)', items: [[2, 'cups', 'basmati or jasmine rice'], [3, 'cups', 'water']] },
      {
        title: 'Dal',
        items: [[1, 'cup', 'red lentils (masoor), rinsed'], [4, 'cups', 'water'], [0.5, 'tsp', 'turmeric'], [1, 'tsp', 'salt'],
          [2, 'tbsp', 'ghee'], [1, 'tsp', 'cumin seeds'], [3, '', 'garlic cloves, sliced'], [1, 'pinch', 'jimbu or asafoetida (hing)']],
      },
      {
        title: 'Aloo tarkari (side)',
        items: [[3, '', 'potatoes, cubed'], [1, '', 'tomato, chopped'], [1, 'tsp', 'cumin seeds'], [0.5, 'tsp', 'turmeric'],
          [1, 'tsp', 'ginger-garlic paste'], [1, 'tbsp', 'oil'], [1, 'handful', 'coriander']],
      },
    ],
    steps: [
      'Rinse the rice until the water runs clear, then cook it with the water until fluffy.',
      'Simmer the lentils with water, turmeric and salt for about 20 minutes, until soft. Whisk a little for a smooth dal.',
      'Heat ghee, add cumin seeds, garlic and jimbu. When the garlic turns golden, pour it into the dal. It should sizzle loudly.',
      'For the tarkari: fry cumin in oil, add ginger-garlic, turmeric and potatoes, then the tomato. Cover and cook until tender.',
      'Plate the rice, pour dal over or beside it, tarkari on the side, plus pickle if you have it.',
      'Eat with your right hand if you want to do it properly. Second helping is mandatory.',
    ],
  },
]

const fmtQty = (n) => {
  if (!n) return ''
  const r = Math.round(n * 4) / 4
  const whole = Math.floor(r), frac = r - whole
  const f = frac === 0.25 ? '¼' : frac === 0.5 ? '½' : frac === 0.75 ? '¾' : ''
  return `${whole || ''}${f}` || '¼'
}

function Recipe({ r }) {
  const [serves, setServes] = useState(r.serves)
  const [got, setGot] = useState({})
  const [step, setStep] = useState({})
  const k = serves / r.serves
  const doneSteps = Object.values(step).filter(Boolean).length
  return (
    <motion.article key={r.id} className="recipe" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.4 }}>
      <div className="recipe-head">
        <div>
          <span className="recipe-np">{r.np}</span>
          <h2>{r.name}</h2>
          <p>{r.blurb}</p>
        </div>
        <div className="recipe-meta">
          <div><span className="label">Time</span><b>{r.time}</b></div>
          <div>
            <span className="label">Serves</span>
            <div className="stepper">
              <button onClick={() => setServes((s) => Math.max(1, s - 1))} aria-label="Fewer servings">−</button>
              <motion.b key={serves} initial={{ y: -8, opacity: 0 }} animate={{ y: 0, opacity: 1 }}>{serves}</motion.b>
              <button onClick={() => setServes((s) => Math.min(20, s + 1))} aria-label="More servings">+</button>
            </div>
          </div>
        </div>
      </div>
      <div className="recipe-body">
        <div className="ingredients">
          {r.groups.map((g) => (
            <div key={g.title}>
              <h3 className="label">{g.title}</h3>
              <ul>
                {g.items.map(([q, u, name]) => {
                  const id = g.title + name
                  return (
                    <li key={id}>
                      <label className={got[id] ? 'got' : ''}>
                        <input type="checkbox" checked={!!got[id]} onChange={() => setGot((x) => ({ ...x, [id]: !x[id] }))} />
                        <span className="qty">{fmtQty(q * k)} {u}</span> {name}
                      </label>
                    </li>
                  )
                })}
              </ul>
            </div>
          ))}
        </div>
        <div className="steps">
          <div className="steps-top"><h3 className="label">Method</h3><span className="label">{doneSteps}/{r.steps.length} done</span></div>
          <ol>
            {r.steps.map((s, i) => (
              <li key={i} className={step[i] ? 'done' : ''} onClick={() => setStep((x) => ({ ...x, [i]: !x[i] }))}>
                <span className="sn">{step[i] ? '✓' : i + 1}</span>
                <p>{s}</p>
              </li>
            ))}
          </ol>
          <p className="hint">Tap a step to tick it off while you cook.</p>
        </div>
      </div>
    </motion.article>
  )
}

function Recipes() {
  const [cur, setCur] = useState(RECIPES[0].id)
  const r = RECIPES.find((x) => x.id === cur)
  return (
    <Layout kicker="Recipes" title="Food that tastes like" accent="home." intro="How I make the classics. Quantities are a starting point. Nepali cooking is mostly by feel, so taste as you go.">
      <div className="tabs" role="tablist">
        {RECIPES.map((x) => (
          <button key={x.id} role="tab" aria-selected={cur === x.id} className={cur === x.id ? 'tab on' : 'tab'} onClick={() => setCur(x.id)}>
            {cur === x.id && <motion.span layoutId="tab-hl" className="tab-hl" transition={{ type: 'spring', stiffness: 400, damping: 32 }} />}
            <span>{x.name}</span>
          </button>
        ))}
      </div>
      <AnimatePresence mode="wait"><Recipe key={r.id} r={r} /></AnimatePresence>
    </Layout>
  )
}

ReactDOM.createRoot(document.getElementById('root')).render(<React.StrictMode><Recipes /></React.StrictMode>)
