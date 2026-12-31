import { useState } from 'react'
import { config } from '../config'
import { music, sfx } from '../lib/sound'
import { Hidden } from './ui'
import { MusicArt } from './art'

export default function Music() {
  const [playing, setPlaying] = useState(music.playing())
  const [sideB, setSideB] = useState(false)
  const [sel, setSel] = useState<number | null>(null)
  const id = config.playlistSpotify.match(/playlist\/([A-Za-z0-9]+)/)?.[1]
  const toggle = () => { sfx('click'); if (music.playing()) { music.pause(); setPlaying(false) } else { music.play(); setPlaying(true) } }
  return (
    <div className="music">
      <h2>Playlist untuk {config.nama}</h2>
      <div className={`cassette ${sideB ? 'flip' : ''}`}><MusicArt spin={playing} /></div>
      <div className="row">
        <button className="btn" onClick={toggle}>{playing ? '⏸ Jeda' : '▶ Kotak musik'}</button>
        <button className="btn" onClick={() => { sfx('page'); setSideB(!sideB) }}>🔄 Sisi {sideB ? 'A' : 'B'}</button>
      </div>
      {sideB ? (
        <div className="sideb"><p>Sisi B: isinya cuma satu hal kecil.</p><Hidden id="music" /></div>
      ) : (
        <ul>{config.catatanLagu.map((l, i) => (
          <li key={i}><button onClick={() => { sfx('click'); setSel(sel === i ? null : i) }}>♪ {l.judul}</button>{sel === i && <p>{l.catatan}</p>}</li>))}</ul>
      )}
      {id ? (
        <>
          <iframe title="Spotify" src={`https://open.spotify.com/embed/playlist/${id}`} height="152" loading="lazy" allow="autoplay; encrypted-media; clipboard-write"
            onMouseEnter={() => { music.pause(); setPlaying(false) }} />
          <a className="btn" href={config.playlistSpotify} target="_blank" rel="noreferrer" onClick={() => sfx('pop')}>💚 Simpan playlist di Spotify</a>
        </>
      ) : <p className="hint">(Playlist Spotify belum diisi. Tempel link-nya di src/config.ts)</p>}
    </div>
  )
}
