import { useId } from 'react'

// Crachá do jogador — o objeto que representa você no jogo.
// Usado na tela inicial, na introdução, no fim do dia e nos finais.

const INK = '#171717'

export function PlayerFace({ mood = 'neutro' }: { mood?: 'neutro' | 'feliz' | 'triste' | 'dormindo' }) {
  return (
    <g>
      <path d="M60 128 C62 108 76 100 90 100 C104 100 118 108 120 128 Z" fill="#FF6257" stroke={INK} strokeWidth={3} />
      <circle cx="90" cy="76" r="24" fill="#D9A27C" stroke={INK} strokeWidth={3} />
      <path d="M66 74 C64 50 116 46 114 72 C104 64 86 60 66 74 Z" fill="#3A2A20" stroke={INK} strokeWidth={3} strokeLinejoin="round" />
      {mood === 'dormindo' ? (
        <g stroke={INK} strokeWidth={2.5} fill="none" strokeLinecap="round">
          <path d="M78 80 q4 3 8 0 M94 80 q4 3 8 0" />
          <path d="M86 92 h8" />
        </g>
      ) : (
        <g>
          <circle cx="82" cy="78" r="2.6" fill={INK} />
          <circle cx="98" cy="78" r="2.6" fill={INK} />
          {mood === 'feliz' && <path d="M81 88 q9 9 18 0" stroke={INK} strokeWidth={2.5} fill="none" strokeLinecap="round" />}
          {mood === 'triste' && <path d="M81 92 q9 -7 18 0" stroke={INK} strokeWidth={2.5} fill="none" strokeLinecap="round" />}
          {mood === 'neutro' && <path d="M83 89 q7 3 14 0" stroke={INK} strokeWidth={2.5} fill="none" strokeLinecap="round" />}
        </g>
      )}
    </g>
  )
}

export function Badge({
  name,
  role = 'Em experiência',
  mood = 'neutro',
  lanyard = '#FACC15',
  width = 180,
  className,
  stampText,
  stampColor = '#FF6257',
  company = 'SINERGIA DIGITAL',
}: {
  name: string
  role?: string
  mood?: 'neutro' | 'feliz' | 'triste' | 'dormindo'
  lanyard?: string
  width?: number
  className?: string
  stampText?: string
  stampColor?: string
  company?: string
}) {
  const display = name.trim() || 'Novato(a)'
  const clipId = `badge-photo-${useId().replace(/:/g, '')}`
  return (
    <svg
      viewBox="0 0 180 280"
      width={width}
      height={(width * 280) / 180}
      className={className}
      overflow="visible"
      role="img"
      aria-label={`Crachá de ${display}, ${role}${stampText ? `, carimbado: ${stampText}` : ''}`}
    >
      {/* cordão */}
      <path d="M58 0 L80 62 M122 0 L100 62" stroke={lanyard} strokeWidth={12} strokeLinecap="round" />
      <path d="M58 0 L80 62 M122 0 L100 62" stroke={INK} strokeWidth={2} strokeDasharray="2 8" opacity={0.35} />
      <rect x="78" y="56" width="24" height="18" rx="3" fill="#C9C2B4" stroke={INK} strokeWidth={3} />
      {/* cartão */}
      <rect x="14" y="78" width="152" height="196" rx="12" fill="#FACC15" transform="translate(6 5)" />
      <rect x="14" y="78" width="152" height="196" rx="12" fill="#fff" stroke={INK} strokeWidth={4} />
      <rect x="14" y="78" width="152" height="34" rx="12" fill={INK} />
      <rect x="14" y="98" width="152" height="14" fill={INK} />
      <text x="90" y="101" textAnchor="middle" fill="#FACC15" fontFamily="'Bricolage Grotesque Variable', sans-serif" fontWeight={800} fontSize={company.length > 16 ? 11 : 13}>
        {company}
      </text>
      <rect x="40" y="122" width="100" height="92" rx="6" fill="#F5F1E8" stroke={INK} strokeWidth={3} />
      <clipPath id={clipId}>
        <rect x="40" y="122" width="100" height="92" rx="6" />
      </clipPath>
      <g clipPath={`url(#${clipId})`}>
        <g transform="translate(0 86)">
          <PlayerFace mood={mood} />
        </g>
      </g>
      <rect x="40" y="122" width="100" height="92" rx="6" fill="none" stroke={INK} strokeWidth={3} />
      <text x="90" y="238" textAnchor="middle" fill={INK} fontFamily="'Bricolage Grotesque Variable', sans-serif" fontWeight={800} fontSize={display.length > 12 ? 15 : 19}>
        {display}
      </text>
      <text x="90" y="258" textAnchor="middle" fill="#5B5650" fontFamily="'Atkinson Hyperlegible', sans-serif" fontSize={10.5}>
        {role}
      </text>
      {stampText && (
        <g transform="rotate(-16 90 170)">
          <g className="badge-stamp">
          <rect x="18" y="148" width="144" height="44" rx="6" fill="none" stroke={stampColor} strokeWidth={5} />
          <text
            x="90"
            y="180"
            textAnchor="middle"
            fill={stampColor}
            fontFamily="'Bricolage Grotesque Variable', sans-serif"
            fontWeight={800}
            fontSize={stampText.length > 10 ? 16 : stampText.length > 8 ? 20 : 23}
            letterSpacing={1}
          >
            {stampText}
          </text>
          </g>
        </g>
      )}
    </svg>
  )
}
