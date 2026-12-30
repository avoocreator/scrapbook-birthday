// Semua ilustrasi digambar sendiri (SVG)
const S = { stroke: '#5b4636', strokeWidth: 4, strokeLinejoin: 'round', strokeLinecap: 'round' } as const

export const BookArt = () => (
  <svg viewBox="0 0 260 320"><rect x="22" y="14" width="226" height="298" rx="18" fill="#fff6e8" {...S} />
    <rect x="10" y="6" width="226" height="298" rx="18" fill="#8fd0f2" {...S} />
    {[40, 90, 140, 190, 240].map((y) => <rect key={y} x="0" y={y} width="30" height="14" rx="7" fill="#e8eef3" {...S} />)}
    <rect x="52" y="44" width="150" height="86" rx="12" fill="#fff6e8" {...S} transform="rotate(-2 127 87)" />
    <text x="127" y="82" textAnchor="middle" fontFamily="Gaegu" fontSize="28" fontWeight="700" fill="#2f6f99">Buku Kecil</text>
    <text x="127" y="112" textAnchor="middle" fontFamily="Gaegu" fontSize="28" fontWeight="700" fill="#2f6f99">untuk Gina</text>
    <Butterfly x={125} y={215} s={1.5} />
    <rect x="160" y="-2" width="70" height="24" fill="#ffe29a" opacity=".85" transform="rotate(28 195 10)" />
  </svg>
)
export const Butterfly = ({ x = 0, y = 0, s = 1, c = '#fff', d = '#ffc94d' }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M0 0C-12-34-46-30-38-6c-12 14 8 36 38 6Z" fill={c} {...S} strokeWidth="3" />
    <path d="M0 0C12-34 46-30 38-6 50 8 30 30 0 0Z" fill={c} {...S} strokeWidth="3" />
    <circle cx="-22" cy="-10" r="6" fill={d} /><circle cx="22" cy="-10" r="6" fill={d} />
    <path d="M0-12V16M0-12l-8-12M0-12l8-12" {...S} strokeWidth="4" fill="none" />
  </g>
)
export const CameraArt = () => (
  <svg viewBox="0 0 220 160"><rect x="40" y="10" width="56" height="30" rx="8" fill="#cfd9e0" {...S} />
    <rect x="8" y="30" width="204" height="122" rx="22" fill="#f6b8c6" {...S} />
    <rect x="8" y="58" width="204" height="18" fill="#fff6e8" {...S} />
    <circle cx="112" cy="96" r="44" fill="#dfe8ee" {...S} /><circle cx="112" cy="96" r="27" fill="#3d5a73" {...S} />
    <circle cx="102" cy="86" r="8" fill="#fff" /><rect x="162" y="40" width="32" height="14" rx="4" fill="#fff" {...S} />
  </svg>
)
export const MusicArt = ({ spin }: { spin: boolean }) => (
  <svg viewBox="0 0 220 170"><rect x="8" y="26" width="204" height="136" rx="18" fill="#ffe29a" {...S} />
    <path d="M40 26 70 4h80l30 22" fill="none" {...S} />
    <rect x="30" y="46" width="160" height="78" rx="12" fill="#fff6e8" {...S} />
    {[70, 150].map((x) => <g key={x} className={spin ? 'spin' : ''}><circle cx={x} cy="85" r="24" fill="#8fd0f2" {...S} /><path d={`M${x} 67v36M${x - 18} 85h36`} {...S} /></g>)}
    {[60, 90, 120, 150].map((x) => <circle key={x} cx={x} cy="143" r="8" fill="#f6b8c6" {...S} />)}
  </svg>
)
export const CatArt = ({ happy }: { happy: boolean }) => (
  <svg viewBox="0 0 220 180"><path className="tail" d="M170 140c40 0 40-50 20-60" fill="none" stroke="#5b4636" strokeWidth="24" strokeLinecap="round" />
    <path className="tail" d="M170 140c40 0 40-50 20-60" fill="none" stroke="#ffd49a" strokeWidth="16" strokeLinecap="round" />
    <ellipse cx="115" cy="130" rx="72" ry="44" fill="#ffd49a" {...S} />
    <path d="M32 70 34 18l34 26h24l32-26 4 52c8 70-104 70-96 0Z" fill="#ffd49a" {...S} />
    {happy ? <path d="M52 78q10-12 20 0M90 78q10-12 20 0" fill="none" {...S} />
      : <g fill="#5b4636"><circle cx="62" cy="76" r="6" /><circle cx="100" cy="76" r="6" /></g>}
    <path d="M74 92q7 8 7 0q0 8 7 0" fill="none" {...S} />
    <circle cx="48" cy="92" r="8" fill="#f6b8c6" /><circle cx="114" cy="92" r="8" fill="#f6b8c6" />
  </svg>
)
export const BunnyArt = () => (
  <svg viewBox="0 0 160 220"><ellipse cx="55" cy="52" rx="18" ry="48" fill="#fff" {...S} transform="rotate(-10 55 52)" /><ellipse cx="105" cy="52" rx="18" ry="48" fill="#fff" {...S} transform="rotate(10 105 52)" />
    <ellipse cx="55" cy="54" rx="7" ry="32" fill="#f6b8c6" transform="rotate(-10 55 54)" /><ellipse cx="105" cy="54" rx="7" ry="32" fill="#f6b8c6" transform="rotate(10 105 54)" />
    <ellipse cx="80" cy="172" rx="50" ry="44" fill="#fff" {...S} /><circle cx="80" cy="110" r="46" fill="#fff" {...S} />
    <g fill="#5b4636"><circle cx="64" cy="106" r="5" /><circle cx="96" cy="106" r="5" /></g><path d="M74 120q6 7 6 0q0 7 6 0" fill="none" {...S} />
    <rect x="58" y="166" width="44" height="30" rx="8" fill="#8fd0f2" {...S} />
  </svg>
)
export const MatchaArt = ({ level }: { level: number }) => (
  <svg viewBox="0 0 140 170"><path d="M92 40 112 4" stroke="#f48aa3" strokeWidth="9" strokeLinecap="round" />
    <path d="M24 40h92l-12 120H36Z" fill="#fff" {...S} />
    <clipPath id="cup"><path d="M28 44h84l-11 112H39Z" /></clipPath>
    <g clipPath="url(#cup)"><rect x="20" y={60 + (3 - level) * 32} width="100" height="120" fill="#a8cf7a" style={{ transition: 'y .6s' }} />
      {level === 0 && <text x="70" y="148" textAnchor="middle" fontSize="30">💙</text>}</g>
    <path d="M24 40h92l-12 120H36Z" fill="none" {...S} />
    {level > 0 && <g fill="#5b4636"><circle cx="55" cy="112" r="4" /><circle cx="85" cy="112" r="4" /><path d="M62 122q8 8 16 0" fill="none" {...S} /></g>}
  </svg>
)
export const LampArt = ({ on }: { on: boolean }) => (
  <svg viewBox="0 0 150 220"><path d="M75 90v106" {...S} strokeWidth="10" /><ellipse cx="75" cy="202" rx="48" ry="12" fill="#8fd0f2" {...S} />
    <path d="M36 18h78l28 76H8Z" fill={on ? '#ffe29a' : '#b9a98a'} {...S} />
  </svg>
)
export const FlaskArt = () => (
  <svg viewBox="0 0 100 130"><path d="M38 8h24v34l30 68q6 14-10 14H18Q2 124 8 110l30-68Z" fill="#eaf6fc" {...S} />
    <path d="M24 82h52l13 30q3 8-6 8H17q-9 0-6-8Z" fill="#8fd0f2" /><circle cx="42" cy="96" r="5" fill="#fff" /><circle cx="58" cy="70" r="4" fill="#8fd0f2" />
    <path d="M32 8h36" {...S} />
  </svg>
)
export const FlowerArt = () => (
  <svg viewBox="0 0 140 190">{[[40, 50], [100, 40], [70, 20]].map(([x, y], i) => <g key={i}><path d={`M70 130L${x} ${y}`} stroke="#6f9e62" strokeWidth="6" />
    {[0, 72, 144, 216, 288].map((a) => <ellipse key={a} cx={x} cy={y - 13} rx="9" ry="14" fill="#cfe6fb" {...S} strokeWidth="2.5" transform={`rotate(${a} ${x} ${y})`} />)}<circle cx={x} cy={y} r="7" fill="#ffc94d" /></g>)}
    <path d="M42 118h56l-8 66H50Z" fill="#f6b8c6" {...S} />
  </svg>
)
