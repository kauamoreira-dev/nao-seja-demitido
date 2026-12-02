import { SoundIcon } from '../art/Icons'
import { RULES } from '../engine/rules'

const SHORT = ['Seg', 'Ter', 'Qua', 'Qui', 'Sex']

export function TopBar({
  day,
  dayName,
  sceneIndex,
  answered,
  sound,
  onToggleSound,
  onExit,
}: {
  day: number
  dayName: string
  sceneIndex: number
  answered: number
  sound: boolean
  onToggleSound: () => void
  onExit: () => void
}) {
  const inDay = sceneIndex % RULES.scenesPerDay
  return (
    <header className="topbar">
      <nav className="week" aria-label={`${dayName}, situação ${inDay + 1} de ${RULES.scenesPerDay} do dia`}>
        <ol>
          {SHORT.map((d, i) => (
            <li key={d} className={i + 1 === day ? 'is-today' : i + 1 < day ? 'is-past' : ''} aria-current={i + 1 === day ? 'step' : undefined}>
              <span>{d}</span>
              {i + 1 === day && (
                <span className="week-dots" aria-hidden>
                  {Array.from({ length: RULES.scenesPerDay }, (_, j) => (
                    <i key={j} className={j < inDay || (j === inDay && answered > sceneIndex) ? 'done' : j === inDay ? 'now' : ''} />
                  ))}
                </span>
              )}
            </li>
          ))}
        </ol>
      </nav>
      <div className="topbar-actions">
        <button type="button" className="icon-btn" onClick={onToggleSound} aria-pressed={sound} aria-label={sound ? 'Desligar sons' : 'Ligar sons'}>
          <SoundIcon on={sound} />
        </button>
        <button type="button" className="icon-btn icon-btn--text" onClick={onExit}>
          Pausar
        </button>
      </div>
    </header>
  )
}
