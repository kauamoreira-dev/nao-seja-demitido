import type { EndingId } from '../engine/types'
import { PlayerFace } from './Badge'
import { Portrait } from './Portrait'

// Uma ilustração exclusiva para cada final.

const INK = '#171717'
const Y = '#FACC15'
const C = '#FF6257'
const CREAM = '#F5F1E8'

function Frame({ children, label }: { children: React.ReactNode; label: string }) {
  return (
    <svg viewBox="0 0 320 240" className="ending-art" role="img" aria-label={label}>
      {children}
    </svg>
  )
}

function Promovido({ bossId, role }: { bossId: string; role: string }) {
  return (
    <Frame label={`O chefe entrega um crachá novo: ${role}`}>
      <rect width="320" height="240" fill={Y} />
      <g opacity={0.25} stroke={INK} strokeWidth={3}>
        {Array.from({ length: 12 }, (_, i) => (
          <path key={i} d="M160 120 L160 -40" transform={`rotate(${i * 30} 160 120)`} />
        ))}
      </g>
      <g transform="translate(8 60)">
        <Portrait who={bossId} expression="feliz" size={170} decorative />
      </g>
      <g transform="translate(176 40) rotate(8)" className="art-pop">
        <rect x="0" y="20" width="110" height="150" rx="10" fill={INK} transform="translate(6 5)" />
        <rect x="0" y="20" width="110" height="150" rx="10" fill="#fff" stroke={INK} strokeWidth={4} />
        <rect x="0" y="20" width="110" height="28" rx="10" fill={C} />
        <rect x="0" y="36" width="110" height="12" fill={C} />
        <rect x="45" y="6" width="20" height="16" rx="3" fill="#C9C2B4" stroke={INK} strokeWidth={3} />
        <g transform="translate(-35 6)">
          <PlayerFace mood="feliz" />
        </g>
        <text x="55" y="152" textAnchor="middle" fill={INK} fontFamily="'Bricolage Grotesque Variable', sans-serif" fontWeight={800} fontSize={role.length > 16 ? 9 : 11}>
          {role.toUpperCase()}
        </text>
      </g>
    </Frame>
  )
}

function Sobreviveu() {
  return (
    <Frame label="Crachá pendurado por um fio desfiado, com um post-it: amanhã tem mais">
      <rect width="320" height="240" fill="#2A2A2E" />
      <rect x="0" y="0" width="320" height="18" fill={INK} />
      <g className="art-dangle" style={{ transformOrigin: '160px 18px' }}>
        <path d="M160 18 L160 70" stroke={Y} strokeWidth={8} />
        <path d="M156 72 l4 -6 l4 6 M154 76 l6 -4 l6 4" stroke={Y} strokeWidth={2} fill="none" />
        <path d="M160 80 L160 92" stroke={Y} strokeWidth={1.5} />
        <rect x="112" y="92" width="96" height="124" rx="8" fill="#fff" stroke={INK} strokeWidth={4} transform="rotate(9 160 92)" />
        <g transform="rotate(9 160 92) translate(70 66)">
          <PlayerFace mood="triste" />
        </g>
      </g>
      <g transform="translate(220 150) rotate(-8)">
        <rect width="78" height="70" fill={Y} />
        <text x="39" y="30" textAnchor="middle" fill={INK} fontFamily="'Bricolage Grotesque Variable', sans-serif" fontWeight={800} fontSize={15}>
          Amanhã
        </text>
        <text x="39" y="50" textAnchor="middle" fill={INK} fontFamily="'Bricolage Grotesque Variable', sans-serif" fontWeight={800} fontSize={15}>
          tem mais.
        </text>
      </g>
    </Frame>
  )
}

function Demitido() {
  return (
    <Frame label="Caixa de papelão com seus pertences: planta, caneca e grampeador">
      <rect width="320" height="240" fill={C} />
      <g stroke={INK} strokeWidth={4} strokeLinejoin="round">
        {/* planta */}
        <path d="M120 96 q-16 -26 0 -46 q4 20 6 26 q4 -30 22 -36 q-6 26 -10 42 z" fill="#3E7D4E" strokeWidth={3} />
        {/* caneca */}
        <rect x="170" y="74" width="34" height="40" rx="4" fill={Y} />
        <path d="M204 84 q14 0 14 12 q0 12 -14 12" fill="none" />
        {/* grampeador */}
        <path d="M206 62 l48 -10 l6 12 l-50 12 z" fill={INK} />
        {/* caixa */}
        <path d="M70 110 L250 110 L240 220 L80 220 Z" fill="#C8955C" />
        <path d="M70 110 L40 86 L216 86 L250 110" fill="#D9A86E" />
        <path d="M70 110 L250 110" />
        <path d="M120 150 h80" stroke="#7A5530" />
      </g>
      <text x="160" y="196" textAnchor="middle" fill={INK} fontFamily="'Bricolage Grotesque Variable', sans-serif" fontWeight={800} fontSize={16}>
        PERTENCES
      </text>
    </Frame>
  )
}

function Esgotado() {
  return (
    <Frame label="Você dormindo em cima do teclado, cercado de canecas de café, com a bateria vazia">
      <rect width="320" height="240" fill="#1E1E21" />
      <rect y="170" width="320" height="70" fill="#5A4030" />
      <path d="M0 170h320" stroke={INK} strokeWidth={4} />
      <rect x="70" y="150" width="180" height="26" rx="4" fill="#3A3A40" stroke={INK} strokeWidth={4} />
      <g transform="translate(70 70) rotate(-70 90 100)">
        <PlayerFace mood="dormindo" />
      </g>
      {[[24, 140], [44, 150], [262, 136], [282, 148], [250, 156]].map(([x, y], i) => (
        <g key={i} transform={`translate(${x} ${y})`}>
          <rect width="22" height="26" rx="3" fill={i % 2 ? CREAM : Y} stroke={INK} strokeWidth={3} />
        </g>
      ))}
      <g transform="translate(232 40)">
        <rect width="62" height="30" rx="5" fill="none" stroke={CREAM} strokeWidth={4} />
        <rect x="62" y="10" width="6" height="10" fill={CREAM} />
        <rect x="6" y="6" width="6" height="18" fill={C} className="art-blink" />
      </g>
      <g fill={CREAM} fontFamily="'Bricolage Grotesque Variable', sans-serif" fontWeight={800} className="art-zzz">
        <text x="150" y="78" fontSize={18}>z</text>
        <text x="166" y="60" fontSize={24}>z</text>
        <text x="186" y="38" fontSize={32}>Z</text>
      </g>
    </Frame>
  )
}

export function EndingArt({ ending, bossId, promotedRole }: { ending: EndingId; bossId: string; promotedRole: string }) {
  switch (ending) {
    case 'promovido':
      return <Promovido bossId={bossId} role={promotedRole} />
    case 'sobreviveu':
      return <Sobreviveu />
    case 'demitido':
      return <Demitido />
    case 'esgotado':
      return <Esgotado />
  }
}
