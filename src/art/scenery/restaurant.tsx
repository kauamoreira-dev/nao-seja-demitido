import { useId } from 'react'
import { Extra, FAR, INK, LightOverlay, Mug, PendantLamp, Sky, type Light } from './common'

// Cantina da Dona Lurdes: salão, mesa do cliente e cozinha.

const DISPLAY = "'Bricolage Grotesque Variable', sans-serif"

function Tickets({ x, y, n, w = 46 }: { x: number; y: number; n: number; w?: number }) {
  return (
    <g>
      <path d={`M${x - 10} ${y} h${n * (w + 8) + 20}`} stroke={INK} strokeWidth={6} />
      {Array.from({ length: n }, (_, i) => (
        <g key={i} transform={`rotate(${(i % 3) - 1} ${x + i * (w + 8)} ${y})`}>
          <rect x={x + i * (w + 8)} y={y} width={w} height={64} fill="#fff" stroke={FAR} strokeWidth={3} />
          <path d={`M${x + i * (w + 8) + 8} ${y + 18} h${w - 16} M${x + i * (w + 8) + 8} ${y + 32} h${w - 22} M${x + i * (w + 8) + 8} ${y + 46} h${w - 18}`} stroke="#9AA3A8" strokeWidth={4} />
        </g>
      ))}
    </g>
  )
}

function Steam({ x, y }: { x: number; y: number }) {
  return <path className="steam" d={`M${x} ${y} q-16 -26 0 -52 q16 -26 0 -52 M${x + 30} ${y} q-16 -26 0 -52 q16 -26 0 -52`} fill="none" stroke="#fff" strokeWidth={7} strokeLinecap="round" opacity={0.8} />
}

/** Mesa de fundo com dois clientes (plano médio). */
function BackTable({ x, y, s = 1, chairs = false }: { x: number; y: number; s?: number; chairs?: boolean }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {chairs ? (
        <g stroke={FAR} strokeWidth={4} fill="#B07A4C">
          <path d="M-90 -40 h70 v-60 h-70 z M20 -40 h70 v-60 h-70 z" />
          <path d="M-85 -100 v-40 M-25 -100 v-40 M25 -100 v-40 M85 -100 v-40" fill="none" />
        </g>
      ) : (
        <g>
          <Extra x={-80} y={-150} s={0.7} shirt="#E3A6A0" skin="#D8A07A" hair="#3A2A20" />
          <Extra x={80} y={-150} s={0.7} shirt="#A7C4A0" skin="#F1C7A1" hair="#8D8780" />
        </g>
      )}
      <ellipse cx="0" cy="-30" rx="150" ry="26" fill="#E9D9C0" stroke={FAR} strokeWidth={4} />
      <path d="M-150 -30 v12 a150 26 0 0 0 300 0 v-12" fill="#D84B3F" stroke={FAR} strokeWidth={4} />
      <path d="M-10 -10 v70 M-40 60 h60" stroke={FAR} strokeWidth={6} />
      {!chairs && (
        <g>
          <ellipse cx="-50" cy="-36" rx="30" ry="9" fill="#fff" stroke={FAR} strokeWidth={3} />
          <ellipse cx="50" cy="-36" rx="30" ry="9" fill="#fff" stroke={FAR} strokeWidth={3} />
        </g>
      )}
    </g>
  )
}

export function RestaurantBack({ light, place, props = [] }: { light: Light; place: 'salao' | 'mesa' | 'cozinha'; props?: string[] }) {
  const id = useId().replace(/:/g, '')
  if (place === 'cozinha') {
    const many = props.includes('muitas-comandas')
    return (
      <svg className="layer" viewBox="0 0 1600 900" preserveAspectRatio="none" aria-hidden>
        <rect width="1600" height="900" fill="#E7EEF0" />
        <g stroke="#CBD6DA" strokeWidth={3}>
          {Array.from({ length: 20 }, (_, i) => (
            <path key={`v${i}`} d={`M${i * 80} 0 V620`} />
          ))}
          {Array.from({ length: 8 }, (_, i) => (
            <path key={`h${i}`} d={`M0 ${i * 80} H1600`} />
          ))}
        </g>
        <rect y="620" width="1600" height="280" fill="#9AA3A8" />
        {/* coifa e fogão */}
        <path d="M280 60 h640 l-60 150 h-520 z" fill="#C9CFD2" stroke={INK} strokeWidth={8} strokeLinejoin="round" />
        <rect x="300" y="420" width="600" height="200" fill="#5A5A62" stroke={INK} strokeWidth={8} />
        {[380, 560, 740].map((x, i) => (
          <g key={x}>
            <rect x={x - 70} y={340 - (i % 2) * 20} width="140" height={80 + (i % 2) * 20} rx="10" fill={['#3A3A40', '#B5553A', '#3A3A40'][i]} stroke={INK} strokeWidth={6} />
            <Steam x={x - 14} y={330 - (i % 2) * 20} />
          </g>
        ))}
        <rect x="300" y="400" width="600" height="20" fill="#3A3A40" />
        <path d="M940 420 l30 -150 l30 150" fill="#FF6257" opacity={0.25} />
        {/* panelas penduradas */}
        <path d="M1000 120 h440" stroke={INK} strokeWidth={6} />
        {[1040, 1130, 1220, 1310, 1400].map((x, i) => (
          <g key={x}>
            <path d={`M${x} 120 v30`} stroke={INK} strokeWidth={4} />
            <circle cx={x} cy={180 + (i % 2) * 10} r={i % 2 ? 34 : 28} fill="#9AA3A8" stroke={INK} strokeWidth={5} />
          </g>
        ))}
        <Tickets x={980} y={280} n={many ? 9 : 5} w={40} />
        <text x="1000" y="400" fontFamily={DISPLAY} fontWeight={800} fontSize={28} fill="#C2261B" opacity={many ? 1 : 0}>
          14 COMANDAS
        </text>
        <rect x="1060" y="440" width="420" height="20" fill="#C9CFD2" stroke={INK} strokeWidth={5} />
        <LightOverlay light={light} id={`kt-${id}`} />
      </svg>
    )
  }
  const night = light === 'noite'
  const closing = props.includes('cadeiras-em-cima')
  return (
    <svg className="layer" viewBox="0 0 1600 900" preserveAspectRatio="none" aria-hidden>
      <rect width="1600" height="900" fill="#F2E3C6" />
      {/* azulejo na meia parede */}
      <rect y="440" width="1600" height="180" fill="#F7EEDC" />
      <g stroke="#E0CBA4" strokeWidth={3}>
        {Array.from({ length: 23 }, (_, i) => (
          <path key={i} d={`M${i * 70} 440 V620`} />
        ))}
        <path d="M0 500 H1600 M0 560 H1600" />
      </g>
      <path d="M0 440 H1600" stroke="#B5553A" strokeWidth={10} />
      {/* piso de madeira */}
      <rect y="620" width="1600" height="280" fill="#B5793F" />
      <g stroke="#9A6432" strokeWidth={4}>
        {[660, 710, 770, 840].map((y) => (
          <path key={y} d={`M0 ${y} H1600`} />
        ))}
      </g>
      {/* lousa do dia */}
      <g transform="translate(220 100) rotate(-2)">
        <rect width="220" height="230" rx="6" fill="#2E3B32" stroke="#8B5A2B" strokeWidth={14} />
        <text x="110" y="52" textAnchor="middle" fill="#F5F1E8" fontFamily={DISPLAY} fontWeight={800} fontSize={30}>
          HOJE
        </text>
        <g fill="#F5F1E8" fontFamily="'Atkinson Hyperlegible', sans-serif" fontSize={20}>
          <text x="24" y="98">Parmegiana</text>
          <text x="24" y="134">Lasanha</text>
          <text x="24" y="170">Feijoada*</text>
        </g>
        <text x="24" y="206" fill="#FACC15" fontFamily="'Atkinson Hyperlegible', sans-serif" fontSize={18}>
          *só sábado
        </text>
      </g>
      {/* foto da fundação */}
      <rect x="500" y="140" width="130" height="100" fill="#E3D9C4" stroke={INK} strokeWidth={7} />
      <text x="565" y="200" textAnchor="middle" fontFamily={DISPLAY} fontWeight={800} fontSize={26} fill={FAR}>
        1994
      </text>
      {/* passa-pratos da cozinha ao fundo */}
      <rect x="880" y="200" width="440" height="230" fill="#3A3A40" stroke={INK} strokeWidth={10} />
      <rect x="890" y="210" width="420" height="210" fill={night ? '#5A4A3A' : '#6E5A44'} />
      <path d="M900 330 q30 -60 60 0 M1140 330 q30 -60 60 0" fill="#FF9E6B" opacity={0.5} />
      <Extra x={1100} y={300} s={0.75} shirt="#FFFFFF" skin="#7A4E32" hair="#FFFFFF" />
      <Steam x={980} y={300} />
      <rect x="870" y="420" width="460" height="22" fill="#C9CFD2" stroke={INK} strokeWidth={6} />
      <Tickets x={900} y={176} n={6} w={40} />
      {/* janela da rua */}
      <Sky light={light} x={1380} y={150} w={200} h={250} id={`rs-${id}`} city />
      <rect x={1374} y={144} width={212} height={262} fill="none" stroke={INK} strokeWidth={10} />
      {props.includes('onibus') && (
        <g>
          <rect x="1390" y="270" width="200" height="110" rx="14" fill="#FACC15" stroke={INK} strokeWidth={6} />
          <rect x="1404" y="286" width="44" height="36" fill="#9CC3E6" stroke={INK} strokeWidth={3} />
          <rect x="1460" y="286" width="44" height="36" fill="#9CC3E6" stroke={INK} strokeWidth={3} />
          <rect x="1516" y="286" width="44" height="36" fill="#9CC3E6" stroke={INK} strokeWidth={3} />
          <text x="1490" y="366" textAnchor="middle" fontFamily={DISPLAY} fontWeight={800} fontSize={20} fill={INK}>
            EXCURSÃO
          </text>
        </g>
      )}
      {/* plano médio: mesas */}
      <BackTable x={1180} y={640} s={0.95} chairs={closing} />
      {!closing && <BackTable x={110} y={640} s={0.85} />}
      {props.includes('fila-porta') && (
        <g>
          <Extra x={1480} y={500} s={0.65} shirt="#E3A6A0" />
          <Extra x={1550} y={510} s={0.62} shirt="#9CC3E6" back />
        </g>
      )}
      <PendantLamp x={700} len={110} glow={!closing} />
      <PendantLamp x={1460} len={70} color="#FACC15" glow={!closing} />
      {night && (
        <path d="M0 40 q200 40 400 0 q200 40 400 0 q200 40 400 0 q200 40 400 0" fill="none" stroke={INK} strokeWidth={3} />
      )}
      {night &&
        Array.from({ length: 16 }, (_, i) => <circle key={i} cx={50 + i * 100} cy={58} r="9" fill="#FFE27A" stroke={INK} strokeWidth={2} />)}
      <LightOverlay light={light} id={`rs-${id}`} />
    </svg>
  )
}

/** Primeiro plano da cantina conforme o lugar e os objetos da cena. */
export function RestaurantFront({ place, props = [] }: { place: 'salao' | 'mesa' | 'cozinha'; props?: string[] }) {
  if (place === 'cozinha') {
    return (
      <svg className="layer layer--front" viewBox="0 0 1600 900" preserveAspectRatio="none" aria-hidden>
        <path d="M0 768 H1600 V900 H0 Z" fill="#9AA3A8" />
        <path d="M0 746 H1600 V780 H0 Z" fill="#DCE2E5" stroke={INK} strokeWidth={6} />
        {[1080, 1260, 1420].map((x) => (
          <g key={x}>
            <ellipse cx={x} cy="744" rx="70" ry="16" fill="#fff" stroke={INK} strokeWidth={5} />
            <ellipse cx={x} cy="736" rx="38" ry="12" fill={x === 1260 ? '#E0A04A' : '#B5553A'} />
          </g>
        ))}
        {props.includes('comanda-grande') && (
          <g transform="rotate(-6 640 700)">
            <rect x="560" y="610" width="160" height="150" fill="#fff" stroke={INK} strokeWidth={6} />
            <text x="580" y="650" fontFamily={DISPLAY} fontWeight={800} fontSize={22} fill={INK}>
              MESA 12
            </text>
            <text x="640" y="726" textAnchor="middle" fontFamily={DISPLAY} fontWeight={800} fontSize={58} fill="#3D6FB6">
              4?9?
            </text>
          </g>
        )}
      </svg>
    )
  }
  if (place === 'mesa') {
    return (
      <svg className="layer layer--front" viewBox="0 0 1600 900" preserveAspectRatio="none" aria-hidden>
        <ellipse cx="900" cy="770" rx="340" ry="56" fill="#fff" stroke={INK} strokeWidth={7} />
        <path d="M560 770 v60 a340 56 0 0 0 680 0 v-60" fill="#D84B3F" stroke={INK} strokeWidth={7} />
        <g stroke="#fff" strokeWidth={10} opacity={0.6}>
          {[620, 700, 780, 860, 940, 1020, 1100, 1180].map((x) => (
            <path key={x} d={`M${x} 790 v60`} />
          ))}
        </g>
        <path d="M900 880 v20" stroke={INK} strokeWidth={14} />
        {props.includes('bolo') ? (
          <g>
            <rect x="830" y="680" width="140" height="80" rx="10" fill="#FF9E8F" stroke={INK} strokeWidth={6} />
            <path d="M830 700 q35 20 70 0 q35 20 70 0" fill="#fff" stroke={INK} strokeWidth={4} />
            <rect x="893" y="630" width="14" height="52" fill="#FACC15" stroke={INK} strokeWidth={4} />
            <path className="flame" d="M900 600 q-14 18 0 30 q14 -12 0 -30 z" fill="#FF6257" stroke={INK} strokeWidth={3} />
            <circle cx="900" cy="618" r="60" fill="#FFE27A" opacity={0.25} />
          </g>
        ) : props.includes('cardapio') ? (
          <g transform="rotate(-8 900 740)">
            <rect x="820" y="712" width="170" height="56" rx="6" fill="#8B1E1E" stroke={INK} strokeWidth={6} />
            <text x="905" y="748" textAnchor="middle" fontFamily={DISPLAY} fontWeight={800} fontSize={22} fill="#FACC15">
              CARDÁPIO
            </text>
          </g>
        ) : (
          <g>
            <ellipse cx="880" cy="748" rx="92" ry="24" fill="#fff" stroke={INK} strokeWidth={6} />
            <path d="M826 742 q54 -30 108 0 q-54 16 -108 0 z" fill={props.includes('prato-carne') ? '#8B3A1E' : '#E0A04A'} stroke={INK} strokeWidth={4} />
            {props.includes('prato-carne') && <path d="M846 736 l20 -6 M876 730 l20 -4" stroke="#C26A3A" strokeWidth={4} />}
          </g>
        )}
        <rect x="1060" y="690" width="40" height="70" rx="6" fill="#DCEFF7" stroke={INK} strokeWidth={5} />
        <path d="M700 742 v-40 M720 742 v-40 M710 702 v40" stroke={INK} strokeWidth={5} />
      </svg>
    )
  }
  // salão
  return (
    <svg className="layer layer--front" viewBox="0 0 1600 900" preserveAspectRatio="none" aria-hidden>
      <path d="M1120 900 L1180 760 H1640 V900 Z" fill="#8B5E3C" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
      {(props.includes('cafes') || props.includes('xicaras')) && (
        <g>
          <Mug x={1230} y={708} color="#fff" steam />
          <Mug x={1340} y={712} color="#fff" steam />
        </g>
      )}
      {props.includes('vassoura') && (
        <g transform="rotate(14 120 700)">
          <path d="M120 360 V760" stroke="#B07A4C" strokeWidth={16} strokeLinecap="round" />
          <path d="M80 760 h80 l20 100 h-120 z" fill="#FACC15" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
        </g>
      )}
      {props.includes('maquininha') && (
        <g transform="rotate(-8 1000 700)">
          <rect x="930" y="600" width="140" height="210" rx="20" fill="#3A3A40" stroke={INK} strokeWidth={7} />
          <rect x="950" y="622" width="100" height="70" rx="6" fill="#C2261B" />
          <text x="1000" y="664" textAnchor="middle" fontFamily={DISPLAY} fontWeight={800} fontSize={22} fill="#fff">
            ERRO
          </text>
          {[0, 1, 2].map((r) => [0, 1, 2].map((c) => <rect key={`${r}${c}`} x={952 + c * 34} y={712 + r * 28} width={26} height={20} rx={4} fill="#C9CFD2" />))}
        </g>
      )}
    </svg>
  )
}
