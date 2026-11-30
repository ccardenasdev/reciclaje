const W = 240
const H = 120

function oscurecer(hex, cuanto) {
  const n = parseInt(hex.slice(1), 16)
  const c = (v) => Math.max(0, Math.round(v * (1 - cuanto)))
  return `rgb(${c(n >> 16)}, ${c((n >> 8) & 255)}, ${c(n & 255)})`
}

// Placa isométrica: la cara de arriba es un rombo y lo de "children" se dibuja sobre ella en un cuadro de 100 x 100.
export function Placa({ color, grosor = 16, children, transparente = false }) {
  const t = grosor
  return (
    <svg viewBox={`0 0 ${W} ${H + t}`} width={W} height={H + t} className="parte-svg">
      {!transparente && (
        <>
          <polygon points={`0,${H / 2} ${W / 2},${H} ${W / 2},${H + t} 0,${H / 2 + t}`} fill={oscurecer(color, 0.28)} />
          <polygon points={`${W / 2},${H} ${W},${H / 2} ${W},${H / 2 + t} ${W / 2},${H + t}`} fill={oscurecer(color, 0.42)} />
          <polygon points={`0,${H / 2} ${W / 2},0 ${W},${H / 2} ${W / 2},${H}`} fill={color} />
        </>
      )}
      <g transform={`matrix(${W / 200} ${-H / 200} ${W / 200} ${H / 200} 0 ${H / 2})`}>{children}</g>
    </svg>
  )
}

const lineas = (n, color, desde = 18, paso = 9) =>
  Array.from({ length: n }, (_, i) => (
    <line key={i} x1="8" y1={desde + i * paso} x2="92" y2={desde + i * paso} stroke={color} strokeWidth="1.4" />
  ))

export const CartonPlaca = () => (
  <Placa color="#c38b52" grosor={20}>
    <rect x="44" y="0" width="12" height="100" fill="#e6c48f" />
    <rect x="0" y="44" width="100" height="12" fill="#e6c48f" opacity="0.7" />
  </Placa>
)
export const PapelPlaca = () => (
  <Placa color="#f6f2e7" grosor={12}>
    {lineas(8, '#b9cbe6')}
  </Placa>
)
export const PlasticoPlaca = () => (
  <Placa color="#4fd1bd" grosor={14}>
    {[[25, 25], [70, 30], [35, 70], [75, 72]].map(([x, y]) => (
      <circle key={`${x}${y}`} cx={x} cy={y} r="11" fill="#2e6bd8" stroke="#fff" strokeWidth="2" />
    ))}
  </Placa>
)
export const MetalPlaca = () => (
  <Placa color="#c3ccd4" grosor={14}>
    {[[28, 28], [72, 28], [28, 72], [72, 72]].map(([x, y]) => (
      <g key={`${x}${y}`}>
        <circle cx={x} cy={y} r="15" fill="#e8edf1" stroke="#8b959e" strokeWidth="2" />
        <circle cx={x} cy={y} r="5" fill="#8b959e" />
      </g>
    ))}
  </Placa>
)
export const VidrioPlaca = () => (
  <Placa color="#3fb47c" grosor={16}>
    <circle cx="50" cy="50" r="26" fill="#7cff6b" opacity="0.45" />
    <circle cx="50" cy="50" r="12" fill="#e8fff0" opacity="0.6" />
  </Placa>
)

export const Contraportada = () => <Placa color="#1d4fb0" grosor={8} />
export const Hojas = () => (
  <Placa color="#ffffff" grosor={28}>
    <line x1="16" y1="0" x2="16" y2="100" stroke="#ff7a7a" strokeWidth="1.6" />
    {lineas(9, '#9fc0ee', 12, 9.5)}
  </Placa>
)
export const Espiral = () => (
  <Placa color="#000000" transparente>
    {Array.from({ length: 12 }, (_, i) => (
      <ellipse key={i} cx="5" cy={8 + i * 7.6} rx="7" ry="3" fill="none" stroke="#9aa6b0" strokeWidth="2.6" />
    ))}
  </Placa>
)
export const Portada = () => (
  <Placa color="#2e6bd8" grosor={8}>
    <rect x="30" y="24" width="52" height="30" rx="3" fill="#ffffff" />
    <rect x="36" y="32" width="38" height="3" fill="#2e6bd8" />
    <rect x="36" y="40" width="28" height="3" fill="#9fc0ee" />
  </Placa>
)

export const Base = () => (
  <Placa color="#5b6470" grosor={14}>
    {Array.from({ length: 4 }, (_, f) =>
      Array.from({ length: 8 }, (_, c) => (
        <rect key={`${f}-${c}`} x={10 + c * 10.5} y={14 + f * 11} width="8" height="8" rx="1.5" fill="#2b2f36" />
      )),
    )}
    <rect x="34" y="66" width="32" height="20" rx="3" fill="#4a525c" />
  </Placa>
)
export const Tarjeta = () => (
  <Placa color="#1f8a4c" grosor={6}>
    <path d="M10 20 H60 V50 H90 M20 80 H45 V60 M70 10 V35" stroke="#ffd24d" strokeWidth="2" fill="none" />
    <rect x="35" y="28" width="22" height="22" fill="#1b1f24" />
    <rect x="65" y="60" width="16" height="12" fill="#1b1f24" />
    <rect x="14" y="56" width="12" height="16" fill="#c9a227" />
  </Placa>
)
export const Tapa = () => (
  <Placa color="#2b2f36" grosor={8}>
    <rect x="8" y="8" width="84" height="84" rx="3" fill="#3a8dde" />
    <rect x="8" y="8" width="84" height="40" fill="#6fb6ff" opacity="0.35" />
  </Placa>
)

// Figuras de pie: todas comparten el mismo marco (120 x 300) para que armadas coincidan exacto.
const Marco = ({ children }) => (
  <svg viewBox="0 0 120 300" width="150" height="375" className="parte-svg">
    {children}
  </svg>
)

const CUERPO_BOTELLA = 'M48 34 h24 v18 c0 10 26 22 26 48 v170 c0 14 -10 22 -24 22 h-28 c-14 0 -24 -8 -24 -22 v-170 c0 -26 26 -38 26 -48 z'

export const BotellaCuerpo = () => (
  <Marco>
    <defs>
      <linearGradient id="pet" x1="0" x2="1">
        <stop offset="0" stopColor="#8ff0e0" stopOpacity="0.55" />
        <stop offset="0.5" stopColor="#d9fff8" stopOpacity="0.8" />
        <stop offset="1" stopColor="#5fd6c4" stopOpacity="0.55" />
      </linearGradient>
    </defs>
    <path d={CUERPO_BOTELLA} fill="url(#pet)" stroke="#2ed3b7" strokeWidth="2.5" />
    <path d="M36 110 v150" stroke="#ffffff" strokeWidth="5" strokeLinecap="round" opacity="0.7" />
    <path d="M28 236 h64 M28 250 h64" stroke="#2ed3b7" strokeWidth="2" opacity="0.6" />
  </Marco>
)
export const BotellaEtiqueta = () => (
  <Marco>
    <rect x="21" y="140" width="78" height="62" rx="4" fill="#ffc94d" />
    <rect x="21" y="150" width="78" height="10" fill="#ff8a3d" />
    <text x="60" y="186" textAnchor="middle" fontSize="15" fontWeight="800" fill="#4a2c05" fontFamily="Outfit, sans-serif">AGUA</text>
  </Marco>
)
export const BotellaTapa = () => (
  <Marco>
    <rect x="44" y="12" width="32" height="24" rx="4" fill="#2e6bd8" />
    {[50, 56, 62, 68].map((x) => <rect key={x} x={x} y="14" width="2.5" height="20" fill="#1d4fb0" />)}
  </Marco>
)

export const AceiteBotella = () => (
  <Marco>
    <path d={CUERPO_BOTELLA} fill="#fff8e6" fillOpacity="0.25" stroke="#f5deb3" strokeWidth="3" />
    <path d="M36 110 v150" stroke="#ffffff" strokeWidth="5" strokeLinecap="round" opacity="0.5" />
  </Marco>
)
export const AceiteLiquido = () => (
  <Marco>
    <defs>
      <linearGradient id="aceite" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#ffe08a" />
        <stop offset="1" stopColor="#c97f12" />
      </linearGradient>
    </defs>
    <path d="M24 140 q36 -10 72 0 v128 c0 12 -9 18 -20 18 h-32 c-11 0 -20 -6 -20 -18 z" fill="url(#aceite)" />
    <ellipse cx="60" cy="141" rx="36" ry="6" fill="#ffe9a8" opacity="0.8" />
  </Marco>
)
export const AceiteTapa = () => (
  <Marco>
    <rect x="44" y="12" width="32" height="24" rx="4" fill="#d99a1e" />
    <rect x="44" y="12" width="32" height="7" rx="3" fill="#ffc94d" />
  </Marco>
)

export const GuardianCuerpo = () => (
  <Marco>
    <path d="M18 92 h84 l-8 190 c0 8 -6 12 -14 12 h-40 c-8 0 -14 -4 -14 -12 z" fill="#e11d2e" />
    <path d="M24 92 h8 l-6 190 h-4 z" fill="#ff6b78" opacity="0.6" />
    <g transform="translate(60 190)" fill="none" stroke="#ffffff" strokeWidth="5">
      <circle r="10" cy="-12" />
      <circle r="10" cx="-11" cy="7" />
      <circle r="10" cx="11" cy="7" />
    </g>
    <text x="60" y="258" textAnchor="middle" fontSize="11" fontWeight="800" fill="#ffffff" fontFamily="Outfit, sans-serif">PELIGRO</text>
  </Marco>
)
export const GuardianTapa = () => (
  <Marco>
    <rect x="12" y="72" width="96" height="22" rx="5" fill="#b3121f" />
    <rect x="44" y="76" width="32" height="8" rx="4" fill="#3a0a10" />
  </Marco>
)
export const Agujas = () => (
  <Marco>
    <g transform="rotate(-18 60 120)">
      <rect x="54" y="70" width="12" height="70" rx="2" fill="#f2f2f2" stroke="#9aa6b0" strokeWidth="1.5" />
      <rect x="52" y="64" width="16" height="8" rx="2" fill="#9aa6b0" />
      <line x1="60" y1="140" x2="60" y2="176" stroke="#c9d1d8" strokeWidth="2" />
    </g>
    <g transform="rotate(20 60 120)">
      <rect x="64" y="96" width="9" height="26" rx="3" fill="#7cc4ff" />
      <line x1="68.5" y1="122" x2="68.5" y2="138" stroke="#c9d1d8" strokeWidth="2" />
    </g>
  </Marco>
)
