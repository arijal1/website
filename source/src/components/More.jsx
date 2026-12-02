import { useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { bucket, chatWebhook, labelSide, me, places, playlist, supa, story } from '../data'
import { LAND } from '../land'
import { Reveal } from './Story'
import { burst } from './Extras'

const ease = [0.65, 0, 0.15, 1]

/* ---------- tiny Supabase REST helper ---------- */
const H = { apikey: supa.key, Authorization: `Bearer ${supa.key}`, 'Content-Type': 'application/json' }
async function sb(path, opts = {}) {
  const r = await fetch(`${supa.url}/rest/v1/${path}`, { ...opts, headers: { ...H, ...(opts.headers || {}) } })
  if (!r.ok) throw new Error((await r.text()) || r.statusText)
  const t = await r.text()
  return t ? JSON.parse(t) : null
}

/* ================= BUCKET LIST ================= */
export function BucketList() {
  const done = bucket.filter((b) => b.done).length
  return (
    <section className="section bucket" id="bucket">
      <div className="bucket-grid">
        <Reveal>
          <span className="label">Bucket list</span>
          <h2 className="section-head">Things I want<br />to <em>tick off.</em></h2>
          <p className="bucket-sub">{done} done, {bucket.length - done} to go. Some big, some small, all real.</p>
          <div className="bucket-meter" aria-hidden>
            <motion.span initial={{ width: 0 }} whileInView={{ width: `${(done / bucket.length) * 100}%` }} viewport={{ once: true }} transition={{ duration: 1.4, ease }} />
          </div>
        </Reveal>
        <ul className="bucket-list">
          {bucket.map((b, i) => (
            <motion.li
              key={b.text}
              className={b.done ? 'done' : ''}
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.6, delay: i * 0.05, ease }}
            >
              <span className="bx" aria-hidden>
                {b.done && (
                  <motion.svg viewBox="0 0 24 24" width="18" height="18">
                    <motion.path d="M4 12.5 L10 18 L20 6" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"
                      initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.4 + i * 0.05 }} />
                  </motion.svg>
                )}
              </span>
              <span className="bt">
                {b.done ? (
                  <motion.span className="strike-text" initial={{ backgroundSize: '0% 2px' }} whileInView={{ backgroundSize: '100% 2px' }}
                    viewport={{ once: true }} transition={{ duration: 0.7, delay: 0.7 + i * 0.05, ease }}>{b.text}</motion.span>
                ) : b.text}
              </span>
              <span className="sr-only">{b.done ? '(done)' : '(not yet)'}</span>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  )
}

/* ================= PLACES MAP ================= */
const LON0 = 62, LON1 = 158, LAT0 = 40, LAT1 = -44
const W = 1000, HGT = (W * (LAT0 - LAT1)) / (LON1 - LON0)
const px = (lon) => ((lon - LON0) / (LON1 - LON0)) * W
const py = (lat) => ((LAT0 - lat) / (LAT0 - LAT1)) * HGT
const LAND_PATH = LAND.map(([lon, lat]) => `M${px(lon).toFixed(1)} ${py(lat).toFixed(1)}h0`).join('')

export function PlacesMap() {
  const regions = useMemo(() => {
    const m = {}
    places.forEach((p) => { (m[p.region] = m[p.region] || []).push(p) })
    return Object.entries(m).map(([name, list]) => ({
      name, list,
      x: px(list.reduce((s, p) => s + p.lon, 0) / list.length),
      y: py(list.reduce((s, p) => s + p.lat, 0) / list.length),
    }))
  }, [])
  const [sel, setSel] = useState(regions[0]?.name)
  const cur = regions.find((r) => r.name === sel)

  return (
    <section className="section places" id="places">
      <Reveal>
        <span className="label">Places</span>
        <h2 className="section-head">Pins on <em>the map.</em></h2>
        <p className="places-sub">{new Set(places.map((p) => p.region)).size} countries so far, and every Australian state and territory except the Northern Territory. Tap a pin.</p>
      </Reveal>
      <div className="places-grid">
        <div className="map-wrap">
          <svg viewBox={`0 0 ${W} ${HGT}`} className="dotmap" role="img" aria-label="Map of Asia and Australia with pins for Nepal and Sydney">
            <path d={LAND_PATH} className="land" strokeWidth="6.2" strokeLinecap="round" fill="none" />
            {regions.filter((r) => r.name !== 'Nepal').map((r, i) => {
              const n = regions.find((x) => x.name === 'Nepal')
              if (!n) return null
              return (
              <motion.path key={r.name}
                d={`M${n.x} ${n.y} Q ${(n.x + r.x) / 2 + 60} ${(n.y + r.y) / 2 - 90} ${r.x} ${r.y}`}
                fill="none" className="map-arc" strokeWidth="2" strokeDasharray="4 8"
                initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }} transition={{ duration: 1.6, delay: i * 0.25, ease: 'easeInOut' }}
              />
              )
            })}
            {regions.map((r) => (
              <g key={r.name} className="pin" onClick={() => setSel(r.name)} role="button" tabIndex={0}
                onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') setSel(r.name) }} aria-label={`Show ${r.name}`}>
                <motion.circle cx={r.x} cy={r.y} r="14" className="pin-pulse" style={{ originX: `${r.x}px`, originY: `${r.y}px` }} animate={{ scale: [0.85, 2.1], opacity: [0.6, 0] }} transition={{ repeat: Infinity, duration: 2 }} />
                <motion.circle cx={r.x} cy={r.y} r="11" animate={{ scale: sel === r.name ? 1.3 : 1 }} style={{ originX: `${r.x}px`, originY: `${r.y}px` }}
                  className={sel === r.name ? 'pin-dot on' : 'pin-dot'} />
                <text
                  x={labelSide[r.name] === 'left' ? r.x - 20 : labelSide[r.name] === 'below' ? r.x : r.x + 20}
                  y={labelSide[r.name] === 'below' ? r.y + 36 : r.y + 6}
                  textAnchor={labelSide[r.name] === 'left' ? 'end' : labelSide[r.name] === 'below' ? 'middle' : 'start'}
                  className="pin-label"
                >{r.name.toUpperCase()}</text>
              </g>
            ))}
          </svg>
        </div>
        <div className="place-card">
          <AnimatePresence mode="wait">
            {cur && (
              <motion.div key={cur.name} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.35, ease }}>
                <span className="label">{cur.name === 'Australia' ? `${cur.list.length} of 8 states & territories` : cur.list.length > 1 ? `${cur.list.length} places` : 'Been there'}</span>
                <h3>{cur.name}</h3>
                <ul>
                  {cur.list.map((p) => (
                    <li key={p.name + p.note}><b>{p.name}</b>{p.note && <span>{p.note}</span>}</li>
                  ))}
                </ul>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}

/* ================= GUESTBOOK ================= */
function ago(iso) {
  const s = (Date.now() - new Date(iso).getTime()) / 1000
  if (s < 60) return 'just now'
  if (s < 3600) return `${Math.floor(s / 60)} min ago`
  if (s < 86400) return `${Math.floor(s / 3600)} h ago`
  return new Date(iso).toLocaleDateString('en-AU', { day: 'numeric', month: 'short', year: 'numeric' })
}

export function Guestbook() {
  const [notes, setNotes] = useState([])
  const [state, setState] = useState('loading') // loading | ready | offline
  const [form, setForm] = useState({ name: '', place: '', message: '', site: '' })
  const [msg, setMsg] = useState('')
  const [sending, setSending] = useState(false)

  useEffect(() => {
    sb('anuprijal_guestbook?select=id,name,place,message,created_at&order=created_at.desc&limit=60')
      .then((d) => { setNotes(d || []); setState('ready') })
      .catch(() => setState('offline'))
  }, [])

  const submit = async (e) => {
    e.preventDefault()
    if (form.site) return // honeypot
    const name = form.name.trim(), message = form.message.trim(), place = form.place.trim()
    if (!name || message.length < 2) { setMsg('Add your name and a short note.'); return }
    if (/https?:\/\/|www\./i.test(message)) { setMsg('No links please, just words.'); return }
    try {
      const last = Number(localStorage.getItem('ar-gb') || 0)
      if (Date.now() - last < 60000) { setMsg('Give it a minute before signing again.'); return }
    } catch { /* ignore */ }
    setSending(true); setMsg('')
    try {
      const row = await sb('anuprijal_guestbook?select=id,name,place,message,created_at', {
        method: 'POST', headers: { Prefer: 'return=representation' },
        body: JSON.stringify({ name, message, place: place || null }),
      })
      setNotes((n) => [...(row || []), ...n])
      setForm({ name: '', place: '', message: '', site: '' })
      setMsg('Signed. Dhanyabad!')
      try { localStorage.setItem('ar-gb', String(Date.now())) } catch { /* ignore */ }
    } catch (err) {
      setMsg(String(err.message).includes('busy') ? 'Lots of notes right now. Try again in a few minutes.' : "Couldn't save that. Try again in a moment.")
    }
    setSending(false)
  }

  return (
    <section className="section guestbook" id="guestbook">
      <Reveal>
        <span className="label">Guestbook</span>
        <h2 className="section-head">Leave a <em>namaste.</em></h2>
        <p className="gb-sub">Say hi, tell me where you're reading from, recommend a hike. It shows up below for everyone.</p>
      </Reveal>
      <div className="gb-grid">
        <form className="gb-form" onSubmit={submit}>
          <label>Your name<input value={form.name} maxLength={40} onChange={(e) => setForm({ ...form, name: e.target.value })} autoComplete="given-name" /></label>
          <label>Where from <small>(optional)</small><input value={form.place} maxLength={40} onChange={(e) => setForm({ ...form, place: e.target.value })} placeholder="Pokhara, Parramatta, the moon…" /></label>
          <label>Your note<textarea value={form.message} maxLength={280} rows={3} onChange={(e) => setForm({ ...form, message: e.target.value })} /></label>
          <input className="hp" tabIndex={-1} autoComplete="off" value={form.site} onChange={(e) => setForm({ ...form, site: e.target.value })} aria-hidden />
          <div className="gb-row">
            <span className="gb-count label">{form.message.length}/280</span>
            <motion.button type="submit" className="gb-btn" disabled={sending || state === 'offline'} whileTap={{ scale: 0.95 }}>
              {sending ? 'Signing…' : 'Sign the guestbook'}
            </motion.button>
          </div>
          <p className="gb-msg" role="status">{state === 'offline' ? 'The guestbook opens very soon.' : msg}</p>
        </form>
        <div className="gb-wall">
          {state === 'loading' && <p className="gb-empty">Loading notes…</p>}
          {state !== 'loading' && notes.length === 0 && <p className="gb-empty">No notes yet. Be the first one.</p>}
          <AnimatePresence initial={false}>
            {notes.map((n, i) => (
              <motion.figure
                key={n.id}
                className="note"
                layout
                initial={{ opacity: 0, scale: 0.8, rotate: -6 }}
                animate={{ opacity: 1, scale: 1, rotate: ((n.id * 37) % 7) - 3 }}
                transition={{ type: 'spring', stiffness: 220, damping: 18, delay: Math.min(i, 8) * 0.04 }}
                style={{ '--tint': ['#fff3c4', '#ffd9cc', '#d8ecdf', '#d9e6f5'][n.id % 4] }}
              >
                <blockquote>{n.message}</blockquote>
                <figcaption><b>{n.name}</b>{n.place ? ` · ${n.place}` : ''}<span>{ago(n.created_at)}</span></figcaption>
              </motion.figure>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}

/* ================= LIKE BUTTON ================= */
export function LikeButton() {
  const [total, setTotal] = useState(null)
  const [mine, setMine] = useState(() => { try { return Number(localStorage.getItem('ar-likes') || 0) } catch { return 0 } })
  const [pops, setPops] = useState([])
  const MAX = 10

  useEffect(() => {
    sb('anuprijal_likes?select=total&id=eq.1').then((d) => setTotal(d?.[0]?.total ?? 0)).catch(() => setTotal(null))
  }, [])

  const like = async (e) => {
    const id = Date.now()
    setPops((p) => [...p, id]); setTimeout(() => setPops((p) => p.filter((x) => x !== id)), 900)
    if (mine >= MAX) return
    const n = mine + 1
    setMine(n); try { localStorage.setItem('ar-likes', String(n)) } catch { /* ignore */ }
    if (n === MAX) burst(e.clientX, e.clientY)
    setTotal((t) => (t == null ? t : t + 1))
    try {
      const r = await fetch(`${supa.url}/rest/v1/rpc/anuprijal_like`, { method: 'POST', headers: H, body: '{}' })
      if (r.ok) setTotal(Number(await r.text()))
    } catch { /* offline */ }
  }

  return (
    <div className="like">
      <motion.button className="like-btn" onClick={like} whileTap={{ scale: 0.85 }} aria-label="Send a namaste">
        <motion.svg viewBox="0 0 32 30" width="30" height="28" key={mine} initial={{ scale: 0.7 }} animate={{ scale: 1 }} transition={{ type: 'spring', stiffness: 500, damping: 10 }}>
          <path d="M16 28 C 6 20, 1 14, 1 8.5 C 1 4.4 4.2 1.5 8 1.5 C 11 1.5 13.6 3.3 16 6 C 18.4 3.3 21 1.5 24 1.5 C 27.8 1.5 31 4.4 31 8.5 C 31 14 26 20 16 28 Z"
            fill={mine > 0 ? '#c73e1d' : 'none'} stroke="currentColor" strokeWidth="2" />
        </motion.svg>
        <AnimatePresence>
          {pops.map((p) => (
            <motion.span key={p} className="like-pop" initial={{ y: 0, opacity: 1 }} animate={{ y: -46, opacity: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.9 }}>+1</motion.span>
          ))}
        </AnimatePresence>
      </motion.button>
      <div>
        <b className="like-total">{total == null ? 'Send a namaste' : `${total.toLocaleString()} namastes`}</b>
        <span className="label">{mine >= MAX ? "That's plenty. Thank you!" : mine > 0 ? `You've sent ${mine}` : 'Tap the heart if you liked the site'}</span>
      </div>
    </div>
  )
}

/* ================= MORE (subpages + playlist) ================= */
const PAGES = [
  { href: 'now.html', title: 'Now', text: "What I'm up to this month.", c: '#e9a23b' },
  { href: 'recipes.html', title: 'Recipes', text: 'Momo, dal bhat and other things I cook.', c: '#c73e1d' },
  { href: 'uses.html', title: 'Uses', text: 'My kit: hiking, coffee, football, home lab.', c: '#23453a' },
]

export function MoreOfMe() {
  return (
    <section className="section more" id="more">
      <Reveal>
        <span className="label">More of me</span>
        <h2 className="section-head">Keep <em>wandering.</em></h2>
      </Reveal>
      <div className="more-grid">
        {PAGES.map((p, i) => (
          <motion.a key={p.href} href={p.href} className="more-card" style={{ '--c': p.c }}
            initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            whileHover={{ y: -8, rotate: i % 2 ? 1.5 : -1.5 }} transition={{ type: 'spring', stiffness: 200, damping: 18, delay: i * 0.08 }}>
            <span className="more-title">{p.title}</span>
            <span>{p.text}</span>
            <span className="more-arrow" aria-hidden>↗</span>
          </motion.a>
        ))}
      </div>
      {playlist && (
        <Reveal>
          <div className="playlist">
            <span className="label">On repeat</span>
            <iframe
              title="Spotify playlist"
              src={playlist.replace('open.spotify.com/', 'open.spotify.com/embed/')}
              width="100%" height="352" loading="lazy" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
            />
          </div>
        </Reveal>
      )}
      <Reveal><LikeButton /></Reveal>
    </section>
  )
}

/* ================= ASK ANUP (chat) ================= */
const INTENTS = [
  { k: ['where', 'from', 'born', 'village', 'nepal', 'grow'], a: () => "I was born in Sankarpokhari, a village in Kusma, Parbat, Nepal. No roads, no electricity, two hours' walk to the nearest city. Moved to Kusma at five, then Chitwan for school, then Sydney." },
  { k: ['live', 'sydney', 'based', 'now'], a: () => "I live in Sydney. It's home number two." },
  { k: ['messi', 'goat', 'football', 'soccer', 'argentina'], a: () => "Messi is the greatest. No debate. I play and watch football whenever I can, and Qatar 2022 still makes me emotional." },
  { k: ['cricket', 'nepal team'], a: () => "Massive Nepal cricket fan. I'll stay up for any Nepal match, whatever time it is in Sydney." },
  { k: ['hike', 'hiking', 'trail', 'walk', 'trek'], a: () => "Hiking is my reset button. Weekend trails around Sydney, and Everest Base Camp is on the bucket list." },
  { k: ['cook', 'food', 'momo', 'dal', 'recipe', 'eat', 'dish'], a: () => "I cook mostly by feel. Momo and dal bhat are the classics. My recipes page has how I make them: anuprijal.com/recipes" },
  { k: ['coffee', 'espresso'], a: () => "Espresso, every day. 18 g in, 36 g out, about 28 seconds." },
  { k: ['hideout', 'travel', 'visit'], a: () => "Hideout Nepal is a travel platform I built so more people find the places I grew up loving: hideoutnepal.com" },
  { k: ['dad', 'father', 'family', 'gurkha'], a: () => "My dad served as a Gurkha in the Indian Army. He was our stepping stone." },
  { k: ['contact', 'email', 'reach', 'message', 'linkedin'], a: () => `Easiest is email: ${me.email}. Or sign the guestbook on the homepage.` },
  { k: ['work', 'job', 'career', 'do you do'], a: () => `I work in IT in Sydney. The story section has the path: ${story.slice(-1)[0]?.place || ''}.` },
  { k: ['hello', 'hi', 'hey', 'namaste'], a: () => 'Namaste! Good to have you here.' },
]
function answer(q) {
  const t = q.toLowerCase()
  let best = null, score = 0
  INTENTS.forEach((it) => { const s = it.k.filter((k) => t.includes(k)).length; if (s > score) { score = s; best = it } })
  return best ? best.a() : "Good question. I don't have an answer for that one here. Email me and I'll reply myself: " + me.email
}

export function AskAnup() {
  const [open, setOpen] = useState(false)
  const [msgs, setMsgs] = useState([{ from: 'bot', text: 'Namaste! What would you like to know?' }])
  const [q, setQ] = useState('')
  const [typing, setTyping] = useState(false)
  const body = useRef(null)
  const sid = useRef(Math.random().toString(36).slice(2))

  useEffect(() => { body.current?.scrollTo({ top: 1e6, behavior: 'smooth' }) }, [msgs, typing])

  const send = async (text) => {
    const m = (text ?? q).trim()
    if (!m) return
    setQ(''); setMsgs((x) => [...x, { from: 'me', text: m }]); setTyping(true)
    let reply = answer(m)
    if (chatWebhook.startsWith('https://')) {
      try {
        const r = await fetch(chatWebhook, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ sessionId: sid.current, action: 'sendMessage', chatInput: m }) })
        const raw = await r.text()
        try { const j = JSON.parse(raw); reply = j.output || j.text || j.message || raw } catch { reply = raw || reply }
      } catch { /* fall back to built-in */ }
    } else {
      await new Promise((r) => setTimeout(r, 650))
    }
    setTyping(false); setMsgs((x) => [...x, { from: 'bot', text: reply }])
  }

  return (
    <>
      <motion.button className="ask-fab" onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-label={open ? "Close chat" : "Ask me"}
        initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 2, type: 'spring', stiffness: 260, damping: 16 }} whileHover={{ y: -3 }}>
        {open ? '×' : 'Ask me'}
      </motion.button>
      <AnimatePresence>
        {open && (
          <motion.div className="ask" role="dialog" aria-label="Ask Anup"
            initial={{ opacity: 0, y: 30, scale: 0.95 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 20, scale: 0.96 }}
            transition={{ type: 'spring', stiffness: 300, damping: 26 }}>
            <div className="ask-head">
              <img src="anup-hike-400.webp" alt="" width="38" height="38" />
              <div><b>Ask Anup</b><span className="label">usually replies instantly</span></div>
            </div>
            <div className="ask-body" ref={body}>
              {msgs.map((m, i) => (
                <motion.p key={i} className={`bubble ${m.from}`} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}>{m.text}</motion.p>
              ))}
              {typing && <p className="bubble bot typing"><i /><i /><i /></p>}
            </div>
            <div className="ask-chips">
              {['Where are you from?', 'Messi or Ronaldo?', "What's your best dish?"].map((c) => (
                <button key={c} onClick={() => send(c)}>{c}</button>
              ))}
            </div>
            <form className="ask-form" onSubmit={(e) => { e.preventDefault(); send() }}>
              <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Type a question…" aria-label="Your question" />
              <button type="submit" aria-label="Send">→</button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

