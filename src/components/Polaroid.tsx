import { config } from '../config'
import { sfx } from '../lib/sound'

async function download(i: number) {
  const { file, caption } = config.foto[i]
  const img = new Image()
  img.src = file
  await img.decode()
  await document.fonts.load('700 56px Gaegu')
  const c = document.createElement('canvas')
  c.width = 900; c.height = 1100
  const g = c.getContext('2d')!
  g.fillStyle = '#fffdf8'; g.fillRect(0, 0, 900, 1100)
  const iw = img.naturalWidth || 800, ih = img.naturalHeight || 600
  const side = Math.min(iw, ih)
  g.drawImage(img, (iw - side) / 2, (ih - side) / 2, side, side, 50, 50, 800, 800)
  g.fillStyle = '#3d5a73'; g.textAlign = 'center'
  g.font = '700 56px Gaegu'; g.fillText(caption, 450, 955, 800)
  g.font = '400 34px Gaegu'; g.fillText(`untuk ${config.nama} 🦋`, 450, 1030)
  c.toBlob((b) => {
    if (!b) return
    const a = document.createElement('a')
    a.href = URL.createObjectURL(b); a.download = `polaroid-${config.nama}-${i + 1}.png`; a.click()
    setTimeout(() => URL.revokeObjectURL(a.href), 2000)
  })
}

export default function Polaroid({ i }: { i: number }) {
  return (
    <figure className="polaroid">
      <img src={config.foto[i].file} alt="" />
      <figcaption>{config.foto[i].caption}</figcaption>
      <button className="btn small" onClick={() => { sfx('pop'); download(i) }}>Unduh ⬇</button>
    </figure>
  )
}
