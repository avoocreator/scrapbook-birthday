import { useEffect, useState, type ReactNode } from 'react'
import { motion } from 'motion/react'
import { config } from '../config'
import { sfx } from '../lib/sound'
import { Hidden } from './ui'
import { Butterfly } from './art'

const Deco = () => <svg className="deco" viewBox="-50 -40 100 70"><Butterfly c="#bfe3f7" /></svg>
const H = ({ children }: { children: ReactNode }) => <h3><span>{children}</span></h3>

function Reasons() {
  const [n, set] = useState(0)
  return (<><H>Alasan aku senang kenal kamu</H>
    <ol>{config.alasan.slice(0, n).map((a) => <motion.li key={a} initial={{ x: -30, opacity: 0 }} animate={{ x: 0, opacity: 1 }}>{a}</motion.li>)}</ol>
    {n < config.alasan.length && <button className="btn" onClick={() => { sfx('pop'); set(n + 1) }}>Buka satu lagi</button>}</>)
}
function Quests() {
  const [done, set] = useState<string[]>([])
  return (<><H>Quest hari ulang tahun</H>
    {config.quest.map((q) => <button key={q} className={`quest ${done.includes(q) ? 'done' : ''}`}
      onClick={() => { sfx('pop'); set(done.includes(q) ? done.filter((d) => d !== q) : [...done, q]) }}><i>{done.includes(q) ? '✔' : ''}</i>{q}</button>)}
    {done.length === config.quest.length && <p className="center">Semua quest selesai! 🎉</p>}</>)
}
function Peel() {
  return (<div className="peel-zone"><Hidden id="book" className="under" />
    <motion.div className="sticker" drag dragMomentum={false} whileDrag={{ scale: 1.12, rotate: 8 }} onDragStart={() => sfx('pop')}>🐰<small>geser aku</small></motion.div></div>)
}
function Ending() {
  const [party, set] = useState(0)
  return (<><H>Satu lagi…</H><p>{config.penutup}</p>
    <button className="btn" onClick={() => { sfx('win'); set(party + 1) }}>Tiup lilinnya 🎂</button>
    {party > 0 && <div className="confetti" key={party}>{Array.from({ length: 36 }, (_, i) =>
      <motion.i key={i} style={{ left: `${(i * 37) % 100}%`, background: ['#8fd0f2', '#ffc94d', '#f6b8c6', '#a8cf7a'][i % 4] }}
        initial={{ y: -20, opacity: 1 }} animate={{ y: 420, rotate: 500, opacity: 0 }} transition={{ duration: 1.8 + (i % 5) * 0.3, delay: (i % 7) * 0.08 }} />)}</div>}</>)
}

const f = config.favorit
const Fav = ({ t, items }: { t: string; items: string[] }) => (<div className="fav"><b>{t}</b><div>{items.map((i, k) =>
  <motion.span key={i} whileHover={{ scale: 1.15, rotate: 0 }} onHoverStart={() => sfx('click')} style={{ rotate: k % 2 ? 4 : -4 }}>{i}</motion.span>)}</div></div>)

const pages: ReactNode[] = [
  <div className="cover"><h1>Buku Kecil<br />untuk {config.nama}</h1><p>29 Januari</p><svg viewBox="-50 -40 100 70" width="160"><Butterfly /></svg><p>klik ▶ untuk membuka</p></div>,
  <><H>Untuk kamu</H>{config.ucapan.map((u) => <p key={u}>{u}</p>)}<Deco /></>,
  <><H>Tentang kamu</H>{config.tentangKamu.map((u, i) => <p className="note" style={{ rotate: `${i % 2 ? 1.5 : -1.5}deg` }} key={u}>{u}</p>)}</>,
  <><H>Favoritmu (1)</H><Fav t="Hewan" items={f.hewan} /><Fav t="Warna" items={f.warna} /><Fav t="Rasa" items={f.rasa} /></>,
  <><H>Favoritmu (2)</H><Fav t="Karakter" items={f.karakter} /><Peel /></>,
  <><H>Achievement unlocked</H>{config.pencapaian.map((a) => <motion.div className="ach" key={a.judul} whileHover={{ x: 8 }}><span>🏆 {a.judul}</span><b>{a.nilai}</b></motion.div>)}<Deco /></>,
  <Reasons />,
  <Quests />,
  <Ending />,
  <div className="cover"><p>Tamat…</p><h1>atau belum?</h1><p>Cek papan kepingan di dinding 🧩</p></div>,
]

export default function Book({ close }: { close: () => void }) {
  const wide = () => innerWidth > 820
  const [two, setTwo] = useState(wide)
  const [p, setP] = useState(0) // halaman (mode 1) atau lembar terbalik (mode 2)
  useEffect(() => { const r = () => { setTwo(wide()); setP(0) }; addEventListener('resize', r); return () => removeEventListener('resize', r) }, [])
  const max = two ? pages.length / 2 : pages.length - 1
  const go = (d: number) => { const n = p + d; if (n < 0 || n > max) return; sfx('page'); setP(n) }
  useEffect(() => {
    const k = (e: KeyboardEvent) => { if (e.key === 'ArrowRight') go(1); if (e.key === 'ArrowLeft') go(-1); if (e.key === 'Escape') close() }
    addEventListener('keydown', k); return () => removeEventListener('keydown', k)
  })
  return (
    <motion.div className="overlay" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <button className="x fixed-x" onClick={close} aria-label="Tutup">✕</button>
      {two ? (
        <motion.div className="book" initial={{ scale: 0.5, rotate: -8 }} animate={{ scale: 1, rotate: 0, x: p === 0 ? '-25%' : p === max ? '25%' : '0%' }} exit={{ scale: 0.6 }}
          transition={{ type: 'spring', stiffness: 120, damping: 18 }}>
          {Array.from({ length: max }, (_, i) => {
            const flipped = i < p
            const near = i >= p - 2 && i <= p + 1
            return (
              <div key={i} className="leaf" style={{ transform: `rotateY(${flipped ? -180 : 0}deg)`, zIndex: flipped ? i : max - i }}>
                {[0, 1].map((side) => {
                  const visible = side === 0 ? i === p : i === p - 1
                  return <div key={side} className={`page ${side ? 'back' : 'front'} ${i * 2 + side === 0 || i * 2 + side === pages.length - 1 ? 'hard' : ''}`} style={{ pointerEvents: visible ? 'auto' : 'none' }}>
                    {near && pages[i * 2 + side]}
                  </div>
                })}
              </div>
            )
          })}
        </motion.div>
      ) : (
        <div className="single">
          <motion.div key={p} className={`page ${p === 0 || p === pages.length - 1 ? 'hard' : ''}`} initial={{ rotateY: 70, opacity: 0 }} animate={{ rotateY: 0, opacity: 1 }}>{pages[p]}</motion.div>
        </div>
      )}
      <div className="nav"><button className="btn" disabled={p === 0} onClick={() => go(-1)}>◀</button><button className="btn" disabled={p === max} onClick={() => go(1)}>▶</button></div>
    </motion.div>
  )
}
