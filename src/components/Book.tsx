import { useEffect, useState, type ReactNode } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { config } from '../config'
import { sfx } from '../lib/sound'
import { Hidden } from './ui'
import { Butterfly, Icon } from './art'

const PW = 480, PH = 660
const f = config.favorit
const foto = (i: number) => config.foto[i % config.foto.length].file

const Head = ({ children, sub }: { children: ReactNode; sub?: string }) => <header className="head"><h3>{children}</h3>{sub && <small>{sub}</small>}</header>
const Snap = ({ i, x, y, r, w = 150, cap }: { i: number; x: number; y: number; r: number; w?: number; cap?: string }) => (
  <motion.figure className="snap" style={{ left: x, top: y, width: w, rotate: r }} whileHover={{ scale: 1.12, rotate: 0, zIndex: 5 }}>
    <img src={foto(i)} alt="" />{cap && <figcaption>{cap}</figcaption>}<i className="tape t2" />
  </motion.figure>
)
const Deco = ({ x, y, r = 0, s = 90, c = '#8fd0f2' }: { x: number; y: number; r?: number; s?: number; c?: string }) => (
  <motion.svg className="cut abs" viewBox="-52 -42 104 80" width={s} style={{ left: x, top: y, rotate: r }} whileHover={{ y: -10, rotate: r + 10 }}><Butterfly c={c} /></motion.svg>
)

function Cover() {
  return (<div className="cover"><i className="corner a" /><i className="corner b" />
    <div className="plate"><h1>Buku Kecil<br />untuk {config.nama}</h1></div>
    <div className="porthole"><img src="art/day.webp" alt="" /><svg viewBox="-52 -42 104 80" className="cut"><Butterfly /></svg></div>
    <p>29 Januari</p><p className="small">klik ▶ untuk membuka</p></div>)
}
function Letter() {
  return (<>
    <div className="letter-sheet"><i className="tape t1" /><div className="letter-text">{config.ucapan.map((u) => <p key={u}>{u}</p>)}</div></div>
    <div className="stamp cut abs" style={{ right: 26, top: 16, rotate: '8deg' }}><Icon k="bunny" /><b>29·01</b></div>
    <div className="seal">💙</div>
  </>)
}
function About() {
  const pos = [[22, 232, -4], [252, 262, 3], [28, 400, 3], [248, 430, -3]]
  return (<>
    <div className="banner-art"><img src="art/dusk.webp" alt="" /><h3>Catatan lapangan:<br />spesies bernama {config.nama}</h3></div>
    <svg className="route" viewBox="0 0 480 660"><path d="M110 285C200 210 270 300 350 320S150 390 130 460s130 100 220 30" /></svg>
    {config.tentangKamu.slice(0, 4).map((t, i) => <motion.div className="sticky" key={t} style={{ left: pos[i][0], top: pos[i][1], rotate: pos[i][2] }} whileHover={{ scale: 1.08, rotate: 0, zIndex: 4 }}><i className="pin" />{t}</motion.div>)}
    <Snap i={1} x={170} y={545} r={-5} w={120} /><Deco x={370} y={560} r={15} />
  </>)
}
const animalIcon = ['cat', 'butterfly', 'bunny']
function Stamps() {
  return (<>
    <Head sub="koleksi perangko">Hal yang kamu suka</Head>
    <div className="stamps">{f.hewan.map((h, i) => <motion.div key={h} className={`bigstamp c${i}`} style={{ rotate: i % 2 ? 5 : -5 }} whileHover={{ scale: 1.15, rotate: 0 }} onHoverStart={() => sfx('click')}>
      <Icon k={animalIcon[i % 3]} /><b>{h.replace(/^\P{L}+/u, '')}</b><small>POS GINA · {80 + i * 20}</small></motion.div>)}</div>
    <p className="label">palet warnamu</p>
    <div className="tubes">{f.warna.map((w, i) => <motion.div key={w} className="swatch" style={{ background: i ? '#c3e6fb' : '#7cc4f0' }} whileHover={{ y: -8 }}><span>{w}</span></motion.div>)}</div>
    <motion.div className="ticket matcha" whileHover={{ rotate: 0, scale: 1.04 }}><div><small>TIKET RASA · SEKALI SEDUH</small><b>{f.rasa.join(', ').replace(/^\P{L}+/u, '')}</b></div><em>🍵</em></motion.div>
  </>)
}
const charIcon: Record<string, string> = { Frieren: 'staff', Senku: 'flask', Howl: 'castle', 'Hu Tao': 'plum', Cathy: 'star' }
function Tickets() {
  return (<>
    <Head sub="tiket menuju dunia mereka">Karakter favorit</Head>
    <div className="tickets">{f.karakter.map((k, i) => <motion.div key={k} className={`ticket c${i % 5}`} style={{ rotate: i % 2 ? 2 : -2 }} whileHover={{ x: 14, rotate: 0 }} onHoverStart={() => sfx('click')}>
      <Icon k={charIcon[k] ?? 'star'} /><div><small>PERON {i + 1}</small><b>{k}</b></div><em>№0{29 + i}</em></motion.div>)}</div>
    <div className="peel-zone"><Hidden id="book" className="under" />
      <motion.div className="peel" drag dragMomentum={false} whileDrag={{ scale: 1.15, rotate: 10 }} onDragStart={() => sfx('pop')}><Icon k="bunny" /><small>geser aku</small></motion.div></div>
  </>)
}
function Medals() {
  return (<><Head sub="dianugerahkan dengan sangat serius">Achievement unlocked</Head>
    <div className="medals">{config.pencapaian.map((a, i) => <motion.div key={a.judul} className="medal" whileHover={{ rotate: [0, -7, 6, -3, 0], scale: 1.08 }} onHoverStart={() => sfx('click')}>
      <i className={`ribbon c${i % 4}`} /><div className="coin"><Icon k={['cat', 'star', 'plum', 'butterfly'][i % 4]} /></div><b>{a.judul}</b><em>{a.nilai}</em></motion.div>)}</div></>)
}
function Jar() {
  const [n, set] = useState(0)
  const total = config.alasan.length
  const take = () => { sfx('pop'); set(n >= total ? 0 : n + 1) }
  return (<><Head sub={`ambil satu bintang (${Math.min(n, total)}/${total})`}>Alasan aku senang kenal kamu</Head>
    <motion.button className="jar" onClick={take} whileTap={{ rotate: [0, -6, 6, 0] }} aria-label="Ambil bintang">
      <span className="lid" />{Array.from({ length: Math.max(total - n, 0) * 4 }, (_, i) => <i key={i} style={{ left: 18 + ((i * 53) % 150), bottom: 12 + Math.floor(i / 4) * 24 + (i % 3) * 5, rotate: `${i * 47}deg`, color: ['#ffc94d', '#f193a9', '#62b5e5', '#9cc56a'][i % 4] }}>★</i>)}
      <b>bintang untuk {config.nama}</b>
    </motion.button>
    <AnimatePresence mode="wait"><motion.div key={n} className="unfold" initial={{ scaleY: 0, rotate: -8 }} animate={{ scaleY: 1, rotate: -1.5 }} exit={{ scaleY: 0 }}>
      {n === 0 ? 'Klik toplesnya ✨' : config.alasan[n - 1]}</motion.div></AnimatePresence></>)
}
function Quests() {
  const [done, set] = useState<string[]>([])
  const pos = [[40, 120], [250, 195], [70, 295], [255, 390], [90, 495]]
  return (<><img src="art/map.webp" className="mapfill" alt="" /><Head sub={`${done.length}/${config.quest.length} selesai`}>Peta quest hari ini</Head>
    <svg className="route" viewBox="0 0 480 660"><path d="M80 150C200 120 260 170 300 225S80 250 110 325S330 340 300 420S90 440 130 525S300 580 390 570" /></svg>
    {config.quest.slice(0, 5).map((q, i) => <motion.button key={q} className={`check ${done.includes(q) ? 'done' : ''}`} style={{ left: pos[i][0], top: pos[i][1] }} whileHover={{ scale: 1.06 }}
      onClick={() => { sfx(done.includes(q) ? 'click' : 'sparkle'); set(done.includes(q) ? done.filter((d) => d !== q) : [...done, q]) }}><i>{done.includes(q) ? '✔' : i + 1}</i><span>{q}</span></motion.button>)}
    <div className="treasure">{done.length >= Math.min(5, config.quest.length) ? '🎁 Hari yang hebat!' : '❌ harta karun'}</div></>)
}
function Cake() {
  const [blown, set] = useState(false)
  return (<><Head sub="buat satu harapan dulu">Satu lagi…</Head>
    <button className="cake-btn" aria-label="Tiup lilinnya" onClick={() => { if (!blown) sfx('win'); set(!blown) }}>
      <svg viewBox="0 0 320 270" className="cut">
        <ellipse cx="160" cy="240" rx="140" ry="24" fill="#d9e6ee" stroke="#2e2620" strokeWidth="4" />
        <path d="M50 150v78c0 36 220 36 220 0v-78Z" fill="#f7a9bb" stroke="#2e2620" strokeWidth="4" /><ellipse cx="160" cy="150" rx="110" ry="30" fill="#fff6e8" stroke="#2e2620" strokeWidth="4" />
        <path d="M50 152q12 40 30 18t36 14 38-6 36 6 38-12 42-20q-20 30-110 30T50 152Z" fill="#fff6e8" />
        {[95, 140, 185, 225].map((x, i) => <g key={x}><rect x={x - 6} y="92" width="12" height="62" rx="4" fill={i % 2 ? '#8fd0f2' : '#ffe07a'} stroke="#2e2620" strokeWidth="3" />
          {blown ? <path className="smoke" d={`M${x} 86q-10-12 0-22t0-22`} fill="none" stroke="#aab" strokeWidth="4" /> : <path className="flame" d={`M${x} 56q18 24 0 34-18-10 0-34Z`} fill="#ff9d3b" stroke="#2e2620" strokeWidth="3" />}</g>)}
        {[85, 130, 190, 235].map((x) => <circle key={x} cx={x} cy="208" r="9" fill="#e4574c" stroke="#2e2620" strokeWidth="3" />)}
      </svg>
      <span className="btn">{blown ? 'Nyalakan lagi' : 'Tiup lilinnya 🎂'}</span>
    </button>
    {blown && <><motion.p className="wish" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>{config.penutup}</motion.p>
      <div className="confetti">{Array.from({ length: 44 }, (_, i) => <motion.i key={i} style={{ left: `${(i * 37) % 100}%`, background: ['#8fd0f2', '#ffc94d', '#f193a9', '#9cc56a'][i % 4] }}
        initial={{ y: -20 }} animate={{ y: 680, rotate: 700, rotateX: 720, opacity: [1, 1, 0] }} transition={{ duration: 2.2 + (i % 5) * 0.35, delay: (i % 9) * 0.07 }} />)}</div></>}</>)
}
function Back() {
  return (<div className="backcover"><img src="art/night.webp" alt="" /><p>Tamat…</p><h1>atau belum?</h1><p>cek papan kepingan di meja 🧩</p><Snap i={2} x={165} y={430} r={4} /></div>)
}

const pages: [string, ReactNode][] = [
  ['hard', <Cover />], ['', <Letter />], ['', <About />], ['', <Stamps />], ['', <Tickets />],
  ['cork-page', <Medals />], ['', <Jar />], ['', <Quests />], ['', <Cake />], ['hard', <Back />],
]

function useBook() {
  const calc = () => { const two = innerWidth > 820; return { two, s: Math.min((innerWidth - 50) / (two ? PW * 2 : PW), (innerHeight - 110) / PH, 1.25) } }
  const [v, set] = useState(calc)
  useEffect(() => { const r = () => set(calc()); addEventListener('resize', r); return () => removeEventListener('resize', r) }, [])
  return v
}

export default function Book({ close }: { close: () => void }) {
  const { two, s } = useBook()
  const [p, setP] = useState(0)
  useEffect(() => setP(0), [two])
  const max = two ? pages.length / 2 : pages.length - 1
  const go = (d: number) => { const n = p + d; if (n < 0 || n > max) return; sfx('page'); setP(n) }
  useEffect(() => {
    const k = (e: KeyboardEvent) => { if (e.key === 'ArrowRight') go(1); if (e.key === 'ArrowLeft') go(-1); if (e.key === 'Escape') close() }
    addEventListener('keydown', k); return () => removeEventListener('keydown', k)
  })
  return (
    <motion.div className="overlay" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <button className="x fixed-x" onClick={close} aria-label="Tutup">✕</button>
      <motion.div initial={{ scale: 0.4, rotate: -10, y: 80 }} animate={{ scale: 1, rotate: 0, y: 0 }} exit={{ scale: 0.5 }} transition={{ type: 'spring', stiffness: 130, damping: 17 }}>
        <div style={{ width: (two ? PW * 2 : PW) * s, height: PH * s }}>
          <div style={{ width: two ? PW * 2 : PW, height: PH, transform: `scale(${s})`, transformOrigin: '0 0' }}>
            {two ? (
              <motion.div className="book" animate={{ x: p === 0 ? -PW / 2 : p === max ? PW / 2 : 0 }} transition={{ type: 'spring', stiffness: 90, damping: 18 }}>
                <div className="board-l" style={{ opacity: p > 0 ? 1 : 0 }} /><div className="board-r" style={{ opacity: p < max ? 1 : 0 }} />
                {Array.from({ length: max }, (_, i) => {
                  const flipped = i < p
                  const near = i >= p - 2 && i <= p + 1
                  return (
                    <div key={i} className={`leaf ${flipped ? 'flipped' : ''}`} style={{ zIndex: flipped ? i + 1 : max - i }}>
                      {[0, 1].map((side) => {
                        const [cls, node] = pages[i * 2 + side]
                        const visible = side === 0 ? i === p : i === p - 1
                        return <div key={side} className={`page ${side ? 'back' : 'front'} ${cls}`} style={{ pointerEvents: visible ? 'auto' : 'none' }}>{near && node}</div>
                      })}
                    </div>
                  )
                })}
              </motion.div>
            ) : (
              <div className="single"><motion.div key={p} className={`page ${pages[p][0]}`} initial={{ rotateY: 75, opacity: 0 }} animate={{ rotateY: 0, opacity: 1 }}>{pages[p][1]}</motion.div></div>
            )}
          </div>
        </div>
      </motion.div>
      <div className="nav"><button className="btn" disabled={p === 0} onClick={() => go(-1)}>◀</button><span className="dotsnav">{p + 1} / {max + 1}</span><button className="btn" disabled={p === max} onClick={() => go(1)}>▶</button></div>
    </motion.div>
  )
}
