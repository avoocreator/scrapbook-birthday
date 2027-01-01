import { useEffect, useRef, useState, type ReactNode } from 'react'
import { motion, useMotionValue, useSpring, useTransform, AnimatePresence } from 'motion/react'
import { config } from '../config'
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

function Thing({ x, y, w, r = 0, z = 3, label, delay, cut = true, onClick, children }: { x: number; y: number; w: number; r?: number; z?: number; label: string; delay: number; cut?: boolean; onClick: () => void; children: ReactNode }) {
  return (
    <motion.div className="thing" role="button" tabIndex={0} aria-label={label} style={{ left: x, top: y, width: w, zIndex: z, transformPerspective: 700 }}
      initial={{ y: -70, opacity: 0, scale: 1.25, rotate: r }} animate={{ y: 0, opacity: 1, scale: 1, rotate: r }} transition={{ delay, type: 'spring', bounce: 0.45 }}
      whileHover={{ scale: 1.08, rotate: r + 2, y: -12, rotateX: 10, zIndex: 8 }} whileTap={{ scale: 0.95, y: 0 }}
      onClick={onClick} onKeyDown={(e) => e.key === 'Enter' && onClick()}>
      <div className={cut ? 'cut' : 'lift'}>{children}</div><span className="tag">{label}</span>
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
  const [deg, setDeg] = useState(20)
  const [playing, setPlaying] = useState(false)
  const [say, setSay] = useState<{ t: string; x: number; y: number; k: number } | null>(null)
  const mx = useMotionValue(0), my = useMotionValue(0)
  const rx = useSpring(useTransform(my, [-1, 1], [3.5, -1.5])), ry = useSpring(useTransform(mx, [-1, 1], [-2.5, 2.5]))
  useEffect(() => { if (!say) return; const t = setTimeout(() => setSay(null), 2600); return () => clearTimeout(t) }, [say])
  useEffect(() => { const t = setInterval(() => setPlaying(music.playing()), 500); return () => clearInterval(t) }, [])
  const speak = (t: string, x: number, y: number) => setSay({ t, x, y, k: Date.now() })
  const open = (i: Item) => { sfx(i === 'book' ? 'page' : 'pop'); onOpen(i) }

  return (
    <div ref={wrap} className={`desk-wrap ${night ? 'night' : ''} ${lamp ? '' : 'dark'}`}
      onPointerMove={(e) => { mx.set((e.clientX / innerWidth) * 2 - 1); my.set((e.clientY / innerHeight) * 2 - 1) }}>
      {W * scale > innerWidth + 2 && <div className="swipe">← geser mejanya →</div>}
      <div style={{ width: W * scale, height: H * scale, margin: 'auto', flex: 'none' }}>
        <div style={{ width: W, height: H, transform: `scale(${scale})`, transformOrigin: '0 0' }}>
          <motion.div className="desk" style={{ width: W, height: H, rotateX: rx, rotateY: ry, transformPerspective: 1600 }}>
            <div className="mapsheet" />
            <h1 className="title">Diary Ulang Tahun Gina<small>29 Januari · jelajahi pelan-pelan</small></h1>

            {/* kartu pos jendela */}
            <div className="postcard" role="button" aria-label="Jendela" onClick={() => { sfx('pop'); setNight(!night) }}>
              <div className="view"><img src="art/day.webp" alt="" /><img src="art/night.webp" alt="" className="nightimg" />
                {[0, 1, 2].map((i) => (
                  <motion.svg key={i} className="fly" viewBox="-52 -42 104 80" width={66 - i * 6} style={{ left: 30 + i * 100, top: 40 + (i % 2) * 70 }}
                    animate={{ x: [0, 34, -12, 0], y: [0, -26, 14, 0] }} transition={{ repeat: Infinity, duration: 6 + i * 2 }}
                    onClick={(e) => { e.stopPropagation(); if (i === 1) { find('window'); speak('Kupu-kupu yang warnanya beda…', 190, 90) } else { sfx('click'); speak('Hampir! Cari yang warnanya beda.', 190, 90) } }}>
                    <g className="flap"><A.Butterfly c={i === 1 ? '#c9b0f7' : '#fff'} d={i === 1 ? '#fff' : '#8fd0f2'} /></g>
                  </motion.svg>
                ))}
              </div>
              <span>{night ? 'selamat malam 🌙' : 'klik untuk ganti waktu ☀️'}</span><i className="tape t1" />
            </div>

            {/* tiket papan kepingan */}
            <div className="cork" role="button" aria-label="Papan kepingan" onClick={() => open('board')}>
              <b>Papan Kepingan {found.length}/{TOTAL}</b>
              <div>{Array.from({ length: TOTAL }, (_, i) => <span key={i} style={{ opacity: i < found.length ? 1 : 0.3 }}><Piece color={i < found.length ? '#ffc94d' : '#8a6a48'} /></span>)}</div>
              <i className="pin" /><i className="pin r" />
            </div>

            <div className="pencil lift"><A.PencilArt /></div>
            <div className="eraser cut">GINA<small>penghapus sedih</small></div>
            <div className="stamp cut" style={{ left: 1130, top: 640, rotate: '9deg' }}><A.Icon k="butterfly" /><b>29</b></div>
            <div className="stamp cut" style={{ left: 40, top: 270, rotate: '-10deg' }}><A.Icon k="cat" /><b>01</b></div>
            <div className="minifoto" style={{ left: 545, top: 610, rotate: '-7deg' }}><img src={config.foto[0].file} alt="" /><i className="tape t2" /></div>

            <Thing x={490} y={185} w={305} r={-4} label="Buka buku" delay={0.1} onClick={() => open('book')}><A.BookArt /></Thing>
            <Thing x={815} y={270} w={260} r={7} label="Digicam" delay={0.2} onClick={() => open('camera')}><A.CameraArt /></Thing>
            <Thing x={145} y={355} w={300} r={-6} label="Music player" delay={0.3} onClick={() => open('music')}><A.MusicArt spin={playing} /></Thing>
            <Thing x={1120} y={245} w={118} r={6} label="Kalender" delay={0.35} onClick={() => open('calendar')}>
              <div className="cal-mini"><i>JANUARI</i><b>29</b></div>
            </Thing>
            <Thing x={30} y={505} w={135} label="Lampu" delay={0.4} z={lamp ? 3 : 7} onClick={() => { sfx('click'); setLamp(!lamp) }}><A.LampArt on={lamp} /></Thing>
            <Thing x={405} y={130} w={110} r={-3} label="Bunga" delay={0.45} onClick={() => { sfx('sparkle'); speak('“Hal kecil pun layak diingat.” 🌸', 400, 90) }}><A.FlowerArt /></Thing>
            <Thing x={175} y={585} w={92} r={-8} label="Labu kimia" delay={0.5} onClick={() => { sfx('pop'); speak('Senang kenal kamu: 10 miliar persen! 🧪', 130, 530) }}><A.FlaskArt /></Thing>
            <Thing x={1095} y={390} w={150} r={3} label="Kelinci" delay={0.55} onClick={() => {
              sfx('pop'); const n = hugs + 1; setHugs(n)
              speak(n < 2 ? 'Peluk! …kayaknya ada sesuatu di kantongku. Peluk lagi?' : 'Di kantongku ada surat: “Semoga harimu lembut.” 💌', 850, 340)
              if (n >= 2) find('bunny')
            }}><A.BunnyArt /></Thing>
            <Thing x={965} y={505} w={140} r={4} label="Matcha" delay={0.6} onClick={() => {
              if (cup === 0) { setCup(3); sfx('pop'); speak('Isi ulang! 🍵', 870, 470); return }
              sfx('sip'); setCup(cup - 1)
              speak(cup === 1 ? 'Eh, ada sesuatu di dasar gelas!' : 'Semoga harimu semanis ini.', 870, 470)
              if (cup === 1) find('matcha')
            }}><A.MatchaArt level={cup} /></Thing>
            <Thing x={285} y={550} w={230} r={-2} label="Kucing (elus)" delay={0.65} onClick={() => {
              sfx('meow'); setHappy(true); setTimeout(() => setHappy(false), 900)
              const n = pets + 1; setPets(n)
              speak(n < 3 ? 'Meong~ (lagi dong)' : 'Prrr… ini, aku simpenin buat kamu.', 310, 505)
              if (n >= 3) find('cat')
            }}><A.CatArt happy={happy} /></Thing>
            <Thing x={760} y={570} w={130} r={12} label="Kompas" delay={0.7} onClick={() => { sfx('click'); setDeg(deg + 400); speak('Jarumnya muter… ujungnya ke hal-hal baik.', 640, 510) }}><A.CompassArt deg={deg} /></Thing>
            {prints.length > 0 && (
              <Thing x={890} y={585} w={115} r={8} cut={false} label={`Polaroid (${prints.length})`} delay={0} onClick={() => open('tray')}>
                <div className="stack"><img src={config.foto[prints[prints.length - 1]]?.file} alt="" /><b>{prints.length} cetakan</b></div>
              </Thing>
            )}
            <div className="shade" />
            {!lamp && <div style={{ position: 'absolute', left: 650, top: 690, zIndex: 9 }}><Hidden id="lamp" className="glow" /></div>}
            <AnimatePresence>
              {say && <motion.div key={say.k} className="bubble" style={{ left: say.x, top: say.y }} initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0, opacity: 0 }}>{say.t}</motion.div>}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </div>
  )
}
