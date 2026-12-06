import type { CharacterId, Expression, Pose } from '../engine/types'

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
    case 'cansado':
      return (
        <g {...common}>
          <path d="M71 83 q9 1 18 3" />
          <path d="M129 83 q-9 1 -18 3" />
        </g>
      )
    case 'confiante':
      return (
        <g {...common}>
          <path d="M71 80 q9 -3 18 1" />
          <path d="M129 72 q-9 -7 -18 -1" />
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
  if (expression === 'cansado') {
    return (
      <g stroke={INK} strokeLinecap="round" fill="none">
        <path d="M73 93 h14 M113 93 h14" strokeWidth={4.5} />
        <path d="M75 95 q5 4 10 0 M115 95 q5 4 10 0" strokeWidth={3} />
      </g>
    )
  }
  const ry = expression === 'bravo' ? 3.6 : expression === 'confiante' ? 4.4 : 5.6
  return (
    <g className="portrait-eyes">
      <ellipse cx="80" cy="93" rx="4.4" ry={ry} fill={INK} />
      <ellipse cx="120" cy="93" rx="4.4" ry={ry} fill={INK} />
      {/* brilho nos olhos: deixa o olhar mais vivo e simpático */}
      <circle cx="81.6" cy="90.6" r="1.6" fill="#fff" />
      <circle cx="121.6" cy="90.6" r="1.6" fill="#fff" />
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
    case 'cansado':
      return <path d="M89 124 q11 -5 22 0" fill="none" stroke={INK} strokeWidth={SW} strokeLinecap="round" />
    case 'confiante':
      return <path d="M86 117 q15 11 29 -3" fill="none" stroke={INK} strokeWidth={SW} strokeLinecap="round" />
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
  if (expression === 'cansado') {
    return (
      <g>
        <path d="M73 102 q7 4 14 0 M113 102 q7 4 14 0" stroke="#8A6F5C" strokeWidth={2.5} fill="none" strokeLinecap="round" />
        <text x="150" y="62" fontFamily="'Bricolage Grotesque Variable', sans-serif" fontWeight={800} fontSize={18} fill={INK} className="portrait-zz">
          z
        </text>
      </g>
    )
  }
  if (expression === 'confiante') {
    return (
      <path
        className="portrait-sparkle"
        d="M156 56 l4 10 l10 4 l-10 4 l-4 10 l-4 -10 l-10 -4 l10 -4 z"
        fill="#FACC15"
        stroke={INK}
        strokeWidth={2.5}
        strokeLinejoin="round"
      />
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

// ---------------------------------------------------------------------------
// Personagens das novas profissões, montados a partir de peças (cabelo, roupa,
// acessório) sobre o mesmo rosto expressivo dos personagens originais.
// ---------------------------------------------------------------------------

interface Spec {
  skin: string
  hair: 'coque' | 'penteado' | 'topete' | 'cacheado' | 'rabo' | 'curto' | 'nenhum'
  hairColor: string
  outfit: 'avental' | 'polo' | 'dolma' | 'colete' | 'florida' | 'uniforme' | 'moletom' | 'garcom'
  outfitColor: string
  extras?: ('chef' | 'oculos' | 'bigode' | 'barba' | 'brincos' | 'headset' | 'lapis' | 'cracha' | 'bandana' | 'fone')[]
}

const SPECS: Record<string, Spec> = {
  lurdes: { skin: '#E8B58E', hair: 'coque', hairColor: '#B8B2A8', outfit: 'avental', outfitColor: '#FF6257', extras: ['oculos', 'brincos', 'lapis'] },
  arnaldo: { skin: '#F1C7A1', hair: 'penteado', hairColor: '#8D8780', outfit: 'polo', outfitColor: '#3D6FB6', extras: ['bigode'] },
  tiao: { skin: '#7A4E32', hair: 'nenhum', hairColor: '#1E140E', outfit: 'dolma', outfitColor: '#FFFFFF', extras: ['chef', 'barba'] },
  wesley: { skin: '#C98E64', hair: 'topete', hairColor: '#241812', outfit: 'colete', outfitColor: '#FF6257', extras: ['headset', 'cracha'] },
  neide: { skin: '#F3D2B5', hair: 'cacheado', hairColor: '#C9C3D6', outfit: 'florida', outfitColor: '#FACC15', extras: ['oculos', 'brincos'] },
  bia: { skin: '#9A6544', hair: 'rabo', hairColor: '#2A1A12', outfit: 'uniforme', outfitColor: '#FACC15', extras: ['bandana', 'lapis'] },
  // Protagonistas: o mesmo rosto do crachá, com a roupa de cada profissão.
  'heroi-programador': { skin: '#D9A27C', hair: 'curto', hairColor: '#3A2A20', outfit: 'moletom', outfitColor: '#FF6257', extras: ['fone'] },
  'heroi-garcom': { skin: '#D9A27C', hair: 'curto', hairColor: '#3A2A20', outfit: 'garcom', outfitColor: '#171717' },
  'heroi-caixa': { skin: '#D9A27C', hair: 'curto', hairColor: '#3A2A20', outfit: 'uniforme', outfitColor: '#3D6FB6', extras: ['cracha'] },
}

const HEAD = 'M54 98 C54 52 146 52 146 98 C146 140 126 154 100 154 C74 154 54 140 54 98 Z'
const BODY = 'M30 200 C34 168 62 154 100 154 C138 154 166 168 170 200 Z'

function HairBack({ s }: { s: Spec }) {
  if (s.hair === 'cacheado')
    return (
      <g fill={s.hairColor} stroke={INK} strokeWidth={3}>
        {[[58, 70], [74, 54], [96, 46], [120, 50], [140, 64], [52, 94], [148, 92], [60, 118], [142, 116]].map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r="17" />
        ))}
      </g>
    )
  if (s.hair === 'rabo')
    return <path d="M138 70 q34 6 30 54 q-4 20 -16 26 q8 -30 -14 -60 z" fill={s.hairColor} stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
  if (s.hair === 'coque') return <circle cx="100" cy="40" r="20" fill={s.hairColor} stroke={INK} strokeWidth={SW} />
  return null
}

function HairFront({ s }: { s: Spec }) {
  const common = { fill: s.hairColor, stroke: INK, strokeWidth: 3, strokeLinejoin: 'round' as const }
  switch (s.hair) {
    case 'coque':
      return <path d="M56 92 C54 58 80 50 100 50 C120 50 146 58 144 92 C134 70 116 64 100 64 C84 64 66 70 56 92 Z" {...common} />
    case 'penteado':
      return <path d="M60 84 C62 60 92 50 124 58 C112 60 96 66 84 66 C74 68 66 74 60 84 Z M140 86 C142 72 136 62 124 58 C134 68 138 76 140 86 Z" {...common} />
    case 'topete':
      return <path d="M58 88 C54 60 74 44 96 46 L104 32 L112 46 L124 38 L124 50 C140 56 148 72 142 88 C130 72 112 66 98 68 C82 68 66 76 58 88 Z" {...common} />
    case 'cacheado':
      return (
        <g fill={s.hairColor} stroke={INK} strokeWidth={3}>
          {[[72, 62], [92, 56], [112, 58], [130, 66]].map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r="13" />
          ))}
        </g>
      )
    case 'rabo':
      return <path d="M56 92 C52 60 80 50 102 50 C126 50 148 62 144 92 C132 72 116 66 100 66 C84 66 66 74 56 92 Z" {...common} />
    case 'curto':
      return <path d="M56 90 C50 52 150 46 144 88 C134 70 116 62 98 66 C84 68 70 74 56 90 Z" {...common} />
    default:
      return null
  }
}

function Outfit({ s }: { s: Spec }) {
  const base = <path d={BODY} fill={s.outfit === 'avental' ? '#3A3A3A' : s.outfitColor} stroke={INK} strokeWidth={SW} />
  switch (s.outfit) {
    case 'avental':
      return (
        <g>
          {base}
          <path d="M72 200 L76 164 L124 164 L128 200 Z" fill={s.outfitColor} stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
          <path d="M76 164 L84 154 M124 164 L116 154" stroke={INK} strokeWidth={3} />
          <rect x="88" y="176" width="24" height="14" rx="2" fill="#fff" stroke={INK} strokeWidth={2.5} />
        </g>
      )
    case 'polo':
      return (
        <g>
          {base}
          <path d="M84 156 L100 172 L116 156 L110 154 L100 162 L90 154 Z" fill="#fff" stroke={INK} strokeWidth={3} strokeLinejoin="round" />
          <circle cx="100" cy="180" r="2.5" fill={INK} />
          <circle cx="100" cy="190" r="2.5" fill={INK} />
        </g>
      )
    case 'dolma':
      return (
        <g>
          {base}
          {[166, 180, 194].map((y) => (
            <g key={y}>
              <circle cx="90" cy={y} r="3" fill={INK} />
              <circle cx="110" cy={y} r="3" fill={INK} />
            </g>
          ))}
          <path d="M80 156 q20 12 40 0" fill="none" stroke={INK} strokeWidth={3} />
        </g>
      )
    case 'colete':
      return (
        <g>
          <path d={BODY} fill="#fff" stroke={INK} strokeWidth={SW} />
          <path d="M30 200 C34 168 62 154 84 154 L94 200 Z M170 200 C166 168 138 154 116 154 L106 200 Z" fill={s.outfitColor} stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
        </g>
      )
    case 'florida':
      return (
        <g>
          {base}
          <g fill="#FF6257" stroke={INK} strokeWidth={1.5}>
            {[[60, 182], [92, 172], [126, 186], [146, 176], [104, 194]].map(([x, y], i) => (
              <circle key={i} cx={x} cy={y} r="5" />
            ))}
          </g>
        </g>
      )
    case 'uniforme':
      return (
        <g>
          {base}
          <path d="M86 156 L100 170 L114 156" fill="none" stroke={INK} strokeWidth={3} strokeLinejoin="round" />
          <rect x="116" y="174" width="26" height="12" rx="2" fill="#fff" stroke={INK} strokeWidth={2} />
        </g>
      )
    case 'moletom':
      return (
        <g>
          {base}
          <path d="M70 158 q30 22 60 0" fill="none" stroke={INK} strokeWidth={3.5} />
          <path d="M92 166 v20 M108 166 v20" stroke="#fff" strokeWidth={3} strokeLinecap="round" />
          <path d="M80 200 v-8 q20 -6 40 0 v8" fill="none" stroke={INK} strokeWidth={2.5} />
        </g>
      )
    case 'garcom':
      return (
        <g>
          <path d={BODY} fill="#fff" stroke={INK} strokeWidth={SW} />
          <path d="M30 200 C34 168 62 154 86 154 L96 200 Z M170 200 C166 168 138 154 114 154 L104 200 Z" fill={s.outfitColor} stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
          <path d="M86 158 l14 7 l14 -7 v14 l-14 -7 l-14 7 z" fill="#FF6257" stroke={INK} strokeWidth={2.5} strokeLinejoin="round" />
        </g>
      )
  }
}

function GenericBody({ s, e }: { s: Spec; e: Expression }) {
  const x = new Set(s.extras ?? [])
  return (
    <g>
      {shadow(BODY)}
      <HairBack s={s} />
      <Outfit s={s} />
      {x.has('cracha') && (
        <g>
          <rect x="54" y="170" width="24" height="16" rx="2" fill="#fff" stroke={INK} strokeWidth={2.5} />
          <path d="M58 176 h16 M58 181 h10" stroke={INK} strokeWidth={1.5} />
        </g>
      )}
      {shadow(HEAD)}
      <path d={HEAD} fill={s.skin} stroke={INK} strokeWidth={SW} />
      <ellipse cx="52" cy="104" rx="7" ry="10" fill={s.skin} stroke={INK} strokeWidth={SW} />
      <ellipse cx="148" cy="104" rx="7" ry="10" fill={s.skin} stroke={INK} strokeWidth={SW} />
      {x.has('brincos') && (
        <g fill="#FACC15" stroke={INK} strokeWidth={2}>
          <circle cx="52" cy="118" r="4" />
          <circle cx="148" cy="118" r="4" />
        </g>
      )}
      <HairFront s={s} />
      {x.has('bandana') && <path d="M58 80 C70 62 130 62 142 80 L142 88 C128 74 72 74 58 88 Z" fill="#FF6257" stroke={INK} strokeWidth={3} strokeLinejoin="round" />}
      {x.has('chef') && (
        <g>
          <path d="M64 70 C52 40 74 22 92 32 C98 16 122 18 124 34 C142 26 156 50 136 70 Z" fill="#fff" stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
          <rect x="64" y="64" width="72" height="16" rx="3" fill="#fff" stroke={INK} strokeWidth={SW} />
        </g>
      )}
      {x.has('barba') && (
        <path d="M66 120 C70 146 86 156 100 156 C114 156 130 146 134 120 C126 136 114 140 100 140 C86 140 74 136 66 120 Z" fill={s.hairColor} />
      )}
      <Face expression={e} hideMouth={x.has('bigode')} />
      {x.has('bigode') && (
        <g>
          <path d="M76 114 q12 -12 24 -3 q12 -9 24 3 q-8 10 -24 5 q-16 5 -24 -5 z" fill="#E7E1D8" stroke={INK} strokeWidth={3} strokeLinejoin="round" />
          <path d="M92 126 q8 4 16 0" fill="none" stroke={INK} strokeWidth={3} strokeLinecap="round" />
        </g>
      )}
      <path d="M96 100 q4 7 8 0" fill="none" stroke={INK} strokeWidth={3} strokeLinecap="round" opacity={0.7} />
      {x.has('oculos') && (
        <g fill="none" stroke={INK} strokeWidth={3.5}>
          <rect x="66" y="84" width="28" height="20" rx="8" />
          <rect x="106" y="84" width="28" height="20" rx="8" />
          <path d="M94 92 q6 -4 12 0" />
        </g>
      )}
      {x.has('lapis') && (
        <g transform="rotate(-30 150 76)">
          <rect x="140" y="72" width="34" height="7" fill="#FACC15" stroke={INK} strokeWidth={2.5} />
          <path d="M174 72 l8 3.5 l-8 3.5 z" fill="#F1C7A1" stroke={INK} strokeWidth={2} />
        </g>
      )}
      {x.has('fone') && (
        <g>
          <path d="M60 156 q40 24 80 0" fill="none" stroke={INK} strokeWidth={6} strokeLinecap="round" />
          <rect x="48" y="144" width="16" height="22" rx="7" fill="#3D6FB6" stroke={INK} strokeWidth={3} />
          <rect x="136" y="144" width="16" height="22" rx="7" fill="#3D6FB6" stroke={INK} strokeWidth={3} />
        </g>
      )}
      {x.has('headset') && (
        <g fill="none" stroke={INK} strokeWidth={4} strokeLinecap="round">
          <path d="M52 96 C50 54 150 54 148 96" />
          <path d="M52 108 q4 26 30 22" />
          <circle cx="84" cy="130" r="4" fill={INK} />
          <rect x="44" y="94" width="14" height="20" rx="6" fill={INK} />
        </g>
      )}
    </g>
  )
}

// ---------------------------------------------------------------------------
// Poses: braços desenhados por cima de qualquer personagem. Uma peça, muitas cenas.
// ---------------------------------------------------------------------------

const ARM_STYLE: Record<string, { skin: string; sleeve: string }> = {
  roberto: { skin: '#F1C7A1', sleeve: '#FFFFFF' },
  marcelo: { skin: '#E0A47A', sleeve: '#FACC15' },
  julia: { skin: '#8A5A3C', sleeve: '#FACC15' },
  patricia: { skin: '#F3D2B5', sleeve: '#3A3A3A' },
}

function armStyle(who: string) {
  if (ARM_STYLE[who]) return ARM_STYLE[who]
  const sp = SPECS[who]
  if (!sp) return { skin: '#D9A27C', sleeve: '#FFFFFF' }
  const sleeve = sp.outfit === 'avental' ? '#3A3A3A' : sp.outfit === 'colete' || sp.outfit === 'garcom' ? '#FFFFFF' : sp.outfitColor
  return { skin: sp.skin, sleeve }
}

function Arms({ pose, who }: { pose: Pose; who: string }) {
  const { skin, sleeve } = armStyle(who)
  const arm = (d: string) => (
    <g fill="none" strokeLinecap="round">
      <path d={d} stroke={INK} strokeWidth={23} />
      <path d={d} stroke={sleeve} strokeWidth={15} />
    </g>
  )
  const hand = (cx: number, cy: number, r = 9.5) => <circle cx={cx} cy={cy} r={r} fill={skin} stroke={INK} strokeWidth={3.5} />
  const finger = (d: string) => (
    <g fill="none" strokeLinecap="round">
      <path d={d} stroke={INK} strokeWidth={10} />
      <path d={d} stroke={skin} strokeWidth={4.5} />
    </g>
  )
  switch (pose) {
    case 'bracos-cruzados':
      return (
        <g className="pose pose--cruzados">
          {arm('M46 198 Q74 170 130 178')}
          {arm('M154 198 Q126 172 70 182')}
          {hand(130, 178)}
          {hand(70, 182)}
        </g>
      )
    case 'apontando':
      return (
        <g className="pose pose--apontando">
          {arm('M156 198 Q178 164 178 132')}
          {finger('M178 124 L184 104')}
          {hand(178, 128)}
        </g>
      )
    case 'maos-na-cabeca':
      return (
        <g className="pose pose--cabeca">
          {arm('M38 200 Q20 152 40 112')}
          {arm('M162 200 Q180 152 160 112')}
          {hand(42, 106, 12)}
          {hand(158, 106, 12)}
        </g>
      )
    case 'polegar':
      return (
        <g className="pose pose--polegar">
          {arm('M158 200 Q170 178 152 162')}
          {finger('M150 152 L150 136')}
          {hand(150, 160, 11)}
        </g>
      )
    case 'mao-no-queixo':
      return (
        <g className="pose pose--queixo">
          {arm('M150 200 Q152 172 124 152')}
          {hand(120, 148, 10.5)}
        </g>
      )
    case 'acenando':
      return (
        <g className="pose pose--acenando">
          {arm('M158 198 Q180 162 176 124')}
          {hand(176, 116, 12)}
          <path d="M190 104 l8 -6 M192 118 l10 0" stroke={INK} strokeWidth={3} strokeLinecap="round" />
        </g>
      )
    case 'celular':
      return (
        <g className="pose pose--celular">
          {arm('M44 200 Q62 182 88 180')}
          {arm('M156 200 Q138 182 112 180')}
          <rect x="84" y="152" width="32" height="44" rx="6" fill={INK} />
          <rect x="88" y="157" width="24" height="32" rx="3" fill="#9CC3E6" />
          <path d="M92 165 h14 M92 171 h10" stroke="#fff" strokeWidth={2.5} strokeLinecap="round" />
          {hand(88, 182)}
          {hand(112, 182)}
        </g>
      )
    case 'bandeja':
      return (
        <g className="pose pose--bandeja">
          {arm('M156 200 Q182 176 172 140')}
          <ellipse cx="170" cy="134" rx="40" ry="9" fill="#C9CFD2" stroke={INK} strokeWidth={4} />
          <path d="M146 128 q24 -34 48 0 z" fill="#E3E8EA" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
          <circle cx="170" cy="96" r="4" fill={INK} />
          {hand(170, 142, 9)}
        </g>
      )
    default:
      return null
  }
}

const LABELS: Record<CharacterId, string> = {
  roberto: 'Roberto, o chefe',
  marcelo: 'Marcelo, o cliente',
  julia: 'Júlia, a colega experiente',
  patricia: 'Patrícia, do RH',
  lurdes: 'Dona Lurdes, a dona do restaurante',
  arnaldo: 'Seu Arnaldo, o cliente exigente',
  tiao: 'Tião, o cozinheiro',
  wesley: 'Wesley, o supervisor',
  neide: 'Dona Neide, a cliente',
  bia: 'Bia, a caixa veterana',
  'heroi-programador': 'Você, programador',
  'heroi-garcom': 'Você, garçom',
  'heroi-caixa': 'Você, operador de caixa',
}

const EXPRESSION_LABEL: Record<Expression, string> = {
  neutro: 'expressão neutra',
  feliz: 'parece satisfeito',
  bravo: 'parece irritado',
  preocupado: 'parece preocupado',
  chocado: 'parece assustado',
  cansado: 'parece cansado',
  confiante: 'parece confiante',
}

export function Portrait({
  who,
  expression = 'neutro',
  size = 160,
  className,
  decorative = false,
  pose = 'nenhuma',
}: {
  who: CharacterId
  expression?: Expression
  pose?: Pose
  size?: number
  className?: string
  decorative?: boolean
}) {
  const Custom = ({ roberto: Roberto, marcelo: Marcelo, julia: Julia, patricia: Patricia } as Record<string, typeof Roberto>)[who]
  const spec = SPECS[who]
  return (
    <svg
      viewBox="0 0 200 200"
      width={size}
      height={size}
      className={`portrait portrait--${expression} ${className ?? ''}`}
      role={decorative ? undefined : 'img'}
      aria-hidden={decorative || undefined}
      aria-label={decorative ? undefined : `${LABELS[who] ?? who} — ${EXPRESSION_LABEL[expression]}`}
      data-expression={expression}
    >
      {Custom ? <Custom e={expression} /> : spec ? <GenericBody s={spec} e={expression} /> : null}
      {pose !== 'nenhuma' && <Arms pose={pose} who={who} />}
    </svg>
  )
}
