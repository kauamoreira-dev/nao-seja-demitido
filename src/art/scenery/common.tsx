import type { Light } from './light'

export type { Light }

// Peças comuns dos cenários. Todos os cenários usam viewBox 1600×900 e são recortados
// pelo centro (xMidYMax slice): o miolo de x=200 a x=1000 aparece em qualquer tela.

export const INK = '#171717'
/** Traço suave para o fundo: menos contraste = sensação de distância. */
export const FAR = '#6B635A'
export const W = 1600
export const H = 900

const SKY: Record<Light, [string, string]> = {
  manha: ['#CDEBF5', '#FDF3D6'],
  dia: ['#8FCDEB', '#D8F0F8'],
  tarde: ['#FF9E6B', '#FFD48A'],
  noite: ['#141B33', '#2C3A63'],
}

/** Céu com gradiente, sol/lua, prédios ao longe. `id` precisa ser único na página. */
export function Sky({ light, x, y, w, h, id, city = true }: { light: Light; x: number; y: number; w: number; h: number; id: string; city?: boolean }) {
  const [top, bottom] = SKY[light]
  return (
    <g>
      <defs>
        <linearGradient id={`sky-${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={top} />
          <stop offset="1" stopColor={bottom} />
        </linearGradient>
        <clipPath id={`clip-${id}`}>
          <rect x={x} y={y} width={w} height={h} />
        </clipPath>
      </defs>
      <g clipPath={`url(#clip-${id})`}>
        <rect x={x} y={y} width={w} height={h} fill={`url(#sky-${id})`} />
        {light === 'noite' ? (
          <g>
            <circle cx={x + w * 0.78} cy={y + h * 0.22} r={h * 0.09} fill="#F5F1E8" />
            {[0.12, 0.3, 0.45, 0.6, 0.9].map((f, i) => (
              <circle key={i} cx={x + w * f} cy={y + h * (0.1 + (i % 3) * 0.08)} r="2.5" fill="#F5F1E8" opacity={0.8} />
            ))}
          </g>
        ) : (
          <circle cx={x + w * 0.8} cy={y + h * (light === 'tarde' ? 0.62 : 0.24)} r={h * 0.11} fill={light === 'tarde' ? '#FF6257' : '#FFE27A'} opacity={0.9} />
        )}
        {city && (
          <g fill={light === 'noite' ? '#0D1226' : '#9DB4C4'} opacity={light === 'noite' ? 1 : 0.7}>
            {[0, 0.12, 0.22, 0.36, 0.5, 0.63, 0.76, 0.88].map((f, i) => {
              const bh = h * (0.25 + ((i * 37) % 30) / 100)
              return <rect key={i} x={x + w * f} y={y + h - bh} width={w * 0.11} height={bh} />
            })}
            {light === 'noite' &&
              [0.05, 0.16, 0.27, 0.4, 0.55, 0.68, 0.8, 0.92].map((f, i) => (
                <rect key={`l${i}`} x={x + w * f} y={y + h * (0.62 + (i % 3) * 0.08)} width="10" height="12" fill="#FACC15" opacity={0.85} />
              ))}
          </g>
        )}
      </g>
    </g>
  )
}

/** Escurece e esfria o fundo à noite; aquece no fim da tarde. */
export function LightOverlay({ light, id }: { light: Light; id: string }) {
  if (light === 'dia' || light === 'manha') return null
  return (
    <g pointerEvents="none">
      <defs>
        <radialGradient id={`glow-${id}`} cx="0.5" cy="0.35" r="0.75">
          <stop offset="0" stopColor={light === 'noite' ? '#FFD38A' : '#FFC58A'} stopOpacity={0.18} />
          <stop offset="1" stopColor={light === 'noite' ? '#0B1030' : '#8A3B1F'} stopOpacity={light === 'noite' ? 0.42 : 0.16} />
        </radialGradient>
      </defs>
      <rect width={W} height={H} fill={`url(#glow-${id})`} />
    </g>
  )
}

/** Luminária pendente com cone de luz quente. */
export function PendantLamp({ x, y = 0, len = 120, color = '#FF6257', glow = true }: { x: number; y?: number; len?: number; color?: string; glow?: boolean }) {
  return (
    <g>
      {glow && <path d={`M${x - 46} ${y + len + 34} L${x - 210} ${y + 640} L${x + 210} ${y + 640} L${x + 46} ${y + len + 34} Z`} fill="#FFE9A8" opacity={0.16} />}
      <path d={`M${x} ${y} v${len}`} stroke={INK} strokeWidth={4} />
      <path d={`M${x - 52} ${y + len + 36} q52 -64 104 0 z`} fill={color} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
      <ellipse cx={x} cy={y + len + 40} rx="20" ry="10" fill="#FFE27A" />
    </g>
  )
}

/** Relógio de parede com os ponteiros na hora da cena. */
export function Clock({ x, y, r = 46, time }: { x: number; y: number; r?: number; time: string }) {
  const [h, m] = time.split(':').map(Number)
  return (
    <g>
      <circle cx={x} cy={y} r={r} fill="#fff" stroke={INK} strokeWidth={7} />
      {Array.from({ length: 12 }, (_, i) => (
        <path key={i} d={`M${x} ${y - r + 8} v${i % 3 ? 6 : 12}`} stroke={INK} strokeWidth={i % 3 ? 3 : 5} transform={`rotate(${i * 30} ${x} ${y})`} />
      ))}
      <path d={`M${x} ${y} v${-r * 0.5}`} stroke={INK} strokeWidth={8} strokeLinecap="round" transform={`rotate(${((h % 12) + m / 60) * 30} ${x} ${y})`} />
      <path d={`M${x} ${y} v${-r * 0.75}`} stroke="#FF6257" strokeWidth={5} strokeLinecap="round" transform={`rotate(${m * 6} ${x} ${y})`} />
      <circle cx={x} cy={y} r="6" fill={INK} />
    </g>
  )
}

export function Plant({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M40 0 q-50 -60 -12 -108 q8 52 16 60 q4 -72 48 -92 q-12 60 -20 100 q36 -44 68 -32 q-40 28 -60 76 z" fill="#3E7D4E" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      <path d="M0 0 h100 l-12 96 h-76 z" fill="#FF6257" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
    </g>
  )
}

export function Mug({ x, y, color = '#FACC15', steam = false }: { x: number; y: number; color?: string; steam?: boolean }) {
  return (
    <g>
      {steam && <path className="steam" d={`M${x + 16} ${y - 14} q-10 -16 0 -30 q10 -14 0 -30 M${x + 38} ${y - 14} q-10 -16 0 -30`} fill="none" stroke="#fff" strokeWidth={5} strokeLinecap="round" opacity={0.85} />}
      <rect x={x} y={y} width="54" height="62" rx="8" fill={color} stroke={INK} strokeWidth={6} />
      <path d={`M${x + 54} ${y + 14} q24 0 24 18 q0 18 -24 18`} fill="none" stroke={INK} strokeWidth={6} />
    </g>
  )
}

export function PostIts({ x, y, notes = ['?', '!!', 'sexta'] }: { x: number; y: number; notes?: string[] }) {
  const colors = ['#FACC15', '#FF9E8F', '#9CE0B5']
  return (
    <g>
      {notes.map((t, i) => (
        <g key={i} transform={`translate(${x + i * 70} ${y + (i % 2) * 14}) rotate(${(i % 2 ? 5 : -4)})`}>
          <rect width="60" height="60" fill={colors[i % 3]} stroke={INK} strokeWidth={3} />
          <text x="30" y="38" textAnchor="middle" fontFamily="'Bricolage Grotesque Variable', sans-serif" fontWeight={800} fontSize={t.length > 3 ? 15 : 22} fill={INK}>
            {t}
          </text>
        </g>
      ))}
    </g>
  )
}

/** Figurante simplificado (fundo): cabeça e ombros em cores suaves, sem rosto detalhado. */
export function Extra({ x, y, s = 1, shirt = '#B9C7D6', skin = '#E8C3A0', hair = '#6B4A3A', back = false }: { x: number; y: number; s?: number; shirt?: string; skin?: string; hair?: string; back?: boolean }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} opacity={0.92}>
      <path d="M-60 120 C-56 74 -30 60 0 60 C30 60 56 74 60 120 Z" fill={shirt} stroke={FAR} strokeWidth={4} />
      <circle cx="0" cy="22" r="40" fill={skin} stroke={FAR} strokeWidth={4} />
      <path d={back ? 'M-40 22 C-40 -26 40 -26 40 22 C30 40 -30 40 -40 22 Z' : 'M-40 14 C-36 -24 36 -24 40 14 C24 0 -24 0 -40 14 Z'} fill={hair} />
      {!back && (
        <g fill={FAR}>
          <circle cx="-13" cy="24" r="4" />
          <circle cx="13" cy="24" r="4" />
        </g>
      )}
    </g>
  )
}
