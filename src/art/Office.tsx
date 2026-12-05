// Cenários do escritório virtual. Tudo em SVG inline, sem imagens externas.

const INK = '#171717'

/** Relógio de parede que mostra o horário da situação. */
export function WallClock({ time, size = 64 }: { time: string; size?: number }) {
  const [h, m] = time.split(':').map(Number)
  const minuteDeg = m * 6
  const hourDeg = ((h % 12) + m / 60) * 30
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" role="img" aria-label={`Relógio marcando ${time}`}>
      <circle cx="32" cy="32" r="28" fill="#fff" stroke={INK} strokeWidth={4} />
      {Array.from({ length: 12 }, (_, i) => (
        <path key={i} d="M32 8v4" stroke={INK} strokeWidth={i % 3 ? 1.5 : 3} transform={`rotate(${i * 30} 32 32)`} />
      ))}
      <path d="M32 32V18" stroke={INK} strokeWidth={4} strokeLinecap="round" transform={`rotate(${hourDeg} 32 32)`} className="clock-hand" />
      <path d="M32 32V12" stroke="#FF6257" strokeWidth={2.5} strokeLinecap="round" transform={`rotate(${minuteDeg} 32 32)`} className="clock-hand" />
      <circle cx="32" cy="32" r="3" fill={INK} />
    </svg>
  )
}

/** Parede do escritório atrás do personagem: persiana, cartaz motivacional e planta. */
export function OfficeWall({ night = false }: { night?: boolean }) {
  return (
    <svg className="office-wall" viewBox="0 0 400 260" preserveAspectRatio="xMidYMax slice" aria-hidden>
      <rect width="400" height="260" fill={night ? '#2A2A2E' : '#EFE8D8'} />
      {/* faixa de rodapé */}
      <rect y="214" width="400" height="46" fill={night ? '#1E1E21' : '#E3D9C4'} />
      <path d="M0 214h400" stroke={INK} strokeWidth={3} />
      {/* janela com persiana */}
      <g transform="translate(250 28)">
        <rect width="120" height="110" fill={night ? '#16213A' : '#BFE3F0'} stroke={INK} strokeWidth={4} />
        {night && <circle cx="88" cy="30" r="12" fill="#F5F1E8" />}
        {Array.from({ length: 7 }, (_, i) => (
          <rect key={i} x="2" y={4 + i * 9} width="116" height="6" fill={night ? '#3A3A40' : '#F5F1E8'} stroke={INK} strokeWidth={1.5} />
        ))}
        <path d="M100 0v74" stroke={INK} strokeWidth={1.5} />
      </g>
      {/* cartaz motivacional fictício */}
      <g transform="translate(28 34) rotate(-3)">
        <rect width="96" height="122" fill="#171717" />
        <rect x="8" y="8" width="80" height="62" fill="#FACC15" />
        <path d="M20 62 l14 -26 l10 14 l8 -10 l16 22 z" fill="#171717" />
        <circle cx="68" cy="24" r="8" fill="#FF6257" />
        <text x="48" y="88" textAnchor="middle" fill="#F5F1E8" fontFamily="'Bricolage Grotesque Variable', sans-serif" fontWeight={800} fontSize={13}>
          SINERGIA
        </text>
        <text x="48" y="104" textAnchor="middle" fill="#F5F1E8" fontFamily="'Atkinson Hyperlegible', sans-serif" fontSize={7.5}>
          juntos somos mais
        </text>
        <text x="48" y="113" textAnchor="middle" fill="#F5F1E8" fontFamily="'Atkinson Hyperlegible', sans-serif" fontSize={7.5}>
          reuniões
        </text>
      </g>
      {/* planta */}
      <g transform="translate(330 150)">
        <path d="M20 10 q-26 -30 -6 -54 q4 26 8 30 q2 -36 24 -46 q-6 30 -10 50 q18 -22 34 -16 q-20 14 -30 38 z" fill="#3E7D4E" stroke={INK} strokeWidth={3} strokeLinejoin="round" />
        <path d="M2 10 h48 l-6 54 h-36 z" fill="#FF6257" stroke={INK} strokeWidth={3.5} strokeLinejoin="round" />
      </g>
    </svg>
  )
}

/** Sala de reunião: quadro branco com rabiscos de requisitos. */
export function MeetingWall() {
  return (
    <svg className="office-wall" viewBox="0 0 400 260" preserveAspectRatio="xMidYMax slice" aria-hidden>
      <rect width="400" height="260" fill="#E6E0D2" />
      <rect y="214" width="400" height="46" fill="#D6CCB6" />
      <path d="M0 214h400" stroke={INK} strokeWidth={3} />
      <g transform="translate(20 26)">
        <rect width="360" height="150" rx="6" fill="#fff" stroke={INK} strokeWidth={4} />
        <path d="M0 158h360" stroke={INK} strokeWidth={6} strokeLinecap="round" />
        <g stroke="#3D6FB6" strokeWidth={2.5} fill="none" strokeLinecap="round">
          <path d="M20 26h70M20 42h50M20 58h80" />
          <rect x="120" y="18" width="56" height="34" rx="4" />
          <path d="M176 35h40" />
          <rect x="216" y="18" width="56" height="34" rx="4" />
        </g>
        <g stroke="#FF6257" strokeWidth={3} fill="none" strokeLinecap="round">
          <path d="M300 22 q20 10 0 30 q-20 10 0 30" />
          <path d="M24 100 l14 14 l26 -30" />
        </g>
        <text x="120" y="96" fill="#171717" fontFamily="'Bricolage Grotesque Variable', sans-serif" fontWeight={700} fontSize={15}>
          PãoJá v1 ???
        </text>
        <text x="120" y="118" fill="#3D6FB6" fontFamily="'Atkinson Hyperlegible', sans-serif" fontSize={12}>
          prazo: sexta (!!!)
        </text>
      </g>
    </svg>
  )
}

/** Borda da mesa em primeiro plano, com caneca. */
export function DeskEdge() {
  return (
    <svg className="desk-edge" viewBox="0 0 400 44" preserveAspectRatio="none" aria-hidden>
      <rect y="8" width="400" height="36" fill="#B07A4C" />
      <path d="M0 8h400" stroke={INK} strokeWidth={4} />
      <path d="M0 20h400" stroke="#8E5F38" strokeWidth={2} />
    </svg>
  )
}

/** Cantina: azulejos, quadro de pratos do dia e luminárias. */
export function RestaurantWall() {
  return (
    <svg className="office-wall" viewBox="0 0 400 260" preserveAspectRatio="xMidYMax slice" aria-hidden>
      <rect width="400" height="260" fill="#F2E3C6" />
      <g stroke="#E0CBA4" strokeWidth={2}>
        {Array.from({ length: 12 }, (_, i) => (
          <path key={`v${i}`} d={`M${i * 36} 150 V214`} />
        ))}
        <path d="M0 150h400M0 182h400" />
      </g>
      <rect y="214" width="400" height="46" fill="#B5553A" />
      <path d="M0 214h400M0 150h400" stroke={INK} strokeWidth={3} />
      {/* quadro de pratos do dia */}
      <g transform="translate(24 24) rotate(-2)">
        <rect width="112" height="104" rx="4" fill="#2E3B32" stroke="#8B5A2B" strokeWidth={6} />
        <text x="56" y="24" textAnchor="middle" fill="#F5F1E8" fontFamily="'Bricolage Grotesque Variable', sans-serif" fontWeight={800} fontSize={13}>
          HOJE
        </text>
        <g fill="#F5F1E8" fontFamily="'Atkinson Hyperlegible', sans-serif" fontSize={10}>
          <text x="12" y="46">Parmegiana</text>
          <text x="12" y="62">Lasanha</text>
          <text x="12" y="78">Feijoada*</text>
          <text x="12" y="94" fill="#FACC15">*só sábado</text>
        </g>
      </g>
      {/* luminárias */}
      {[220, 320].map((x) => (
        <g key={x}>
          <path d={`M${x} 0v34`} stroke={INK} strokeWidth={2} />
          <path d={`M${x - 22} 54 q22 -26 44 0 z`} fill="#FF6257" stroke={INK} strokeWidth={3} strokeLinejoin="round" />
          <ellipse cx={x} cy="58" rx="9" ry="5" fill="#FACC15" />
        </g>
      ))}
      {/* garrafas na prateleira */}
      <path d="M250 112h130" stroke="#8B5A2B" strokeWidth={6} />
      {[262, 284, 306, 334, 360].map((x, i) => (
        <rect key={x} x={x} y={i % 2 ? 82 : 88} width="12" height={i % 2 ? 30 : 24} rx="3" fill={i % 3 ? '#3E7D4E' : '#7A1F1A'} stroke={INK} strokeWidth={2} />
      ))}
    </svg>
  )
}

/** Mercado: prateleiras coloridas e placas de oferta. */
export function MarketWall() {
  const colors = ['#FF6257', '#FACC15', '#3D6FB6', '#3E7D4E', '#F5F1E8']
  return (
    <svg className="office-wall" viewBox="0 0 400 260" preserveAspectRatio="xMidYMax slice" aria-hidden>
      <rect width="400" height="260" fill="#E9EEF0" />
      <rect y="214" width="400" height="46" fill="#C9CFD2" />
      <path d="M0 214h400" stroke={INK} strokeWidth={3} />
      {/* prateleiras */}
      {[60, 112, 164].map((y, r) => (
        <g key={y}>
          {Array.from({ length: 14 }, (_, i) => (
            <rect
              key={i}
              x={8 + i * 28}
              y={y - (i % 3 === 0 ? 34 : 26)}
              width="22"
              height={i % 3 === 0 ? 34 : 26}
              rx="3"
              fill={colors[(i + r) % colors.length]}
              stroke={INK}
              strokeWidth={2}
            />
          ))}
          <rect x="0" y={y} width="400" height="8" fill="#9AA3A8" stroke={INK} strokeWidth={2} />
        </g>
      ))}
      {/* placas de oferta */}
      <g transform="translate(40 4) rotate(-6)">
        <rect width="86" height="40" rx="4" fill="#FACC15" stroke={INK} strokeWidth={3} />
        <text x="43" y="27" textAnchor="middle" fill="#C2261B" fontFamily="'Bricolage Grotesque Variable', sans-serif" fontWeight={800} fontSize={17}>
          OFERTA!
        </text>
      </g>
      <g transform="translate(286 0) rotate(5)">
        <rect width="80" height="36" rx="4" fill="#FF6257" stroke={INK} strokeWidth={3} />
        <text x="40" y="24" textAnchor="middle" fill="#fff" fontFamily="'Bricolage Grotesque Variable', sans-serif" fontWeight={800} fontSize={15}>
          LEVE 3
        </text>
      </g>
    </svg>
  )
}

/** Balcão do caixa em primeiro plano, com esteira. */
export function CheckoutEdge() {
  return (
    <svg className="desk-edge" viewBox="0 0 400 44" preserveAspectRatio="none" aria-hidden>
      <rect y="6" width="400" height="38" fill="#3A3A40" />
      <path d="M0 6h400" stroke={INK} strokeWidth={4} />
      {Array.from({ length: 20 }, (_, i) => (
        <path key={i} d={`M${i * 20 + 4} 12 v10`} stroke="#5A5A62" strokeWidth={3} />
      ))}
    </svg>
  )
}
