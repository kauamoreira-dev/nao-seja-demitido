import { useId } from 'react'
import { Extra, FAR, INK, LightOverlay, Sky, type Light } from './common'

// Supermercado Preço Bom (caixa) e o ônibus de volta para casa.

const DISPLAY = "'Bricolage Grotesque Variable', sans-serif"
const PRODUCT = ['#FF6257', '#FACC15', '#3D6FB6', '#3E7D4E', '#F5F1E8', '#B5553A', '#9CC3E6']

function Shelf({ x, y, w, rows = 3, scale = 1 }: { x: number; y: number; w: number; rows?: number; scale?: number }) {
  const rowH = 70 * scale
  return (
    <g>
      <rect x={x} y={y} width={w} height={rows * rowH + 16} fill="#D3DADD" stroke={FAR} strokeWidth={4} />
      {Array.from({ length: rows }, (_, r) => (
        <g key={r}>
          {Array.from({ length: Math.floor(w / (34 * scale)) }, (_, i) => {
            const ph = (36 + ((i * 7 + r * 5) % 4) * 6) * scale
            return (
              <rect
                key={i}
                x={x + 8 + i * 34 * scale}
                y={y + (r + 1) * rowH - ph}
                width={26 * scale}
                height={ph}
                rx={3}
                fill={PRODUCT[(i + r * 3) % PRODUCT.length]}
                stroke={FAR}
                strokeWidth={2}
              />
            )
          })}
          <rect x={x} y={y + (r + 1) * rowH} width={w} height={10} fill="#9AA3A8" stroke={FAR} strokeWidth={2} />
          {r === rows - 1 && (
            <g>
              {Array.from({ length: Math.floor(w / 120) }, (_, i) => (
                <rect key={i} x={x + 20 + i * 120} y={y + (r + 1) * rowH + 12} width={50} height={18} fill="#FACC15" stroke={FAR} strokeWidth={2} />
              ))}
            </g>
          )}
        </g>
      ))}
    </g>
  )
}

function Cart({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M0 0 h120 l-14 70 h-92 z" fill="none" stroke={FAR} strokeWidth={6} strokeLinejoin="round" />
      <path d="M10 18 h104 M14 40 h96" stroke={FAR} strokeWidth={3} />
      {[20, 50, 80].map((px, i) => (
        <rect key={px} x={px} y={-24 - (i % 2) * 10} width={24} height={30 + (i % 2) * 10} fill={PRODUCT[i + 1]} stroke={FAR} strokeWidth={2} />
      ))}
      <circle cx="24" cy="86" r="9" fill={FAR} />
      <circle cx="96" cy="86" r="9" fill={FAR} />
    </g>
  )
}

export function MarketBack({ light, props = [] }: { light: Light; props?: string[] }) {
  const id = useId().replace(/:/g, '')
  const queue = props.includes('fila-longa') ? 5 : props.includes('fila') ? 3 : props.includes('loja-vazia') ? 0 : 1
  return (
    <svg className="layer" viewBox="0 0 1600 900" preserveAspectRatio="none" aria-hidden>
      <rect width="1600" height="900" fill="#E9EEF0" />
      {/* teto com luminárias */}
      <rect width="1600" height="70" fill="#C9CFD2" />
      {[160, 560, 960, 1360].map((x) => (
        <g key={x}>
          <rect x={x - 120} y="58" width="240" height="16" rx="6" fill="#FFFDF0" stroke={FAR} strokeWidth={3} />
          <path d={`M${x - 110} 74 L${x - 220} 600 H${x + 220} L${x + 110} 74 Z`} fill="#FFFDE8" opacity={props.includes('loja-vazia') ? 0.03 : 0.12} />
        </g>
      ))}
      {/* corredores ao fundo */}
      <Shelf x={20} y={150} w={420} />
      <Shelf x={520} y={190} w={330} rows={3} scale={0.8} />
      <Shelf x={1100} y={150} w={480} />
      {/* portas de entrada com a luz de fora */}
      <Sky light={light} x={880} y={230} w={180} h={300} id={`mk-${id}`} city={false} />
      <rect x={874} y={224} width={192} height={312} fill="none" stroke={INK} strokeWidth={8} />
      <path d="M970 230 V530" stroke={INK} strokeWidth={5} />
      {/* placas */}
      <g transform="translate(150 96) rotate(-5)">
        <rect width="170" height="56" rx="6" fill="#FACC15" stroke={INK} strokeWidth={6} />
        <text x="85" y="38" textAnchor="middle" fill="#C2261B" fontFamily={DISPLAY} fontWeight={800} fontSize={30}>
          OFERTA!
        </text>
      </g>
      <g transform="translate(1250 92) rotate(4)">
        <rect width="200" height="56" rx="6" fill="#3D6FB6" stroke={INK} strokeWidth={6} />
        <text x="100" y="38" textAnchor="middle" fill="#fff" fontFamily={DISPLAY} fontWeight={800} fontSize={24}>
          CORREDOR 3
        </text>
      </g>
      {/* piso */}
      <rect y="600" width="1600" height="300" fill="#DDE3E5" />
      <g fill="#CDD4D7">
        {Array.from({ length: 16 }, (_, i) => (
          <rect key={i} x={i * 100 + (i % 2) * 50} y={620 + (i % 2) * 60} width="50" height="60" />
        ))}
      </g>
      {/* plano médio: fila com carrinhos */}
      {Array.from({ length: queue }, (_, i) => (
        <g key={i}>
          <Extra x={1120 + i * 95} y={440 - (i % 2) * 6} s={0.72 - i * 0.03} shirt={['#E3A6A0', '#A7C4A0', '#9CC3E6', '#F5D58A', '#C9B5E0'][i]} skin={['#E8C3A0', '#8A5A3C', '#F1C7A1', '#C98E64', '#F3D2B5'][i]} />
          {i % 2 === 0 && <Cart x={1050 + i * 95} y={560} s={0.6} />}
        </g>
      ))}
      <LightOverlay light={light} id={`mk-${id}`} />
    </svg>
  )
}

/** O caixa: esteira, registradora com visor, gaveta, sacolas e os produtos da cena. */
export function CheckoutFront({ screen = 'CAIXA 4', props = [] }: { screen?: string; props?: string[] }) {
  const items = props.includes('muitos-itens') ? 9 : 4
  return (
    <svg className="layer layer--front" viewBox="0 0 1600 900" preserveAspectRatio="none" aria-hidden>
      {/* balcão */}
      <path d="M0 786 H1600 V900 H0 Z" fill="#5A5A62" />
      <path d="M0 760 H1600 V792 H0 Z" fill="#C9CFD2" stroke={INK} strokeWidth={6} />
      {/* esteira */}
      <rect x="640" y="730" width="980" height="40" fill="#2B2B30" stroke={INK} strokeWidth={6} />
      <g stroke="#45454C" strokeWidth={4}>
        {Array.from({ length: 24 }, (_, i) => (
          <path key={i} d={`M${660 + i * 40} 736 v28`} />
        ))}
      </g>
      {/* produtos na esteira */}
      {props.includes('melancia') ? (
        <g>
          <ellipse cx="900" cy="690" rx="120" ry="66" fill="#3E7D4E" stroke={INK} strokeWidth={7} />
          <path d="M790 680 q110 -50 220 0 M800 706 q100 -40 200 0" fill="none" stroke="#2C5E39" strokeWidth={8} />
          <rect x="940" y="650" width="70" height="34" fill="#fff" stroke={INK} strokeWidth={4} transform="rotate(-8 975 667)" />
          <text x="975" y="674" textAnchor="middle" fontFamily={DISPLAY} fontWeight={800} fontSize={18} fill="#C2261B" transform="rotate(-8 975 667)">
            ???
          </text>
        </g>
      ) : (
        Array.from({ length: items }, (_, i) => (
          <rect key={i} x={740 + i * 96} y={736 - (30 + (i % 3) * 8)} width={60 - (i % 2) * 14} height={30 + (i % 3) * 8} rx={5} fill={PRODUCT[(i + 2) % PRODUCT.length]} stroke={INK} strokeWidth={5} />
        ))
      )}
      {props.includes('pao-forma') && (
        <g>
          <rect x="1120" y="666" width="150" height="70" rx="26" fill="#E8C08A" stroke={INK} strokeWidth={6} />
          <text x="1195" y="710" textAnchor="middle" fontFamily={DISPLAY} fontWeight={800} fontSize={20} fill={INK}>
            PÃO
          </text>
        </g>
      )}
      {props.includes('cafe') && (
        <g>
          <rect x="1120" y="636" width="90" height="100" rx="6" fill="#6B3A1E" stroke={INK} strokeWidth={6} />
          <text x="1165" y="692" textAnchor="middle" fontFamily={DISPLAY} fontWeight={800} fontSize={20} fill="#FACC15">
            CAFÉ
          </text>
          <rect x="1200" y="610" width="110" height="44" fill="#FACC15" stroke={INK} strokeWidth={4} transform="rotate(10 1255 632)" />
          <text x="1255" y="640" textAnchor="middle" fontFamily={DISPLAY} fontWeight={800} fontSize={20} fill={INK} transform="rotate(10 1255 632)">
            14,90
          </text>
        </g>
      )}
      {/* registradora e visor */}
      {/* visor de preço sobre a registradora (sem poste, para não cobrir ninguém) */}
      <path d="M640 600 V650" stroke={INK} strokeWidth={10} />
      <rect x="548" y="566" width="184" height="62" rx="10" fill={INK} />
      <rect x="558" y="576" width="164" height="42" rx="5" fill="#0E2A1A" />
      <text x="640" y="606" textAnchor="middle" fontFamily={DISPLAY} fontWeight={800} fontSize={screen.length > 9 ? 20 : 26} fill="#7CF29A">
        {screen}
      </text>
      <rect x="560" y="640" width="160" height="124" rx="10" fill="#E3D9C4" stroke={INK} strokeWidth={6} />
      <rect x="580" y="660" width="120" height="30" rx="4" fill="#9AA3A8" />
      {[0, 1, 2].map((c) => (
        <rect key={c} x={584 + c * 40} y={704} width={30} height={22} rx={4} fill="#C9CFD2" stroke={INK} strokeWidth={2} />
      ))}
      {/* gaveta de dinheiro aberta */}
      {props.includes('gaveta') && (
        <g>
          <rect x="300" y="764" width="300" height="56" fill="#3A3A40" stroke={INK} strokeWidth={6} />
          {[0, 1, 2, 3].map((i) => (
            <rect key={i} x={316 + i * 70} y={770} width={58} height={36} fill={['#9CE0B5', '#FACC15', '#9CC3E6', '#FF9E8F'][i]} stroke={INK} strokeWidth={3} />
          ))}
        </g>
      )}
      {props.includes('nota-100') && (
        <g transform="rotate(-10 820 744)">
          <rect x="740" y="706" width="170" height="80" rx="6" fill="#9CC3E6" stroke={INK} strokeWidth={6} />
          <text x="825" y="760" textAnchor="middle" fontFamily={DISPLAY} fontWeight={800} fontSize={40} fill="#1E3A6B">
            100
          </text>
        </g>
      )}
      {props.includes('cronometro') && (
        <g>
          <circle cx="1060" cy="420" r="56" fill="#fff" stroke={INK} strokeWidth={7} />
          <rect x="1048" y="350" width="24" height="16" fill={INK} />
          <path d="M1060 420 l22 -30" stroke="#C2261B" strokeWidth={7} strokeLinecap="round" />
          <text x="1060" y="460" textAnchor="middle" fontFamily={DISPLAY} fontWeight={800} fontSize={18} fill={INK}>
            12/min
          </text>
        </g>
      )}
      {/* maquininha */}
      <rect x="760" y="756" width="70" height="30" rx="8" fill="#3A3A40" stroke={INK} strokeWidth={4} />
      {/* sacolas */}
      <g>
        <path d="M1440 640 h120 l-10 120 h-100 z" fill="#F5F1E8" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
        <path d="M1470 640 q30 -50 60 0" fill="none" stroke={INK} strokeWidth={5} />
        <text x="1500" y="712" textAnchor="middle" fontFamily={DISPLAY} fontWeight={800} fontSize={18} fill="#C2261B">
          PREÇO BOM
        </text>
      </g>
    </svg>
  )
}

/** Ônibus à noite, voltando para casa. */
export function BusBack({ light }: { light: Light }) {
  const id = useId().replace(/:/g, '')
  return (
    <svg className="layer" viewBox="0 0 1600 900" preserveAspectRatio="none" aria-hidden>
      <rect width="1600" height="900" fill="#C9CFD2" />
      <rect width="1600" height="90" fill="#9AA3A8" />
      {[0, 1, 2, 3].map((i) => (
        <g key={i}>
          <Sky light={light} x={60 + i * 390} y={150} w={340} h={300} id={`bus-${id}-${i}`} />
          <path d={`M${60 + i * 390} 380 h340`} stroke="#FACC15" strokeWidth={4} opacity={0.6} className="streak" />
          <rect x={54 + i * 390} y={144} width={352} height={312} rx={20} fill="none" stroke={INK} strokeWidth={10} />
        </g>
      ))}
      <rect y="456" width="1600" height="444" fill="#8C96A0" />
      {[220, 860, 1460].map((x) => (
        <path key={x} d={`M${x} 90 V900`} stroke="#FACC15" strokeWidth={16} />
      ))}
      <path d="M0 120 H1600" stroke="#FACC15" strokeWidth={10} />
      <Extra x={1200} y={520} s={0.7} shirt="#A7C4A0" skin="#C98E64" back />
      <LightOverlay light={light} id={`bus-${id}`} />
    </svg>
  )
}

export function BusFront() {
  return (
    <svg className="layer layer--front" viewBox="0 0 1600 900" preserveAspectRatio="none" aria-hidden>
      <path d="M120 900 V780 q0 -30 30 -30 h860 q30 0 30 30 V900 Z" fill="#3D6FB6" stroke={INK} strokeWidth={7} />
      <path d="M160 790 h820" stroke="#2D5A9C" strokeWidth={8} />
      <path d="M1100 900 V780 q0 -30 30 -30 h500 V900 Z" fill="#3D6FB6" stroke={INK} strokeWidth={7} />
    </svg>
  )
}
