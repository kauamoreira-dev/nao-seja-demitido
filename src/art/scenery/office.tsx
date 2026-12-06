import { useId } from 'react'
import { Clock, Extra, FAR, INK, LightOverlay, Mug, Plant, PostIts, Sky, type Light } from './common'

// Escritório, sala de reunião e casa (programador).

const DISPLAY = "'Bricolage Grotesque Variable', sans-serif"

/** Conteúdo da tela do monitor: ajuda a entender a situação antes de ler. */
export function ScreenContent({ screen = 'codigo', x, y, w, h }: { screen?: string; x: number; y: number; w: number; h: number }) {
  const cx = x + w / 2
  switch (screen) {
    case 'erro':
      return (
        <g>
          <rect x={x} y={y} width={w} height={h} fill="#C2261B" />
          <path d={`M${cx} ${y + 22} l26 46 h-52 z`} fill="#FACC15" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
          <text x={cx} y={y + 62} textAnchor="middle" fontFamily={DISPLAY} fontWeight={800} fontSize={26} fill={INK}>
            !
          </text>
          <text x={cx} y={y + h - 22} textAnchor="middle" fontFamily={DISPLAY} fontWeight={800} fontSize={30} fill="#fff">
            R$ -3,00
          </text>
        </g>
      )
    case 'email':
      return (
        <g>
          <rect x={x} y={y} width={w} height={h} fill="#fff" />
          <rect x={x} y={y} width={w} height={28} fill="#FACC15" />
          <path d={`M${x + 16} ${y + 46} h${w - 32} M${x + 16} ${y + 66} h${w - 60} M${x + 16} ${y + 86} h${w - 44}`} stroke="#9AA3A8" strokeWidth={8} strokeLinecap="round" />
          <text x={x + 16} y={y + 20} fontFamily={DISPLAY} fontWeight={800} fontSize={16} fill={INK}>
            URGENTE!!!
          </text>
        </g>
      )
    case 'chat':
      return (
        <g>
          <rect x={x} y={y} width={w} height={h} fill="#E9F0E4" />
          <rect x={x + 14} y={y + 18} width={w * 0.6} height={30} rx={12} fill="#fff" stroke={INK} strokeWidth={3} />
          <rect x={x + 14} y={y + 58} width={w * 0.5} height={30} rx={12} fill="#fff" stroke={INK} strokeWidth={3} />
          <rect x={x + w * 0.4} y={y + 98} width={w * 0.5} height={30} rx={12} fill="#FACC15" stroke={INK} strokeWidth={3} />
        </g>
      )
    case 'pao3d':
      return (
        <g>
          <rect x={x} y={y} width={w} height={h} fill="#1E2B3A" />
          <path d={`M${x + 20} ${y + h - 20} l${w / 2 - 20} -30 l${w / 2 - 20} 30`} fill="none" stroke="#3D6FB6" strokeWidth={3} />
          <ellipse cx={cx} cy={y + h / 2} rx={w * 0.3} ry={h * 0.2} fill="#E0A04A" stroke={INK} strokeWidth={4} />
          <path d={`M${cx - 30} ${y + h / 2 - 8} q10 14 20 0 q10 14 20 0`} fill="none" stroke="#B97A2E" strokeWidth={4} />
          <text x={x + 12} y={y + 22} fontFamily={DISPLAY} fontWeight={800} fontSize={14} fill="#9CE0B5">
            AR 3D
          </text>
        </g>
      )
    case 'doc':
      return (
        <g>
          <rect x={x} y={y} width={w} height={h} fill="#fff" />
          {[0, 1, 2, 3].map((i) => (
            <g key={i}>
              <rect x={x + 16} y={y + 18 + i * 32} width={18} height={18} rx={3} fill="none" stroke={INK} strokeWidth={3} />
              {i < 2 && <path d={`M${x + 19} ${y + 27 + i * 32} l5 5 l9 -10`} stroke="#3E7D4E" strokeWidth={4} fill="none" />}
              <path d={`M${x + 46} ${y + 27 + i * 32} h${w - 70}`} stroke="#9AA3A8" strokeWidth={7} strokeLinecap="round" />
            </g>
          ))}
        </g>
      )
    case 'calendario':
      return (
        <g>
          <rect x={x} y={y} width={w} height={h} fill="#fff" />
          {['S', 'T', 'Q', 'Q', 'S'].map((d, i) => (
            <text key={i} x={x + 18 + i * ((w - 30) / 5)} y={y + 30} fontFamily={DISPLAY} fontWeight={800} fontSize={18} fill={i === 4 ? '#C2261B' : INK}>
              {d}
            </text>
          ))}
          <circle cx={x + 18 + 4 * ((w - 30) / 5) + 6} cy={y + 24} r={20} fill="none" stroke="#FF6257" strokeWidth={4} />
          <text x={cx} y={y + h - 26} textAnchor="middle" fontFamily={DISPLAY} fontWeight={800} fontSize={30} fill="#C2261B">
            SEXTA!
          </text>
        </g>
      )
    case 'boasvindas':
      return (
        <g>
          <rect x={x} y={y} width={w} height={h} fill="#FACC15" />
          <text x={cx} y={y + h / 2 + 10} textAnchor="middle" fontFamily={DISPLAY} fontWeight={800} fontSize={28} fill={INK}>
            Bem-vindo(a)!
          </text>
        </g>
      )
    default:
      return (
        <g>
          <rect x={x} y={y} width={w} height={h} fill="#1E2B3A" />
          {[0, 1, 2, 3, 4].map((i) => (
            <path
              key={i}
              d={`M${x + 16 + (i % 2) * 22} ${y + 22 + i * 24} h${w * (0.3 + ((i * 17) % 40) / 100)}`}
              stroke={['#9CE0B5', '#FACC15', '#9CC3E6', '#FF9E8F', '#9CE0B5'][i]}
              strokeWidth={8}
              strokeLinecap="round"
            />
          ))}
        </g>
      )
  }
}

function Monitor({ x, screen }: { x: number; screen?: string }) {
  return (
    <g>
      <path d={`M${x + 100} 700 v52 M${x + 60} 758 h80`} stroke={INK} strokeWidth={12} strokeLinecap="round" />
      <rect x={x} y={540} width={220} height={168} rx={10} fill={INK} />
      <ScreenContent screen={screen} x={x + 12} y={552} w={196} h={144} />
      <rect x={x} y={540} width={220} height={168} rx={10} fill="none" stroke={INK} strokeWidth={8} />
      <rect x={x + 160} y={514} width={46} height={46} fill="#FACC15" stroke={INK} strokeWidth={3} transform={`rotate(8 ${x + 183} 537)`} />
    </g>
  )
}

export function OfficeBack({ light, time, people = true }: { light: Light; time: string; people?: boolean }) {
  const id = useId().replace(/:/g, '')
  return (
    <svg className="layer" viewBox="0 0 1600 900" preserveAspectRatio="none" aria-hidden>
      <rect width="1600" height="900" fill="#EDE3CF" />
      <rect y="0" width="1600" height="44" fill="#D9CDB4" />
      {/* piso em perspectiva */}
      <rect y="610" width="1600" height="290" fill="#BCB2A0" />
      <g stroke="#A89E8B" strokeWidth={4}>
        {[-600, -200, 200, 600, 1000, 1400, 1800, 2200].map((x) => (
          <path key={x} d={`M800 610 L${x} 900`} />
        ))}
      </g>
      <rect y="586" width="1600" height="26" fill="#D9CDB4" stroke={FAR} strokeWidth={3} />
      {/* janela */}
      <Sky light={light} x={1012} y={112} w={376} h={346} id={`of-${id}`} />
      <g fill="#F5F1E8" stroke={FAR} strokeWidth={2}>
        {Array.from({ length: 6 }, (_, i) => (
          <rect key={i} x={1014} y={114 + i * 15} width={372} height={11} />
        ))}
      </g>
      <rect x={1006} y={106} width={388} height={358} fill="none" stroke={INK} strokeWidth={12} />
      <path d="M1200 112 V458" stroke={INK} strokeWidth={6} />
      <rect x={990} y={458} width={420} height={18} fill="#D9CDB4" stroke={INK} strokeWidth={5} />
      {/* cartaz da empresa */}
      <g transform="translate(222 126) rotate(-3)">
        <rect width="140" height="180" fill={INK} />
        <rect x="12" y="12" width="116" height="92" fill="#FACC15" />
        <path d="M28 96 l20 -38 l14 20 l12 -14 l24 32 z" fill={INK} />
        <circle cx="98" cy="36" r="12" fill="#FF6257" />
        <text x="70" y="134" textAnchor="middle" fill="#F5F1E8" fontFamily={DISPLAY} fontWeight={800} fontSize={20}>
          SINERGIA
        </text>
        <text x="70" y="156" textAnchor="middle" fill="#F5F1E8" fontSize={11} fontFamily="'Atkinson Hyperlegible', sans-serif">
          juntos somos mais reuniões
        </text>
      </g>
      {/* quadro branco com post-its */}
      <rect x="420" y="108" width="460" height="270" rx="8" fill="#fff" stroke={INK} strokeWidth={9} />
      <path d="M420 392 h460" stroke={INK} strokeWidth={10} strokeLinecap="round" />
      <g stroke="#3D6FB6" strokeWidth={5} fill="none" strokeLinecap="round">
        <path d="M450 150 h120 M450 178 h80 M450 206 h140" />
        <rect x="460" y="246" width="96" height="60" rx="6" />
        <path d="M556 276 h50" />
        <rect x="606" y="246" width="96" height="60" rx="6" />
      </g>
      <text x="470" y="356" fill="#C2261B" fontFamily={DISPLAY} fontWeight={800} fontSize={26}>
        prazo: sexta!!!
      </text>
      <PostIts x={700} y={140} notes={['?', 'v2', 'bug']} />
      <Clock x={942} y={176} r={40} time={time} />
      {/* estante */}
      <rect x="1424" y="300" width="160" height="14" fill="#B07A4C" stroke={INK} strokeWidth={4} />
      {[0, 1, 2, 3].map((i) => (
        <rect key={i} x={1434 + i * 22} y={236 + (i % 2) * 8} width="18" height={64 - (i % 2) * 8} fill={['#3D6FB6', '#FF6257', '#FACC15', '#3E7D4E'][i]} stroke={INK} strokeWidth={3} />
      ))}
      <Plant x={1520} y={204} s={0.9} />
      {/* plano médio: baia de colega */}
      {people && (
        <g>
          <Extra x={1270} y={420} s={0.95} shirt="#9CC3E6" back />
          <rect x="1300" y="410" width="120" height="76" rx="6" fill="#2B2F36" stroke={FAR} strokeWidth={4} />
        </g>
      )}
      <rect x="1060" y="478" width="480" height="150" rx="10" fill="#8FA3B8" stroke={FAR} strokeWidth={5} />
      <path d="M1080 500 h440" stroke="#7D90A5" strokeWidth={4} />
      <LightOverlay light={light} id={`of-${id}`} />
    </svg>
  )
}

/** Primeiro plano do escritório: a mesa com monitor, teclado, caneca e post-its. */
export function OfficeFront({ screen, remote, props = [], light }: { screen?: string; remote: boolean; props?: string[]; light: Light }) {
  return (
    <svg className="layer layer--front" viewBox="0 0 1600 900" preserveAspectRatio="none" aria-hidden>
      <path d="M0 770 L1600 770 L1600 900 L0 900 Z" fill="#A9733F" />
      <path d="M0 752 L1600 752 L1600 790 L0 790 Z" fill="#C98F5C" stroke={INK} strokeWidth={6} />
      <path d="M0 808 h1600" stroke="#8E5F38" strokeWidth={4} />
      <Monitor x={remote ? 820 : 1100} screen={screen} />
      <rect x={remote ? 360 : 250} y={738} width={240} height={22} rx={6} fill="#E3D9C4" stroke={INK} strokeWidth={5} />
      <Mug x={remote ? 640 : 580} y={694} steam={light === 'manha'} />
      {props.includes('caixa-novato') && (
        <g>
          <path d="M1360 640 h170 v118 h-170 z" fill="#C8955C" stroke={INK} strokeWidth={6} />
          <path d="M1360 640 l-24 -26 h170 l24 26" fill="#D9A86E" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
          <text x="1445" y="712" textAnchor="middle" fontFamily={DISPLAY} fontWeight={800} fontSize={24} fill={INK}>
            NOVATO
          </text>
        </g>
      )}
      <PostIts x={remote ? 1080 : 760} y={700} notes={['ok?', '!!']} />
    </svg>
  )
}

export function MeetingBack({ light, props = [] }: { light: Light; props?: string[] }) {
  const id = useId().replace(/:/g, '')
  const projector = props.includes('projetor')
  return (
    <svg className="layer" viewBox="0 0 1600 900" preserveAspectRatio="none" aria-hidden>
      <rect width="1600" height="900" fill="#E4DDCF" />
      <rect y="620" width="1600" height="280" fill="#A99F8C" />
      <Sky light={light} x={1180} y={130} w={300} h={300} id={`mt-${id}`} />
      <rect x={1174} y={124} width={312} height={312} fill="none" stroke={INK} strokeWidth={12} />
      <path d="M1330 130 V430" stroke={INK} strokeWidth={6} />
      {projector ? (
        <g>
          <path d="M260 60 h740" stroke={INK} strokeWidth={10} />
          <rect x="300" y="70" width="660" height="380" fill="#fff" stroke={INK} strokeWidth={8} />
          <rect x="540" y="100" width="180" height="320" rx="22" fill={INK} />
          <rect x="554" y="128" width="152" height="264" rx="8" fill="#FACC15" />
          <text x="630" y="186" textAnchor="middle" fontFamily={DISPLAY} fontWeight={800} fontSize={30} fill={INK}>
            PãoJá
          </text>
          <circle cx="630" cy="260" r="40" fill="#E0A04A" stroke={INK} strokeWidth={5} />
          <rect x="574" y="330" width="112" height="40" rx="10" fill={INK} />
          <text x="630" y="357" textAnchor="middle" fontFamily={DISPLAY} fontWeight={800} fontSize={18} fill="#FACC15">
            PEDIR
          </text>
          <path d="M300 450 l-60 160 M960 450 l60 160" stroke={FAR} strokeWidth={4} opacity={0.3} />
        </g>
      ) : (
        <rect x="300" y="100" width="660" height="330" rx="8" fill="#fff" stroke={INK} strokeWidth={8} />
      )}
      <Plant x={1500} y={490} s={1} />
      <LightOverlay light={light} id={`mt-${id}`} />
    </svg>
  )
}

/** Mesa de reunião: notebooks, cafés e (na demo) a bandeja de sonhos. */
export function MeetingFront({ props = [] }: { props?: string[] }) {
  return (
    <svg className="layer layer--front" viewBox="0 0 1600 900" preserveAspectRatio="none" aria-hidden>
      <path d="M-40 760 L1640 760 L1640 900 L-40 900 Z" fill="#6B4A33" />
      <path d="M-40 744 h1680 v34 h-1680 z" fill="#8B5E3C" stroke={INK} strokeWidth={6} />
      <g>
        <path d="M1080 744 l20 -96 h190 l20 96 z" fill="#3A3A40" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
        <rect x="1108" y="664" width="174" height="64" fill="#9CC3E6" />
      </g>
      <Mug x={150} y={690} color="#fff" steam />
      <Mug x={980} y={690} color="#FF6257" />
      {props.includes('sonhos') && (
        <g>
          <ellipse cx="640" cy="744" rx="130" ry="26" fill="#C9C2B4" stroke={INK} strokeWidth={6} />
          {[560, 620, 680, 720].map((x, i) => (
            <g key={x}>
              <ellipse cx={x} cy={722 - (i % 2) * 8} rx="36" ry="24" fill="#E0A04A" stroke={INK} strokeWidth={5} />
              <ellipse cx={x} cy={712 - (i % 2) * 8} rx="18" ry="6" fill="#FFF2C9" />
            </g>
          ))}
        </g>
      )}
    </svg>
  )
}

/** Sala de casa à noite: o celular vibra no sofá. */
export function HomeBack({ light }: { light: Light }) {
  const id = useId().replace(/:/g, '')
  return (
    <svg className="layer" viewBox="0 0 1600 900" preserveAspectRatio="none" aria-hidden>
      <rect width="1600" height="900" fill="#5B5470" />
      <rect y="640" width="1600" height="260" fill="#3E3850" />
      <Sky light={light} x={980} y={110} w={360} h={330} id={`hm-${id}`} />
      <rect x={974} y={104} width={372} height={342} fill="none" stroke={INK} strokeWidth={12} />
      <path d="M1160 110 V440 M980 275 H1340" stroke={INK} strokeWidth={6} />
      <path d="M940 90 q40 200 0 380 M1380 90 q-40 200 0 380" fill="#FF6257" opacity={0.7} />
      {/* luminária de chão acesa */}
      <path d="M300 640 V250" stroke={INK} strokeWidth={8} />
      <path d="M230 250 h140 l-30 -90 h-80 z" fill="#FACC15" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
      <path d="M240 250 L100 640 H500 L360 250 Z" fill="#FFE9A8" opacity={0.18} />
      {/* quadros */}
      <rect x="470" y="160" width="150" height="110" fill="#F5F1E8" stroke={INK} strokeWidth={7} />
      <path d="M490 250 l40 -50 l30 30 l20 -20 l30 40 z" fill="#3E7D4E" />
      <rect x="650" y="190" width="100" height="130" fill="#F5F1E8" stroke={INK} strokeWidth={7} />
      <circle cx="700" cy="245" r="26" fill="#FF6257" />
      {/* brilho azul da TV fora de quadro */}
      <rect x="0" y="0" width="1600" height="900" fill="#6FA8FF" opacity={0.06} />
      <LightOverlay light={light} id={`hm-${id}`} />
    </svg>
  )
}

export function HomeFront() {
  return (
    <svg className="layer layer--front" viewBox="0 0 1600 900" preserveAspectRatio="none" aria-hidden>
      {/* manta e almofada no colo */}
      <path d="M140 900 C180 790 360 770 560 790 C760 806 900 780 1000 800 L1040 900 Z" fill="#9CC3E6" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
      <path d="M260 830 q120 -30 240 0 M620 840 q100 -26 200 0" stroke="#7FA8CC" strokeWidth={6} fill="none" />
      <rect x="1080" y="760" width="300" height="24" rx="6" fill="#8B5E3C" stroke={INK} strokeWidth={6} />
      <Mug x={1140} y={700} color="#9CE0B5" steam />
      <rect x="1250" y="730" width="70" height="26" rx="8" fill={INK} />
    </svg>
  )
}
