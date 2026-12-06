// Folha de personagens (só desenvolvimento): todas as expressões e poses, para revisão visual.
import '@fontsource-variable/bricolage-grotesque'
import { createRoot } from 'react-dom/client'
import { Portrait } from '../src/art/Portrait'
import type { Expression, Pose } from '../src/engine/types'

const WHO = ['heroi-programador', 'heroi-garcom', 'heroi-caixa', 'roberto', 'marcelo', 'julia', 'lurdes', 'arnaldo', 'tiao', 'wesley', 'neide', 'bia']
const EXP: Expression[] = ['neutro', 'feliz', 'preocupado', 'bravo', 'cansado', 'chocado', 'confiante']
const POSES: Pose[] = ['bracos-cruzados', 'apontando', 'maos-na-cabeca', 'polegar', 'mao-no-queixo', 'acenando', 'celular']
const mode = new URLSearchParams(location.search).get('m') ?? 'exp'

createRoot(document.getElementById('sheet')!).render(
  <table style={{ borderCollapse: 'collapse', fontFamily: 'sans-serif', fontSize: 11 }}>
    <tbody>
      {WHO.map((w) => (
        <tr key={w}>
          <td style={{ padding: 4 }}>{w}</td>
          {(mode === 'exp' ? EXP : POSES).map((x) => (
            <td key={x} style={{ padding: 2, textAlign: 'center' }}>
              <Portrait who={w} expression={mode === 'exp' ? (x as Expression) : 'neutro'} pose={mode === 'exp' ? 'nenhuma' : (x as Pose)} size={96} decorative />
              <div>{x}</div>
            </td>
          ))}
        </tr>
      ))}
    </tbody>
  </table>,
)
