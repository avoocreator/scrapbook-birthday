import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { motion } from 'motion/react'
import { config } from '../config'
import { sfx } from '../lib/sound'
import { useStore } from '../lib/store'
import { Hidden } from './ui'
import Polaroid from './Polaroid'

export default function Camera() {
  const [i, setI] = useState(0)
  const [zoom, setZoom] = useState(false)
  const [printed, setPrinted] = useState<number | null>(null)
  const [busy, setBusy] = useState(false)
  const addPrint = useStore((s) => s.addPrint)
  const out = useRef<HTMLDivElement>(null)
  const n = config.foto.length
  const go = (d: number) => { sfx('shutter'); setZoom(false); setI((i + d + n) % n) }
  useEffect(() => {
    const k = (e: KeyboardEvent) => { if (e.key === 'ArrowRight') go(1); if (e.key === 'ArrowLeft') go(-1) }
    addEventListener('keydown', k); return () => removeEventListener('keydown', k)
  })
  useEffect(() => {
    if (printed === null || !out.current) return
    const t = gsap.fromTo(out.current, { yPercent: -102 }, { yPercent: 0, duration: 1.8, ease: 'steps(16)', onComplete: () => setBusy(false) })
    return () => { t.kill() }
  }, [printed])
  const print = () => { setBusy(true); sfx('printer'); setPrinted(null); requestAnimationFrame(() => setPrinted(i)); addPrint(i) }

  return (
    <div className="cam-layout">
      <div className="digicam">
        <div className="lcd">
          <motion.img key={i} src={config.foto[i].file} alt={config.foto[i].caption} initial={{ opacity: 0, filter: 'brightness(3)' }}
            animate={{ opacity: 1, filter: 'brightness(1)', scale: zoom ? 2 : 1 }} style={{ originX: 0.83, originY: 0.2 }} />
          {zoom && i === 4 && <Hidden id="camera" className="in-photo" />}
          <span className="counter">{i + 1}/{n}</span>
        </div>
        <p className="caption">{config.foto[i].caption}</p>
        <div className="cam-btns">
          <button onClick={() => go(-1)}>◀</button>
          <button onClick={() => { sfx('click'); setZoom(!zoom) }}>{zoom ? '🔍−' : '🔍+'}</button>
          <button className="print" disabled={busy} onClick={print}>Cetak 🖨️</button>
          <button onClick={() => go(1)}>▶</button>
        </div>
      </div>
      <div className="printer">
        <div className="slot" />
        <div className="eject">{printed !== null ? <div ref={out}><Polaroid i={printed} /></div> : <p>Hasil cetak muncul di sini</p>}</div>
      </div>
    </div>
  )
}
