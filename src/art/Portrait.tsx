import type { CharacterId, Expression } from '../engine/types'

// Retratos originais em SVG. Traço grosso em tinta preta, cores chapadas e um "deslocamento"
// amarelo atrás de cada personagem, como uma impressão em risografia fora de registro.

const INK = '#171717'
const SW = 4

interface FaceProps {
  expression: Expression
  /** Patrícia sorri até quando está brava. */
  alwaysSmile?: boolean
  hideMouth?: boolean
}

function Brows({ expression }: { expression: Expression }) {
  const common = { stroke: INK, strokeWidth: 5, strokeLinecap: 'round' as const, fill: 'none' }
  switch (expression) {
    case 'bravo':
      return (
        <g {...common}>
          <path d="M70 76 L90 84" />
          <path d="M130 76 L110 84" />
        </g>
      )
    case 'preocupado':
      return (
        <g {...common}>
          <path d="M70 82 L89 74" />
          <path d="M130 82 L111 74" />
        </g>
      )
    case 'chocado':
      return (
        <g {...common}>
          <path d="M70 70 q9 -9 18 -2" />
          <path d="M130 70 q-9 -9 -18 -2" />
        </g>
      )
    default:
      return (
        <g {...common}>
          <path d="M71 78 q9 -5 18 0" />
          <path d="M129 78 q-9 -5 -18 0" />
        </g>
      )
  }
}

function Eyes({ expression }: { expression: Expression }) {
  if (expression === 'feliz') {
    return (
      <g stroke={INK} strokeWidth={4.5} strokeLinecap="round" fill="none">
        <path d="M73 96 q7 -9 14 0" />
        <path d="M113 96 q7 -9 14 0" />
      </g>
    )
  }
  if (expression === 'chocado') {
    return (
      <g>
        <circle cx="80" cy="93" r="9" fill="#fff" stroke={INK} strokeWidth={3.5} />
        <circle cx="120" cy="93" r="9" fill="#fff" stroke={INK} strokeWidth={3.5} />
        <circle cx="80" cy="93" r="2.6" fill={INK} />
        <circle cx="120" cy="93" r="2.6" fill={INK} />
      </g>
    )
  }
  return (
    <g className="portrait-eyes" fill={INK}>
      <ellipse cx="80" cy="93" rx="4.2" ry={expression === 'bravo' ? 3.6 : 5.6} />
      <ellipse cx="120" cy="93" rx="4.2" ry={expression === 'bravo' ? 3.6 : 5.6} />
    </g>
  )
}

function Mouth({ expression, alwaysSmile }: FaceProps) {
  const e = alwaysSmile && expression !== 'chocado' ? 'feliz-tenso' : expression
  switch (e) {
    case 'feliz':
      return <path d="M84 116 q16 20 32 0 z" fill="#7A1F1A" stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
    case 'feliz-tenso':
      return (
        <g>
          <path d="M84 117 q16 14 32 0 z" fill="#fff" stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
          {expression === 'bravo' && <path d="M88 119.5 h24" stroke={INK} strokeWidth={2} />}
        </g>
      )
    case 'bravo':
      return (
        <g>
          <rect x="85" y="115" width="30" height="12" rx="3" fill="#fff" stroke={INK} strokeWidth={SW} />
          <path d="M85 121 h30 M95 115 v12 M105 115 v12" stroke={INK} strokeWidth={2} />
        </g>
      )
    case 'preocupado':
      return <path d="M85 124 q5 -6 10 0 t10 0 t10 0" fill="none" stroke={INK} strokeWidth={SW} strokeLinecap="round" />
    case 'chocado':
      return <ellipse cx="100" cy="123" rx="8" ry="11" fill="#7A1F1A" stroke={INK} strokeWidth={SW} />
    default:
      return <path d="M88 121 q12 4 24 0" fill="none" stroke={INK} strokeWidth={SW} strokeLinecap="round" />
  }
}

function Extras({ expression }: { expression: Expression }) {
  if (expression === 'preocupado') {
    return (
      <path
        className="portrait-sweat"
        d="M146 66 q-7 11 0 15 q7 -4 0 -15 z"
        fill="#fff"
        stroke={INK}
        strokeWidth={2.5}
      />
    )
  }
  if (expression === 'bravo') {
    return (
      <g fill="#FF6257" opacity={0.45}>
        <ellipse cx="68" cy="108" rx="9" ry="5" />
        <ellipse cx="132" cy="108" rx="9" ry="5" />
      </g>
    )
  }
  if (expression === 'chocado') {
    return (
      <g stroke={INK} strokeWidth={3} strokeLinecap="round" className="portrait-shock">
        <path d="M30 60 l-12 -8 M26 80 l-14 0 M170 60 l12 -8 M174 80 l14 0" />
      </g>
    )
  }
  if (expression === 'feliz') {
    return (
      <g fill="#FF6257" opacity={0.3}>
        <ellipse cx="68" cy="106" rx="8" ry="5" />
        <ellipse cx="132" cy="106" rx="8" ry="5" />
      </g>
    )
  }
  return null
}

function Face(p: FaceProps) {
  return (
    <g>
      <Brows expression={p.expression} />
      <Eyes expression={p.expression} />
      {!p.hideMouth && <Mouth {...p} />}
      <Extras expression={p.expression} />
    </g>
  )
}

const shadow = (d: string) => <path d={d} fill="#FACC15" transform="translate(7 6)" />

function Roberto({ e }: { e: Expression }) {
  const head = 'M48 96 C48 40 152 40 152 96 C152 140 130 156 100 156 C70 156 48 140 48 96 Z'
  return (
    <g>
      {shadow('M30 200 C34 168 60 156 100 156 C140 156 166 168 170 200 Z')}
      {/* camisa e gravata */}
      <path d="M30 200 C34 168 60 156 100 156 C140 156 166 168 170 200 Z" fill="#fff" stroke={INK} strokeWidth={SW} />
      <path d="M86 158 L100 172 L114 158" fill="none" stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
      <path d="M100 172 L92 200 L108 200 Z" fill="#FF6257" stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
      {shadow(head)}
      <path d={head} fill="#F1C7A1" stroke={INK} strokeWidth={SW} />
      {/* orelhas */}
      <ellipse cx="46" cy="100" rx="8" ry="12" fill="#F1C7A1" stroke={INK} strokeWidth={SW} />
      <ellipse cx="154" cy="100" rx="8" ry="12" fill="#F1C7A1" stroke={INK} strokeWidth={SW} />
      {/* franja lateral grisalha */}
      <path d="M50 92 q-2 -22 10 -30 q-2 16 4 26 z" fill="#9C968E" stroke={INK} strokeWidth={3} />
      <path d="M150 92 q2 -22 -10 -30 q2 16 -4 26 z" fill="#9C968E" stroke={INK} strokeWidth={3} />
      {/* brilho da careca */}
      <path d="M78 52 q14 -8 30 -4" stroke="#fff" strokeWidth={5} strokeLinecap="round" fill="none" opacity={0.8} />
      <Face expression={e} hideMouth={false} />
      {/* bigode */}
      <path
        d="M78 112 q11 -10 22 -2 q11 -8 22 2 q-6 8 -22 4 q-16 4 -22 -4 z"
        fill="#3B302A"
        stroke={INK}
        strokeWidth={3}
        strokeLinejoin="round"
      />
      <ellipse cx="100" cy="104" rx="6" ry="5" fill="#E9A487" />
      {e === 'bravo' && (
        <path
          className="portrait-vein"
          d="M124 56 l6 6 M136 56 l-6 6 M124 68 l6 -6 M136 68 l-6 -6"
          stroke="#FF6257"
          strokeWidth={3.5}
          strokeLinecap="round"
        />
      )}
    </g>
  )
}

function Marcelo({ e }: { e: Expression }) {
  const head = 'M52 98 C52 50 148 50 148 98 C148 142 128 156 100 156 C72 156 52 142 52 98 Z'
  return (
    <g>
      {shadow('M30 200 C34 168 62 156 100 156 C138 156 166 168 170 200 Z')}
      {/* camiseta + avental com farinha */}
      <path d="M30 200 C34 168 62 156 100 156 C138 156 166 168 170 200 Z" fill="#FACC15" stroke={INK} strokeWidth={SW} />
      <path d="M70 200 L74 166 L126 166 L130 200 Z" fill="#fff" stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
      <g fill="#E8E2D6">
        <circle cx="86" cy="182" r="3" />
        <circle cx="112" cy="176" r="2.5" />
        <circle cx="104" cy="192" r="3.5" />
      </g>
      {shadow(head)}
      {/* cabelo cacheado */}
      <g fill="#4A2E1F" stroke={INK} strokeWidth={3}>
        {[56, 72, 90, 110, 128, 144].map((x, i) => (
          <circle key={x} cx={x} cy={i % 2 ? 62 : 70} r="15" />
        ))}
      </g>
      <path d={head} fill="#E0A47A" stroke={INK} strokeWidth={SW} />
      <path d="M60 78 q40 -22 80 0" fill="#4A2E1F" />
      {/* touca de padeiro */}
      <path d="M62 52 C58 24 142 24 138 52 L134 62 L66 62 Z" fill="#fff" stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
      <path d="M66 62 L134 62" stroke={INK} strokeWidth={SW} />
      <path d="M84 30 q2 14 0 30 M108 28 q2 16 0 32" stroke="#D9D2C3" strokeWidth={3} fill="none" />
      <ellipse cx="50" cy="104" rx="8" ry="11" fill="#E0A47A" stroke={INK} strokeWidth={SW} />
      <ellipse cx="150" cy="104" rx="8" ry="11" fill="#E0A47A" stroke={INK} strokeWidth={SW} />
      <Face expression={e} />
      {/* óculos redondos */}
      <g fill="none" stroke={INK} strokeWidth={3.5}>
        <circle cx="80" cy="94" r="14" />
        <circle cx="120" cy="94" r="14" />
        <path d="M94 93 q6 -4 12 0 M66 92 l-14 -4 M134 92 l14 -4" />
      </g>
      <path d="M96 100 q4 8 8 0" fill="none" stroke={INK} strokeWidth={3} strokeLinecap="round" />
      {/* barba por fazer */}
      <g fill="#7B5A45" opacity={0.6}>
        {[78, 88, 112, 122, 84, 116].map((x, i) => (
          <circle key={i} cx={x} cy={i > 3 ? 142 : 136} r="1.6" />
        ))}
      </g>
    </g>
  )
}

function Julia({ e }: { e: Expression }) {
  const head = 'M54 98 C54 52 146 52 146 98 C146 140 126 154 100 154 C74 154 54 140 54 98 Z'
  return (
    <g>
      {shadow('M100 64 m-70 0 a70 62 0 1 0 140 0 a70 62 0 1 0 -140 0')}
      {/* black power */}
      <ellipse cx="100" cy="70" rx="72" ry="60" fill="#2A1A12" stroke={INK} strokeWidth={SW} />
      {shadow('M30 200 C34 168 62 154 100 154 C138 154 166 168 170 200 Z')}
      {/* cardigã amarelo */}
      <path d="M30 200 C34 168 62 154 100 154 C138 154 166 168 170 200 Z" fill="#FACC15" stroke={INK} strokeWidth={SW} />
      <path d="M86 156 L100 200 L114 156" fill="#F5F1E8" stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
      <path d={head} fill="#8A5A3C" stroke={INK} strokeWidth={SW} />
      <path d="M58 82 q42 -38 86 0 q-10 -26 -44 -28 q-34 2 -42 28 z" fill="#2A1A12" />
      <ellipse cx="52" cy="104" rx="7" ry="10" fill="#8A5A3C" stroke={INK} strokeWidth={SW} />
      <ellipse cx="148" cy="104" rx="7" ry="10" fill="#8A5A3C" stroke={INK} strokeWidth={SW} />
      <circle cx="52" cy="118" r="4" fill="#FACC15" stroke={INK} strokeWidth={2} />
      <circle cx="148" cy="118" r="4" fill="#FACC15" stroke={INK} strokeWidth={2} />
      <Face expression={e} />
      <path d="M96 100 q4 7 8 0" fill="none" stroke="#3A2318" strokeWidth={3} strokeLinecap="round" />
      {/* fone no pescoço */}
      <path d="M58 156 q42 26 84 0" fill="none" stroke={INK} strokeWidth={7} strokeLinecap="round" />
      <rect x="46" y="146" width="18" height="24" rx="7" fill="#FF6257" stroke={INK} strokeWidth={SW} />
      <rect x="136" y="146" width="18" height="24" rx="7" fill="#FF6257" stroke={INK} strokeWidth={SW} />
    </g>
  )
}

function Patricia({ e }: { e: Expression }) {
  const head = 'M56 98 C56 54 144 54 144 98 C144 138 126 152 100 152 C74 152 56 138 56 98 Z'
  return (
    <g>
      {shadow('M44 140 C30 90 52 38 100 38 C148 38 170 90 156 140 Z')}
      {/* cabelo chanel */}
      <path d="M44 140 C30 90 52 38 100 38 C148 38 170 90 156 140 Z" fill="#171717" stroke={INK} strokeWidth={SW} />
      {shadow('M30 200 C34 168 62 152 100 152 C138 152 166 168 170 200 Z')}
      {/* blazer */}
      <path d="M30 200 C34 168 62 152 100 152 C138 152 166 168 170 200 Z" fill="#3A3A3A" stroke={INK} strokeWidth={SW} />
      <path d="M84 154 L100 190 L116 154" fill="#fff" stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
      <path d={head} fill="#F3D2B5" stroke={INK} strokeWidth={SW} />
      <path d="M58 92 C60 60 92 50 118 58 C100 64 80 74 58 92 Z" fill="#171717" />
      <path d="M142 92 C142 70 132 60 118 58 C128 70 136 80 142 92 Z" fill="#171717" />
      <Face expression={e} alwaysSmile />
      {/* óculos gatinho com cordinha */}
      <g fill="none" stroke={INK} strokeWidth={3.5} strokeLinejoin="round">
        <path d="M64 86 L94 88 L92 100 Q80 106 68 100 Z" />
        <path d="M136 86 L106 88 L108 100 Q120 106 132 100 Z" />
        <path d="M94 90 q6 -3 12 0" />
      </g>
      <path d="M64 92 q-10 40 6 62 M136 92 q10 40 -6 62" fill="none" stroke="#FACC15" strokeWidth={2} />
      <path d="M100 98 l-3 8 h5" fill="none" stroke={INK} strokeWidth={2.5} strokeLinecap="round" />
      {/* batom coral */}
      <path d="M86 117 q14 -4 28 0" stroke="#FF6257" strokeWidth={2.5} fill="none" />
      {/* colar de pérolas */}
      <g fill="#fff" stroke={INK} strokeWidth={1.8}>
        {[78, 86, 94, 102, 110, 118].map((x, i) => (
          <circle key={x} cx={x + 2} cy={158 + Math.abs(2.5 - i) * -2 + 6} r="3.6" />
        ))}
      </g>
    </g>
  )
}

const LABELS: Record<CharacterId, string> = {
  roberto: 'Roberto, o chefe',
  marcelo: 'Marcelo, o cliente',
  julia: 'Júlia, a colega experiente',
  patricia: 'Patrícia, do RH',
}

const EXPRESSION_LABEL: Record<Expression, string> = {
  neutro: 'expressão neutra',
  feliz: 'parece satisfeito',
  bravo: 'parece irritado',
  preocupado: 'parece preocupado',
  chocado: 'parece chocado',
}

export function Portrait({
  who,
  expression = 'neutro',
  size = 160,
  className,
  decorative = false,
}: {
  who: CharacterId
  expression?: Expression
  size?: number
  className?: string
  decorative?: boolean
}) {
  const Body = { roberto: Roberto, marcelo: Marcelo, julia: Julia, patricia: Patricia }[who]
  return (
    <svg
      viewBox="0 0 200 200"
      width={size}
      height={size}
      className={`portrait portrait--${expression} ${className ?? ''}`}
      role={decorative ? undefined : 'img'}
      aria-hidden={decorative || undefined}
      aria-label={decorative ? undefined : `${LABELS[who]} — ${EXPRESSION_LABEL[expression]}`}
      data-expression={expression}
    >
      <Body e={expression} />
    </svg>
  )
}
