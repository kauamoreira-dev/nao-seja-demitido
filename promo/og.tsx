// Página auxiliar (só em desenvolvimento) para gerar a imagem Open Graph e os ícones.
import '@fontsource-variable/bricolage-grotesque'
import '@fontsource/atkinson-hyperlegible/700.css'
import { createRoot } from 'react-dom/client'
import { Badge } from '../src/art/Badge'
import { Portrait } from '../src/art/Portrait'
import { Logo } from '../src/components/TitleScreen'
import '../src/styles/app.css'

const mode = new URLSearchParams(location.search).get('m') ?? 'og'

function Og() {
  return (
    <div style={{ width: 1200, height: 630, background: '#F5F1E8', display: 'grid', gridTemplateColumns: '640px 1fr', overflow: 'hidden', position: 'relative' }}>
      <div style={{ padding: '70px 0 0 64px' }}>
        <div style={{ transform: 'scale(1.25)', transformOrigin: '0 0' }}>
          <Logo />
        </div>
        <p style={{ fontFamily: 'var(--display)', fontWeight: 800, fontSize: 36, marginTop: 130, maxWidth: 540, lineHeight: 1.1 }}>3 profissões. 10 decisões. 1 emprego.</p>
        <p style={{ fontSize: 26, marginTop: 14, maxWidth: 520, color: '#57524b', fontWeight: 700 }}>Programador, garçom ou operador de caixa: qual emprego você aguenta? Grátis, no celular.</p>
      </div>
      <div style={{ background: '#FACC15', borderLeft: '6px solid #171717', position: 'relative', backgroundImage: 'repeating-linear-gradient(-45deg, transparent 0 22px, rgba(23,23,23,.07) 22px 25px)' }}>
        <div style={{ position: 'absolute', left: 150, top: 10 }}>
          <Badge name="Você?" width={250} lanyard="#FF6257" company="PRIMEIRO DIA" />
        </div>
        <div style={{ position: 'absolute', left: -30, bottom: -10 }}><Portrait who="roberto" expression="bravo" size={230} decorative /></div>
        <div style={{ position: 'absolute', right: -24, bottom: -10 }}><Portrait who="wesley" expression="preocupado" size={200} decorative /></div>
        <div style={{ position: 'absolute', left: 150, bottom: -14 }}><Portrait who="lurdes" expression="bravo" size={170} decorative /></div>
      </div>
    </div>
  )
}

function Icon({ size }: { size: number }) {
  return (
    <div style={{ width: size, height: size, background: '#FACC15', display: 'grid', placeItems: 'center', overflow: 'hidden' }}>
      <img src="/favicon.svg" width={size * 0.92} height={size * 0.92} alt="" />
    </div>
  )
}

const size = Number(new URLSearchParams(location.search).get('s') ?? 512)
createRoot(document.getElementById('og')!).render(mode === 'og' ? <Og /> : <Icon size={size} />)
