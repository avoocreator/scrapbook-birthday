import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import { motion, useMotionValue, useSpring, useTransform, AnimatePresence } from 'motion/react'
import { sfx, music } from '../lib/sound'
import { TOTAL, useStore } from '../lib/store'
import { Hidden, Piece } from './ui'
import * as A from './art'

export type Item = 'book' | 'camera' | 'music' | 'calendar' | 'board' | 'tray'
const W = 1280, H = 760

function useFit() {
  const calc = () => innerHeight > innerWidth ? Math.min(innerHeight / H, (innerWidth * 2.3) / W) : Math.min(innerWidth / W, innerHeight / H)
  const [s, set] = useState(calc)
  useEffect(() => { const f = () => set(calc()); addEventListener('resize', f); return () => removeEventListener('resize', f) }, [])
  return s
}

function Thing({ x, y, w, r = 0, label, delay, onClick, children }: { x: number; y: number; w: number; r?: number; label: string; delay: number; onClick: () => void; children: ReactNode }) {
  return (
    <motion.div className="thing" role="button" tabIndex={0} aria-label={label} style={{ left: x, top: y, width: w }}
      initial={{ y: -40, opacity: 0, rotate: r }} animate={{ y: 0, opacity: 1, rotate: r }} transition={{ delay, type: 'spring', bounce: 0.5 }}
      whileHover={{ scale: 1.07, rotate: r + 2, y: -8 }} whileTap={{ scale: 0.94 }}
      onClick={onClick} onKeyDown={(e) => e.key === 'Enter' && onClick()}>
      {children}<span className="tag">{label}</span>
    </motion.div>
  )
}

export default function Desk({ onOpen }: { onOpen: (i: Item) => void }) {
  const scale = useFit()
  const wrap = useRef<HTMLDivElement>(null)
  useEffect(() => { const e = wrap.current; if (e) e.scrollLeft = (e.scrollWidth - e.clientWidth) / 2 }, [])
  const { found, prints, find } = useStore()
  const [night, setNight] = useState(false)
  const [lamp, setLamp] = useState(true)
  const [pets, setPets] = useState(0)
  const [happy, setHappy] = useState(false)
  const [cup, setCup] = useState(3)
  const [hugs, setHugs] = useState(0)
  const [say, setSay] = useState<{ t: string; x: number; y: number; k: number } | null>(null)
  const mx = useMotionValue(0), my = useMotionValue(0)
  const sx = useSpring(useTransform(mx, [-1, 1], [10, -10])), sy = useSpring(useTransform(my, [-1, 1], [6, -6]))
  useEffect(() => { if (!say) return; const t = setTimeout(() => setSay(null), 2600); return () => clearTimeout(t) }, [say])
  const speak = (t: string, x: number, y: number) => setSay({ t, x, y, k: Date.now() })
  const open = (i: Item) => { sfx(i === 'book' ? 'page' : 'pop'); onOpen(i) }
  const [playing, setPlaying] = useState(false)
  useEffect(() => { const t = setInterval(() => setPlaying(music.playing()), 500); return () => clearInterval(t) }, [])

  return (
    <div ref={wrap} className={`desk-wrap ${night ? 'night' : ''} ${lamp ? '' : 'dark'}`}
      onPointerMove={(e) => { mx.set((e.clientX / innerWidth) * 2 - 1); my.set((e.clientY / innerHeight) * 2 - 1) }}>
      {W * scale > innerWidth + 2 && <div className="swipe">← geser mejanya →</div>}
      <div style={{ width: W * scale, height: H * scale, margin: 'auto', flex: 'none' }}>
        <motion.div className="desk" style={{ width: W, height: H, scale, originX: 0, originY: 0 }}>
          <motion.div style={{ x: sx, y: sy }} className="wall-layer">
            {/* jendela */}
            <div className="window" role="button" aria-label="Jendela" onClick={() => { sfx('pop'); setNight(!night) }}>
              <span className="sun">{night ? '🌙' : '☀️'}</span>
              {[0, 1, 2].map((i) => (
                <motion.svg key={i} className="fly" viewBox="-50 -40 100 70" width={60 - i * 8}
                  style={{ left: 30 + i * 90, top: 60 + (i % 2) * 70 }}
                  animate={{ x: [0, 40, -10, 0], y: [0, -30, 15, 0] }} transition={{ repeat: Infinity, duration: 6 + i * 2 }}
                  onClick={(e) => { e.stopPropagation(); if (i === 1) { find('window'); speak('Kupu-kupu yang warnanya beda…', 170, 90) } else { sfx('click'); speak('Hampir! Cari yang warnanya beda.', 170, 90) } }}>
                  <g className="flap"><A.Butterfly c={i === 1 ? '#cbb6f5' : '#fff'} d={i === 1 ? '#fff' : '#8fd0f2'} /></g>
                </motion.svg>
              ))}
            </div>
            {/* papan puzzle */}
            <div className="cork" role="button" aria-label="Papan kepingan" onClick={() => open('board')}>
              <b>Papan Kepingan {found.length}/{TOTAL}</b>
              <div>{Array.from({ length: TOTAL }, (_, i) => <span key={i} style={{ opacity: i < found.length ? 1 : 0.22 }}><Piece color={i < found.length ? '#ffc94d' : '#7b5a3a'} /></span>)}</div>
            </div>
            <div className="banner">Selamat ulang tahun, Gina!</div>
          </motion.div>

          <div className="tabletop" />

          <Thing x={485} y={300} w={270} r={-4} label="Buka buku" delay={0.1} onClick={() => open('book')}><A.BookArt /></Thing>
          <Thing x={820} y={350} w={210} r={6} label="Digicam" delay={0.2} onClick={() => open('camera')}><A.CameraArt /></Thing>
          <Thing x={215} y={380} w={220} r={-5} label="Music player" delay={0.3} onClick={() => open('music')}><A.MusicArt spin={playing} /></Thing>
          <Thing x={470} y={110} w={130} label="Kalender" delay={0.35} onClick={() => open('calendar')}>
            <div className="cal-mini"><i>JANUARI</i><b>29</b></div>
          </Thing>
          <Thing x={50} y={250} w={140} label="Lampu" delay={0.4} onClick={() => { sfx('click'); setLamp(!lamp) }}><A.LampArt on={lamp} /></Thing>
          <Thing x={650} y={100} w={105} label="Bunga" delay={0.45} onClick={() => { sfx('sparkle'); speak('“Hal kecil pun layak diingat.” 🌸', 600, 80) }}><A.FlowerArt /></Thing>
          <Thing x={70} y={560} w={90} label="Labu kimia" delay={0.5} onClick={() => { sfx('pop'); speak('Senang kenal kamu: 10 miliar persen! 🧪', 40, 500) }}><A.FlaskArt /></Thing>
          <Thing x={1085} y={275} w={150} label="Kelinci" delay={0.55} onClick={() => {
            sfx('pop'); const n = hugs + 1; setHugs(n)
            speak(n < 2 ? 'Peluk! …kayaknya ada sesuatu di kantongku. Peluk lagi?' : 'Di kantongku ada surat: “Semoga harimu lembut.” 💌', 850, 230)
            if (n >= 2) find('bunny')
          }}><A.BunnyArt /></Thing>
          <Thing x={1075} y={530} w={120} label="Matcha" delay={0.6} onClick={() => {
            if (cup === 0) { setCup(3); sfx('pop'); speak('Isi ulang! 🍵', 930, 500); return }
            sfx('sip'); setCup(cup - 1)
            speak(cup === 1 ? 'Eh, ada sesuatu di dasar gelas!' : 'Semoga harimu semanis ini.', 930, 500)
            if (cup === 1) find('matcha')
          }}><A.MatchaArt level={cup} /></Thing>
          <Thing x={270} y={580} w={210} label="Kucing (elus)" delay={0.65} onClick={() => {
            sfx('meow'); setHappy(true); setTimeout(() => setHappy(false), 900)
            const n = pets + 1; setPets(n)
            speak(n < 3 ? 'Meong~ (lagi dong)' : 'Prrr… ini, aku simpenin buat kamu.', 300, 530)
            if (n >= 3) find('cat')
          }}><A.CatArt happy={happy} /></Thing>
          {prints.length > 0 && (
            <Thing x={830} y={560} w={150} r={8} label={`Polaroid (${prints.length})`} delay={0} onClick={() => open('tray')}>
              <div className="stack">📸<b>{prints.length}</b></div>
            </Thing>
          )}
          {!lamp && <div style={{ position: 'absolute', left: 610, top: 660, zIndex: 8 } as CSSProperties}><Hidden id="lamp" className="glow" /></div>}

          <AnimatePresence>
            {say && <motion.div key={say.k} className="bubble" style={{ left: say.x, top: say.y }} initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0, opacity: 0 }}>{say.t}</motion.div>}
          </AnimatePresence>
        </motion.div>
      </div>
    </div>
  )
}
