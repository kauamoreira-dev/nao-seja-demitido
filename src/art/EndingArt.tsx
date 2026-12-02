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

function FuncionarioDoMes() {
  return (
    <Frame label="Seu retrato emoldurado no quadro de Funcionário do Mês, com faixa e estrela">
      <rect width="320" height="240" fill="#EFE8D8" />
      <g className="art-swing" style={{ transformOrigin: '160px 18px' }}>
        <path d="M160 18 L112 46 M160 18 L208 46" stroke={INK} strokeWidth={3} />
        <circle cx="160" cy="18" r="5" fill={INK} />
        <rect x="96" y="46" width="128" height="150" fill={Y} transform="translate(7 6)" />
        <rect x="96" y="46" width="128" height="150" fill="#8B5A2B" stroke={INK} strokeWidth={5} />
        <rect x="110" y="60" width="100" height="100" fill={CREAM} stroke={INK} strokeWidth={3} />
        <g transform="translate(70 22) scale(1)">
          <PlayerFace mood="feliz" />
        </g>
        <rect x="106" y="168" width="108" height="20" fill={INK} />
        <text x="160" y="182" textAnchor="middle" fill={Y} fontFamily="'Bricolage Grotesque Variable', sans-serif" fontWeight={800} fontSize={11}>
          FUNCIONÁRIO DO MÊS
        </text>
      </g>
      <g transform="translate(232 150) rotate(12)">
        <path d="M0 -26 L7 -8 L26 -8 L11 4 L17 23 L0 12 L-17 23 L-11 4 L-26 -8 L-7 -8 Z" fill={Y} stroke={INK} strokeWidth={3} strokeLinejoin="round" />
      </g>
      <g transform="translate(64 168)">
        <path d="M0 0 h32 v40 l-16 -10 l-16 10 z" fill={C} stroke={INK} strokeWidth={3} strokeLinejoin="round" />
        <circle cx="16" cy="0" r="18" fill={Y} stroke={INK} strokeWidth={3} />
        <text x="16" y="5" textAnchor="middle" fill={INK} fontFamily="'Bricolage Grotesque Variable', sans-serif" fontWeight={800} fontSize={14}>
          1º
        </text>
      </g>
    </Frame>
  )
}

function Promovido() {
  return (
    <Frame label="Roberto entrega um crachá novo de Analista de Requisitos">
      <rect width="320" height="240" fill={Y} />
      <g opacity={0.25} stroke={INK} strokeWidth={3}>
        {Array.from({ length: 12 }, (_, i) => (
          <path key={i} d="M160 120 L160 -40" transform={`rotate(${i * 30} 160 120)`} />
        ))}
      </g>
      <g transform="translate(8 60)">
        <Portrait who="roberto" expression="feliz" size={170} decorative />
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
        <text x="55" y="148" textAnchor="middle" fill={INK} fontFamily="'Bricolage Grotesque Variable', sans-serif" fontWeight={800} fontSize={11}>
          ANALISTA DE
        </text>
        <text x="55" y="161" textAnchor="middle" fill={INK} fontFamily="'Bricolage Grotesque Variable', sans-serif" fontWeight={800} fontSize={11}>
          REQUISITOS
        </text>
      </g>
    </Frame>
  )
}

function Efetivado() {
  return (
    <Frame label="Contrato assinado com carimbo de efetivado e uma caneta">
      <rect width="320" height="240" fill="#E3D9C4" />
      <g transform="rotate(-4 160 120)">
        <rect x="70" y="18" width="180" height="210" fill={INK} transform="translate(6 6)" />
        <rect x="70" y="18" width="180" height="210" fill="#fff" stroke={INK} strokeWidth={4} />
        <text x="160" y="46" textAnchor="middle" fill={INK} fontFamily="'Bricolage Grotesque Variable', sans-serif" fontWeight={800} fontSize={13}>
          CONTRATO DE TRABALHO
        </text>
        <g stroke="#B9B1A3" strokeWidth={3} strokeLinecap="round">
          {[64, 76, 88, 100, 112, 124].map((y) => (
            <path key={y} d={`M88 ${y}h${y % 24 ? 144 : 110}`} />
          ))}
        </g>
        <path d="M96 182 q14 -22 26 -2 q10 14 22 -6 q8 -10 18 4" stroke="#2747A8" strokeWidth={3} fill="none" strokeLinecap="round" />
        <path d="M88 192h90" stroke={INK} strokeWidth={2} />
        <g transform="rotate(-14 196 160)" className="art-stamp">
          <rect x="146" y="140" width="100" height="36" rx="5" fill="none" stroke={C} strokeWidth={4} />
          <text x="196" y="165" textAnchor="middle" fill={C} fontFamily="'Bricolage Grotesque Variable', sans-serif" fontWeight={800} fontSize={17}>
            EFETIVADO
          </text>
        </g>
      </g>
      <g transform="translate(236 150) rotate(38)">
        <rect width="16" height="78" rx="4" fill={Y} stroke={INK} strokeWidth={3} />
        <path d="M0 78 L8 96 L16 78 Z" fill={CREAM} stroke={INK} strokeWidth={3} strokeLinejoin="round" />
      </g>
    </Frame>
  )
}

function UltimaChance() {
  return (
    <Frame label="Crachá pendurado por um fio desfiado, com um post-it escrito uma semana">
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
          1 semana.
        </text>
        <text x="39" y="50" textAnchor="middle" fill={INK} fontFamily="'Bricolage Grotesque Variable', sans-serif" fontWeight={800} fontSize={15}>
          UMA.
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
        PERTENCES — NOVATO(A)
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

const MAP: Record<EndingId, () => React.ReactElement> = {
  'funcionario-do-mes': FuncionarioDoMes,
  promovido: Promovido,
  efetivado: Efetivado,
  'ultima-chance': UltimaChance,
  demitido: Demitido,
  esgotado: Esgotado,
}

export function EndingArt({ ending }: { ending: EndingId }) {
  const Art = MAP[ending]
  return <Art />
}
