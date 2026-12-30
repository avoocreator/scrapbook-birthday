import type { ReactNode } from 'react'
import { motion } from 'motion/react'
import { sfx } from '../lib/sound'
import { useStore } from '../lib/store'

export const Piece = ({ size = 28, color = '#ffc94d' }: { size?: number; color?: string }) => (
  <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden>
    <path d="M6 10h9c-3-9 13-9 10 0h9v9c9-3 9 13 0 10v7H6Z" fill={color} stroke="#fff" strokeWidth="3" strokeLinejoin="round" />
  </svg>
)
/** Kepingan tersembunyi yang bisa diambil; hilang setelah ditemukan */
export function Hidden({ id, className = '', faint = false }: { id: string; className?: string; faint?: boolean }) {
  const { found, find } = useStore()
  if (found.includes(id)) return null
  return (
    <motion.button className={`hidden-piece ${className}`} style={{ opacity: faint ? 0.45 : 1 }} aria-label="kepingan puzzle"
      whileHover={{ scale: 1.3, rotate: 12, opacity: 1 }} initial={{ scale: 0 }} animate={{ scale: 1 }}
      onClick={(e) => { e.stopPropagation(); find(id) }}><Piece /></motion.button>
  )
}
export function Modal({ close, children }: { close: () => void; children: ReactNode }) {
  return (
    <motion.div className="overlay" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={close}>
      <motion.div className="modal" onClick={(e) => e.stopPropagation()} initial={{ scale: 0.6, y: 80 }} animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.7, y: 60 }} transition={{ type: 'spring', stiffness: 260, damping: 22 }}>
        <button className="x" onClick={close} aria-label="Tutup">✕</button>
        {children}
      </motion.div>
    </motion.div>
  )
}
export const tap = (n: Parameters<typeof sfx>[0] = 'click') => sfx(n)
