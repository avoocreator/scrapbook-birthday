// Semua ilustrasi orisinal (SVG) bergaya stiker cel-shading
const K = '#2e2620'
const S = { stroke: K, strokeWidth: 3.5, strokeLinejoin: 'round', strokeLinecap: 'round' } as const
const u = (id: string) => `url(#${id})`
const G = ({ id, a, b, c }: { id: string; a: string; b: string; c?: string }) => (
  <linearGradient id={id} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor={a} /><stop offset=".55" stopColor={b} /><stop offset="1" stopColor={c ?? b} /></linearGradient>
)
export const Defs = () => (
  <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden><defs>
    <G id="leather" a="#8fd3f4" b="#4b9bcf" c="#2f719f" /><G id="gold" a="#fff2b0" b="#e5b84b" c="#a8741f" />
    <G id="pink" a="#ffd0da" b="#f193a9" c="#c9637e" /><G id="metal" a="#ffffff" b="#aebbc4" c="#69767f" />
    <G id="butter" a="#fff0b5" b="#f4c85a" c="#c8922f" /><G id="orange" a="#ffe0ae" b="#f6b45f" c="#d5843a" />
    <G id="white" a="#ffffff" b="#f4efe8" c="#c9bfb4" />
    <radialGradient id="lens" cx=".35" cy=".3" r=".8"><stop offset="0" stopColor="#9fd6ff" /><stop offset=".35" stopColor="#2d5578" /><stop offset="1" stopColor="#0d1724" /></radialGradient>
  </defs></svg>
)

export const Butterfly = ({ x = 0, y = 0, s = 1, c = '#8fd0f2', d = '#fff' }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M0-2C-8-30-48-40-46-14c1 14 20 20 46 14Z" fill={c} {...S} /><path d="M0-2C8-30 48-40 46-14c-1 14-20 20-46 14Z" fill={c} {...S} />
    <path d="M0 2C-26 0-42 16-28 28S0 22 0 8ZM0 2c26-2 42 14 28 26S0 22 0 8Z" fill={c} {...S} />
    <g fill={d}><circle cx="-28" cy="-16" r="7" /><circle cx="28" cy="-16" r="7" /><circle cx="-19" cy="18" r="4" /><circle cx="19" cy="18" r="4" /></g>
    <path d="M0-12V18M0-12q-4-14-13-16M0-12q4-14 13-16" {...S} strokeWidth="4" fill="none" />
  </g>
)

export const BookArt = () => (
  <svg viewBox="0 0 270 340">
    <path d="M36 26h214q12 0 12 12v282q0 14-14 14H36Z" fill="#245a80" {...S} />
    <path d="M36 22h210v296H36Z" fill="#fff7e4" {...S} />
    {[0, 1, 2, 3].map((i) => <path key={i} d={`M240 ${30 + i}v${284 - i}M40 ${308 + i * 3}h204`} stroke="#cbb993" strokeWidth="1.5" transform={`translate(${-i * 3} 0)`} />)}
    <rect x="18" y="6" width="216" height="298" rx="14" fill={u('leather')} {...S} />
    <path d="M46 6v298" stroke="#1f5378" strokeWidth="5" /><path d="M52 8v294" stroke="#bfe8ff" strokeWidth="2" opacity=".6" />
    {[[234, 6, 90], [234, 304, 180]].map(([x, y, r]) => <path key={y} d="M0 0H-40L0 40Z" fill={u('gold')} {...S} strokeWidth="2.5" transform={`translate(${x} ${y}) rotate(${r - 90})`} />)}
    <rect x="68" y="34" width="144" height="84" rx="8" fill="#fff7e4" {...S} /><rect x="74" y="40" width="132" height="72" rx="5" fill="none" stroke="#c9a45a" strokeWidth="2" />
    <text x="140" y="72" textAnchor="middle" fontFamily="Gaegu" fontSize="27" fontWeight="700" fill="#2b618a">Buku Kecil</text>
    <text x="140" y="102" textAnchor="middle" fontFamily="Gaegu" fontSize="27" fontWeight="700" fill="#2b618a">untuk Gina</text>
    <circle cx="140" cy="200" r="58" fill="#fff7e4" {...S} /><circle cx="140" cy="200" r="50" fill="#cdeefa" stroke="#c9a45a" strokeWidth="4" />
    <Butterfly x={140} y={200} s={0.92} />
    <path d="M178 302v40l12-11 12 11v-40" fill={u('pink')} {...S} />
  </svg>
)

export const CameraArt = () => (
  <svg viewBox="0 0 260 180">
    <path d="M34 38V22q0-8 8-8h38q8 0 8 8v16Z" fill={u('metal')} {...S} /><rect x="178" y="22" width="44" height="18" rx="6" fill={u('pink')} {...S} />
    <rect x="8" y="36" width="244" height="136" rx="24" fill={u('pink')} {...S} />
    <path d="M10 68h240v34H10Z" fill={u('metal')} {...S} />
    <path d="M22 48q60-8 130-3" stroke="#fff" strokeWidth="5" opacity=".65" fill="none" strokeLinecap="round" />
    <circle cx="128" cy="104" r="62" fill={u('metal')} {...S} /><circle cx="128" cy="104" r="48" fill="#39434c" {...S} />
    <circle cx="128" cy="104" r="36" fill={u('lens')} {...S} /><ellipse cx="114" cy="90" rx="10" ry="7" fill="#fff" opacity=".9" transform="rotate(-35 114 90)" /><circle cx="141" cy="119" r="4" fill="#fff" opacity=".7" />
    <rect x="200" y="46" width="36" height="18" rx="4" fill="#dff3ff" {...S} /><circle cx="34" cy="86" r="8" fill="#e4574c" {...S} />
    <text x="212" y="152" textAnchor="middle" fontFamily="Fredoka" fontSize="15" fontWeight="600" fill="#fff">GINA-29</text>
  </svg>
)

export const MusicArt = ({ spin }: { spin: boolean }) => (
  <svg viewBox="0 0 280 200">
    <path d="M62 44V20q0-12 12-12h132q12 0 12 12v24" fill="none" stroke={K} strokeWidth="18" /><path d="M62 44V20q0-12 12-12h132q12 0 12 12v24" fill="none" stroke="#c4ced5" strokeWidth="10" />
    <rect x="8" y="36" width="264" height="156" rx="22" fill={u('butter')} {...S} />
    <path d="M22 48q80-7 160-3" stroke="#fff" strokeWidth="5" opacity=".7" fill="none" strokeLinecap="round" />
    <rect x="64" y="56" width="152" height="94" rx="12" fill="#fff7e4" {...S} /><path d="M72 66h136v18H72Z" fill="#8fd0f2" /><text x="140" y="80" textAnchor="middle" fontFamily="Gaegu" fontSize="17" fontWeight="700" fill={K}>mixtape buat Gina</text>
    <rect x="82" y="92" width="116" height="42" rx="21" fill="#5a4636" {...S} />
    {[104, 176].map((x) => <g key={x} className={spin ? 'spin' : ''}><circle cx={x} cy="113" r="16" fill="#fff" {...S} /><path d={`M${x} 99v28M${x - 12} 106l24 14M${x - 12} 120l24-14`} {...S} strokeWidth="3" /></g>)}
    {[36, 244].map((x) => <g key={x}><circle cx={x} cy="103" r="21" fill="#4b4b55" {...S} />{[-9, -3, 3, 9].map((d) => <path key={d} d={`M${x - 14} ${103 + d}h28`} stroke="#8d8d99" strokeWidth="2.5" />)}</g>)}
    {[86, 116, 146, 176].map((x, i) => <rect key={x} x={x} y="161" width="22" height="20" rx="5" fill={u(i === 1 ? 'pink' : 'metal')} {...S} />)}
  </svg>
)

export const CatArt = ({ happy }: { happy: boolean }) => (
  <svg viewBox="0 0 240 200">
    <g className="tail"><path d="M180 160c48 4 52-52 24-70" fill="none" stroke={K} strokeWidth="27" strokeLinecap="round" /><path d="M180 160c48 4 52-52 24-70" fill="none" stroke="#f6b45f" strokeWidth="20" strokeLinecap="round" /></g>
    <path d="M62 120c-10 30-8 66 20 68h94c32-4 34-62-8-78Z" fill={u('orange')} {...S} />
    <path d="M150 116q20 14 14 36M168 122q16 16 12 30" stroke="#c9772f" strokeWidth="7" fill="none" strokeLinecap="round" />
    <path d="M34 72 36 14l38 28q18-5 36 0l38-28 2 58c14 76-126 78-116 0Z" fill={u('orange')} {...S} />
    <path d="M44 30l5 28 18-12ZM140 30l-5 28-18-12Z" fill="#f49aab" />
    <path d="M92 44v18M76 46l4 16M108 46l-4 16" stroke="#c9772f" strokeWidth="6" strokeLinecap="round" />
    <ellipse cx="92" cy="102" rx="30" ry="20" fill="#fff7e8" />
    {happy ? <path d="M54 84q12-15 24 0M106 84q12-15 24 0" fill="none" {...S} strokeWidth="4.5" />
      : [66, 118].map((x) => <g key={x}><ellipse cx={x} cy="82" rx="9" ry="12" fill={K} /><circle cx={x - 3} cy="77" r="4" fill="#fff" /></g>)}
    <path d="M87 94h10l-5 6ZM80 106q6 8 12-4q6 12 12 4" fill="#c9637e" {...S} strokeWidth="2.5" />
    <g fill="#f49aab" opacity=".8"><ellipse cx="51" cy="102" rx="10" ry="6" /><ellipse cx="133" cy="102" rx="10" ry="6" /></g>
    <path d="M46 126q46 20 92 0" fill="none" stroke="#4b9bcf" strokeWidth="10" strokeLinecap="round" /><circle cx="92" cy="142" r="10" fill={u('gold')} {...S} strokeWidth="2.5" />
    <path d="M88 184v-22M118 186v-22" {...S} />
  </svg>
)

export const BunnyArt = () => (
  <svg viewBox="0 0 170 240">
    {[[58, -10], [112, 10]].map(([x, r]) => <g key={x} transform={`rotate(${r} ${x} 60)`}><ellipse cx={x} cy="58" rx="20" ry="52" fill={u('white')} {...S} /><ellipse cx={x} cy="60" rx="8" ry="35" fill="#f9b6c4" /></g>)}
    <ellipse cx="85" cy="186" rx="52" ry="46" fill={u('white')} {...S} /><ellipse cx="54" cy="226" rx="22" ry="11" fill={u('white')} {...S} /><ellipse cx="116" cy="226" rx="22" ry="11" fill={u('white')} {...S} />
    <path d="M46 160q39 26 78 0l6 44q-45 24-90 0Z" fill={u('leather')} {...S} /><rect x="68" y="182" width="34" height="24" rx="6" fill="#fff7e4" {...S} strokeWidth="2.5" />
    <circle cx="85" cy="118" r="48" fill={u('white')} {...S} />
    {[68, 102].map((x) => <g key={x}><ellipse cx={x} cy="114" rx="6.5" ry="9" fill={K} /><circle cx={x - 2} cy="110" r="3" fill="#fff" /></g>)}
    <path d="M80 128h10l-5 5ZM78 138q4 5 7-3q3 8 7 3" fill="#c9637e" {...S} strokeWidth="2.5" />
    <g fill="#f9b6c4"><ellipse cx="56" cy="132" rx="9" ry="6" /><ellipse cx="114" cy="132" rx="9" ry="6" /></g>
  </svg>
)

export const MatchaArt = ({ level }: { level: number }) => (
  <svg viewBox="0 0 150 200">
    <ellipse cx="75" cy="188" rx="58" ry="10" fill="#c9a06b" {...S} />
    <path d="M94 50 116 6" stroke={K} strokeWidth="15" strokeLinecap="round" /><path d="M94 50 116 6" stroke="#f193a9" strokeWidth="8" strokeLinecap="round" />
    <clipPath id="cup"><path d="M29 52h92l-11 126q-35 10-70 0Z" /></clipPath>
    <path d="M24 46h102l-13 136q-38 12-76 0Z" fill="#eaf8ff" opacity=".7" />
    <g clipPath="url(#cup)"><g style={{ transform: `translateY(${(3 - level) * 38}px)`, transition: 'transform .7s' }}>
      <rect x="20" y="70" width="112" height="130" fill="#9cc56a" /><rect x="20" y="70" width="112" height="20" fill="#f3f0d8" />
      {level > 0 && <path d="M38 98l24-6 6 22-24 6ZM78 108l22 6-7 22-22-7Z" fill="#fff" opacity=".45" />}</g>
      {level === 0 && <text x="75" y="172" textAnchor="middle" fontSize="34">💙</text>}</g>
    <path d="M24 46h102l-13 136q-38 12-76 0Z" fill="none" {...S} /><ellipse cx="75" cy="46" rx="51" ry="9" fill="none" {...S} />
    <path d="M38 64l8 100" stroke="#fff" strokeWidth="7" strokeLinecap="round" opacity=".8" />
  </svg>
)

export const LampArt = ({ on }: { on: boolean }) => (
  <svg viewBox="0 0 150 210">
    {on && <circle cx="75" cy="92" r="72" fill="#ffe98a" opacity=".35" />}
    <path d="M45 34q30-46 60 0" fill="none" {...S} strokeWidth="6" /><path d="M34 52 48 28h54l14 24Z" fill={u('leather')} {...S} />
    <path d="M38 52h74l8 100H30Z" fill={on ? '#fff0a8' : '#68747c'} {...S} />
    {on && <path d="M75 82q22 30 0 50q-22-20 0-50Z" fill="#ff9d3b" className="flame" />}
    <path d="M52 52 46 152M98 52l6 100" {...S} strokeWidth="5" /><path d="M22 152h106l8 28H14Z" fill={u('leather')} {...S} />
  </svg>
)
export const FlaskArt = () => (
  <svg viewBox="0 0 110 140"><path d="M42 10h26v36l32 70q7 18-12 18H22Q3 134 10 116l32-70Z" fill="#eaf8ff" opacity=".85" />
    <path d="M27 86h56l14 30q5 12-9 12H22q-14 0-9-12Z" fill="#62c6d8" /><ellipse cx="55" cy="86" rx="28" ry="5" fill="#b4eaf2" />
    <g fill="#fff"><circle cx="45" cy="104" r="6" /><circle cx="66" cy="115" r="4" /><circle cx="56" cy="68" r="4" fill="#62c6d8" /></g>
    <path d="M42 10h26v36l32 70q7 18-12 18H22Q3 134 10 116l32-70ZM36 10h38" fill="none" {...S} /><path d="M32 104 46 72" stroke="#fff" strokeWidth="6" strokeLinecap="round" />
  </svg>
)
export const FlowerArt = () => (
  <svg viewBox="0 0 160 210">{[[44, 54], [118, 46], [82, 24]].map(([x, y], i) => <g key={i}><path d={`M80 150Q${x} 110 ${x} ${y}`} stroke="#3f7a4c" strokeWidth="7" fill="none" />
    <path d={`M${(x + 80) / 2} ${110 - i * 6}q${i === 1 ? 30 : -30}-18 ${i === 1 ? 36 : -36} 8q-20 14-36-8`} fill="#6aa65c" {...S} strokeWidth="2.5" />
    {[0, 60, 120, 180, 240, 300].map((a) => <ellipse key={a} cx={x} cy={y - 15} rx="10" ry="16" fill="#cfe9ff" {...S} strokeWidth="2.5" transform={`rotate(${a} ${x} ${y})`} />)}<circle cx={x} cy={y} r="9" fill={u('butter')} {...S} strokeWidth="2.5" /></g>)}
    <path d="M46 132h68v12q14 14 10 40-4 22-20 22H56q-16 0-20-22-4-26 10-40Z" fill="#bfe8ff" opacity=".85" {...S} /><path d="M50 158q-4 22 6 34" stroke="#fff" strokeWidth="7" fill="none" strokeLinecap="round" />
  </svg>
)
export const CompassArt = ({ deg }: { deg: number }) => (
  <svg viewBox="0 0 160 180"><circle cx="80" cy="162" r="15" fill="none" stroke="#a8741f" strokeWidth="8" />
    <circle cx="80" cy="80" r="74" fill={u('gold')} {...S} /><circle cx="80" cy="80" r="60" fill="#fff7e4" {...S} />
    {Array.from({ length: 24 }, (_, i) => <path key={i} d="M80 24v7" stroke={K} strokeWidth="2" transform={`rotate(${i * 15} 80 80)`} />)}
    <g fontFamily="Fredoka" fontWeight="600" fontSize="15" textAnchor="middle" fill={K}><text x="80" y="46">N</text><text x="80" y="126">S</text><text x="39" y="85">W</text><text x="121" y="85">E</text></g>
    <g style={{ transform: `rotate(${deg}deg)`, transformOrigin: '80px 80px', transition: 'transform 1.4s cubic-bezier(.2,1.6,.3,1)' }}>
      <path d="M80 30l12 50H68Z" fill="#e4574c" {...S} strokeWidth="2.5" /><path d="M80 130l-12-50h24Z" fill="#4b9bcf" {...S} strokeWidth="2.5" /></g>
    <circle cx="80" cy="80" r="7" fill={u('gold')} {...S} strokeWidth="2.5" /><path d="M42 50q18-26 46-24" stroke="#fff" strokeWidth="6" fill="none" strokeLinecap="round" />
  </svg>
)
export const PencilArt = () => (
  <svg viewBox="0 0 320 34"><path d="M4 17 40 4v26Z" fill="#f0cfa0" {...S} strokeWidth="2.5" /><path d="M4 17l13-5v10Z" fill={K} />
    <path d="M40 4h220v26H40Z" fill="#5c9a6a" {...S} strokeWidth="2.5" /><path d="M40 11h220" stroke="#a6d3a9" strokeWidth="5" /><path d="M260 4h24v26h-24Z" fill={u('gold')} {...S} strokeWidth="2.5" />
    <path d="M284 4h20q12 13 0 26h-20Z" fill={u('pink')} {...S} strokeWidth="2.5" /><text x="150" y="26" fontFamily="Fredoka" fontSize="10" fill="#fff7e4">HB · untuk menulis hal baik</text>
  </svg>
)

/** ikon kecil untuk perangko & tiket */
export function Icon({ k }: { k: string }) {
  const body: Record<string, React.ReactNode> = {
    cat: <><path d="M14 30 16 8l12 10h8l12-10 2 22c2 28-38 28-36 0Z" fill="#f6b45f" {...S} /><path d="M23 30v4M41 30v4M28 40q4 4 8 0" {...S} fill="none" /></>,
    butterfly: <Butterfly x={32} y={34} s={0.6} />,
    bunny: <><ellipse cx="24" cy="17" rx="7" ry="16" fill="#fff" {...S} /><ellipse cx="40" cy="17" rx="7" ry="16" fill="#fff" {...S} /><circle cx="32" cy="42" r="19" fill="#fff" {...S} /><path d="M25 40v3M39 40v3M29 49q3 3 6 0" {...S} fill="none" /></>,
    staff: <><path d="M18 58 40 24" {...S} strokeWidth="6" /><circle cx="44" cy="17" r="12" fill="none" stroke="#e5b84b" strokeWidth="6" /><circle cx="44" cy="17" r="5" fill="#e4574c" {...S} strokeWidth="2" /></>,
    flask: <path d="M26 6h12v18l16 28q3 8-6 8H16q-9 0-6-8l16-28ZM20 42h24" fill="#8fe0c8" {...S} />,
    castle: <><path d="M8 46V26l8-12 8 12v6h6V18l8-12 8 12v14h10v14q-24 18-48 0Z" fill="#c8b6e8" {...S} /><path d="M16 54l-6 8M46 54l6 8" {...S} strokeWidth="5" /></>,
    plum: <>{[0, 72, 144, 216, 288].map((a) => <circle key={a} cx="32" cy="18" r="11" fill="#e4574c" {...S} strokeWidth="2.5" transform={`rotate(${a} 32 32)`} />)}<circle cx="32" cy="32" r="8" fill="#ffd96a" {...S} strokeWidth="2.5" /></>,
    star: <path d="m32 5 8 18 20 2-15 13 5 20-18-11-18 11 5-20L4 25l20-2Z" fill="#ffd96a" {...S} />,
  }
  return <svg viewBox="0 0 64 64" className="icon">{body[k]}</svg>
}
