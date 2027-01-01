import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { config } from './config'
import { sfx, setMuted } from './lib/sound'
import { TOTAL, useStore } from './lib/store'
import Desk, { type Item } from './components/Desk'
import Book from './components/Book'
import Camera from './components/Camera'
import Music from './components/Music'
import { Board, Calendar, Tray } from './components/Extras'
import { Modal, Piece } from './components/ui'
import { Defs, Butterfly } from './components/art'

export default function App() {
  const phone = window.matchMedia('(max-width: 820px) and (pointer: coarse)').matches
  const [stage, setStage] = useState<'phone' | 'lock' | 'desk'>(phone ? 'phone' : 'lock')
  const [open, setOpen] = useState<Item | null>(null)
  const { muted, toggleMute, toast, found } = useStore()
  const [show, setShow] = useState(false)
  useEffect(() => { setMuted(muted) }, [muted])
  useEffect(() => {
    if (Date.now() - toast > 1000) return
    setShow(true)
    const t = setTimeout(() => setShow(false), 2600)
    return () => clearTimeout(t)
  }, [toast])
  const close = () => { sfx('click'); setOpen(null) }

  return (
    <>
      <Defs />
      {stage === 'phone' && <Phone next={() => { sfx('pop'); setStage('lock') }} />}
      {stage === 'lock' && <Lock done={() => setStage('desk')} />}
      {stage === 'desk' && <Desk onOpen={setOpen} />}
      <AnimatePresence>
        {open === 'book' && <Book key="book" close={close} />}
        {open === 'camera' && <Modal key="cam" close={close}><Camera /></Modal>}
        {open === 'music' && <Modal key="music" close={close}><Music /></Modal>}
        {open === 'calendar' && <Modal key="cal" close={close}><Calendar /></Modal>}
        {open === 'board' && <Modal key="board" close={close}><Board /></Modal>}
        {open === 'tray' && <Modal key="tray" close={close}><Tray /></Modal>}
      </AnimatePresence>
      <button className="mute" onClick={toggleMute} aria-label="Suara">{muted ? '🔇' : '🔊'}</button>
      <AnimatePresence>
        {show && (
          <motion.div className="toast" initial={{ y: -80, x: '-50%' }} animate={{ y: 0, x: '-50%' }} exit={{ y: -80, x: '-50%' }}>
            <Piece /> {found.length === TOTAL ? 'Semua kepingan terkumpul! Cek papan di dinding ✨' : `Kepingan ditemukan! ${found.length}/${TOTAL}`}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

function Phone({ next }: { next: () => void }) {
  const [copied, setCopied] = useState(false)
  return (
    <div className="screen">
      <motion.div className="card" initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}>
        <div className="big">💻</div>
        <h2>Lebih seru dibuka di laptop</h2>
        <p>Salin link-nya, lalu kirim ke dirimu sendiri.</p>
        <button className="btn" onClick={async () => { sfx('pop'); try { await navigator.clipboard.writeText(location.href); setCopied(true) } catch { prompt('Salin link ini:', location.href) } }}>
          {copied ? 'Tersalin ✓' : 'Salin link'}
        </button>
        <button className="linkbtn" onClick={next}>Tetap buka di HP</button>
      </motion.div>
    </div>
  )
}

function Lock({ done }: { done: () => void }) {
  const [code, setCode] = useState('')
  const [bad, setBad] = useState(0)
  const len = config.password.length
  const press = (d: string) => {
    sfx('click')
    if (d === '⌫') return setCode((c) => c.slice(0, -1))
    const next = (code + d).slice(0, len)
    setCode(next)
    if (next.length < len) return
    if (next === config.password) { sfx('sparkle'); setTimeout(done, 450) }
    else setTimeout(() => { sfx('wrong'); setBad((b) => b + 1); setCode('') }, 250)
  }
  useEffect(() => {
    const k = (e: KeyboardEvent) => { if (/^\d$/.test(e.key)) press(e.key); else if (e.key === 'Backspace') press('⌫') }
    addEventListener('keydown', k)
    return () => removeEventListener('keydown', k)
  })
  return (
    <div className="screen">
      <motion.div className="card lockcard" key={bad} animate={bad ? { x: [0, -14, 14, -8, 8, 0] } : {}}>
        <div className="porthole lockhole"><img src="art/day.webp" alt="" /><motion.svg viewBox="-52 -42 104 80" className="cut" animate={{ y: [-5, 5, -5] }} transition={{ repeat: Infinity, duration: 3 }}><Butterfly /></motion.svg></div>
        <h2>Buku rahasia untuk {config.nama}</h2>
        <p>{config.petunjukPassword}</p>
        <div className="dots">{Array.from({ length: len }, (_, i) => <span key={i} className={i < code.length ? 'on' : ''} />)}</div>
        <div className="keys">
          {['1', '2', '3', '4', '5', '6', '7', '8', '9', '', '0', '⌫'].map((d, i) =>
            d ? <motion.button whileTap={{ scale: 0.85 }} key={i} onClick={() => press(d)}>{d}</motion.button> : <span key={i} />)}
        </div>
      </motion.div>
    </div>
  )
}
