import { useState } from 'react'
import { motion } from 'motion/react'
import { config } from '../config'
import { sfx } from '../lib/sound'
import { TOTAL, useStore } from '../lib/store'
import { Hidden, Piece } from './ui'
import Polaroid from './Polaroid'

export function Calendar() {
  const [sel, set] = useState<number | null>(null)
  const now = new Date()
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate())
  let next = new Date(now.getFullYear(), 0, 29)
  if (next < today) next = new Date(now.getFullYear() + 1, 0, 29)
  const days = Math.round((+next - +today) / 864e5)
  const offset = new Date(next.getFullYear(), 0, 1).getDay()
  return (
    <div className="calendar">
      <h2>Januari {next.getFullYear()}</h2>
      <p>{days === 0 ? 'HARI INI! Selamat ulang tahun! 🎂' : `${days} hari lagi menuju hari spesialmu`}</p>
      <div className="grid-cal">
        {['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab'].map((d) => <b key={d}>{d}</b>)}
        {Array.from({ length: offset }, (_, i) => <span key={'x' + i} />)}
        {Array.from({ length: 31 }, (_, i) => i + 1).map((d) =>
          <button key={d} className={d === 29 ? 'bday' : d === 14 ? 'circled' : ''} onClick={() => { sfx('click'); set(d) }}>{d}</button>)}
      </div>
      <p>{sel === 29 ? 'Hari paling penting bulan ini.' : sel === 14 ? 'Tanggal ini dilingkari… kenapa ya?' : 'Ada dua tanggal yang ditandai.'}</p>
      {sel === 14 && <Hidden id="calendar" />}
    </div>
  )
}

const hints: Record<string, string> = {
  cat: 'Si oren suka dielus. Sekali belum cukup.', window: 'Di jendela, satu sayap warnanya beda.', matcha: 'Habiskan minumanmu.',
  calendar: 'Ada tanggal lain yang dilingkari.', bunny: 'Pelukan kedua lebih jujur.', book: 'Stiker di buku bisa dipindah.',
  camera: 'Zoom foto kelima.', music: 'Kaset punya dua sisi.', lamp: 'Ada yang cuma bersinar saat gelap.',
}

export function Board() {
  const { found, reset } = useStore()
  const [hint, setHint] = useState('')
  const done = found.length >= TOTAL
  return (
    <div className="board">
      <h2>{done ? 'Lengkap! 💙' : `Papan Kepingan ${found.length}/${TOTAL}`}</h2>
      <div className={`puzzle ${done ? 'done' : ''}`}>
        {Object.keys(hints).map((k, i) => {
          const has = found.includes(k)
          return <motion.button key={k} className={has ? 'has' : ''} initial={{ x: (i % 3 - 1) * 60, rotate: (i % 2 ? 15 : -15), opacity: 0 }}
            animate={{ x: 0, rotate: 0, opacity: 1 }} transition={{ delay: i * 0.08, type: 'spring' }}
            style={{ backgroundPosition: `${(i % 3) * 50}% ${Math.floor(i / 3) * 50}%` }}
            onClick={() => { sfx('click'); if (!has) setHint(hints[k]) }}>{!has && <><Piece color="#b9cfdd" /><small>?</small></>}</motion.button>
        })}
      </div>
      {done ? (
        <div className="letter">{config.pesanRahasia.map((p, i) => <motion.p key={p} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1 + i * 1.1 }}>{p}</motion.p>)}</div>
      ) : <p>{hint || 'Klik kotak kosong kalau butuh petunjuk.'}</p>}
      {found.length > 0 && <button className="linkbtn" onClick={() => confirm('Mulai berburu dari awal?') && reset()}>ulang dari awal</button>}
    </div>
  )
}

export function Tray() {
  const prints = useStore((s) => s.prints)
  return (<><h2>Polaroid kamu</h2><div className="tray">{prints.map((i) => config.foto[i] && <Polaroid key={i} i={i} />)}</div></>)
}
