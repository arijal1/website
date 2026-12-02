import { useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { links, me } from '../data'
import { burst } from './Extras'

const go = (id) => {
  const el = document.getElementById(id)
  if (!el) return
  if (window.__lenis) window.__lenis.scrollTo(el, { offset: -10 })
  else el.scrollIntoView({ behavior: 'smooth' })
}
const toTop = () => (window.__lenis ? window.__lenis.scrollTo(0) : window.scrollTo({ top: 0, behavior: 'smooth' }))

export function openPalette() {
  window.dispatchEvent(new Event('ar-palette'))
}

export default function Palette() {
  const [open, setOpen] = useState(false)
  const [q, setQ] = useState('')
  const [sel, setSel] = useState(0)
  const [note, setNote] = useState('')
  const input = useRef(null)

  const actions = useMemo(() => {
    const social = links.filter((l) => !l.url.startsWith('mailto')).map((l) => ({
      group: 'Elsewhere', label: `Open ${l.name}`, hint: l.handle, run: () => window.open(l.url, '_blank', 'noopener'),
    }))
    return [
      { group: 'Go to', label: 'Top', hint: 'Namaste', run: toTop },
      { group: 'Go to', label: 'My story', hint: 'Nepal to Sydney', run: () => go('story') },
      { group: 'Go to', label: 'Things I love', hint: 'Hikes, football, food', run: () => go('loves') },
      { group: 'Go to', label: 'Moments', hint: 'Photo wall', run: () => go('moments') },
      { group: 'Go to', label: 'Messi', hint: 'The GOAT', run: () => go('leo') },
      { group: 'Go to', label: 'Nepal', hint: 'Cricket, sport, Hideout Nepal', run: () => go('nepal') },
      { group: 'Go to', label: 'Say hi', hint: 'Contact', run: () => go('contact') },
      {
        group: 'Do', label: 'Copy my email', hint: me.email, keep: true,
        run: async () => {
          try { await navigator.clipboard.writeText(me.email); setNote('Email copied') } catch { setNote(me.email) }
        },
      },
      { group: 'Do', label: 'Celebrate like Messi', hint: 'Confetti', run: () => burst(undefined, undefined, 'Vamos, Leo!') },
      ...social,
    ]
  }, [])

  const list = actions.filter((a) => (a.label + ' ' + a.hint + ' ' + a.group).toLowerCase().includes(q.toLowerCase()))

  useEffect(() => {
    const key = (e) => {
      const typing = /input|textarea/i.test(e.target.tagName)
      if ((e.key === 'k' && (e.metaKey || e.ctrlKey)) || (e.key === '/' && !typing)) {
        e.preventDefault(); setOpen((o) => !o)
      } else if (e.key === 'Escape') setOpen(false)
    }
    const ext = () => setOpen(true)
    window.addEventListener('keydown', key)
    window.addEventListener('ar-palette', ext)
    return () => { window.removeEventListener('keydown', key); window.removeEventListener('ar-palette', ext) }
  }, [])

  useEffect(() => {
    if (open) { setQ(''); setSel(0); setNote(''); setTimeout(() => input.current?.focus(), 30) }
  }, [open])

  const run = (a) => {
    if (!a) return
    a.run()
    if (!a.keep) setOpen(false)
  }

  const onKey = (e) => {
    if (e.key === 'ArrowDown') { e.preventDefault(); setSel((s) => Math.min(s + 1, list.length - 1)) }
    if (e.key === 'ArrowUp') { e.preventDefault(); setSel((s) => Math.max(s - 1, 0)) }
    if (e.key === 'Enter') run(list[sel])
  }

  let lastGroup = ''
  return (
    <AnimatePresence>
      {open && (
        <motion.div className="palette-veil" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setOpen(false)}>
          <motion.div
            className="palette"
            role="dialog"
            aria-label="Quick menu"
            onClick={(e) => e.stopPropagation()}
            initial={{ y: -20, scale: 0.97, opacity: 0 }}
            animate={{ y: 0, scale: 1, opacity: 1 }}
            exit={{ y: -10, scale: 0.98, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 400, damping: 30 }}
          >
            <div className="palette-search">
              <span aria-hidden>⌕</span>
              <input
                ref={input}
                value={q}
                onChange={(e) => { setQ(e.target.value); setSel(0) }}
                onKeyDown={onKey}
                placeholder="Where to? Try 'Messi' or 'email'"
              />
              <kbd>esc</kbd>
            </div>
            <ul className="palette-list">
              {list.length === 0 && <li className="palette-empty">Nothing for “{q}”. Try “Nepal”.</li>}
              {list.map((a, i) => {
                const head = a.group !== lastGroup
                lastGroup = a.group
                return (
                  <li key={a.label}>
                    {head && <span className="palette-group label">{a.group}</span>}
                    <button
                      className={i === sel ? 'palette-item on' : 'palette-item'}
                      onMouseEnter={() => setSel(i)}
                      onClick={() => run(a)}
                    >
                      {i === sel && <motion.span layoutId="palette-hl" className="palette-hl" transition={{ type: 'spring', stiffness: 500, damping: 35 }} />}
                      <span className="pi-label">{a.label}</span>
                      <span className="pi-hint">{a.hint}</span>
                    </button>
                  </li>
                )
              })}
            </ul>
            <div className="palette-foot label">
              <span>{note || '↑↓ to move · enter to go'}</span>
              <span>anuprijal.com</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
