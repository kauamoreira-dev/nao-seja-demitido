import { ProfessionIcon, SoundIcon } from '../art/Icons'
import { RULES } from '../engine/rules'
import type { ProfessionId } from '../engine/types'

export function TopBar({
  professionId,
  professionName,
  sceneIndex,
  answered,
  total,
  sound,
  onToggleSound,
  onExit,
}: {
  professionId: ProfessionId
  professionName: string
  sceneIndex: number
  answered: number
  total: number
  sound: boolean
  onToggleSound: () => void
  onExit: () => void
}) {
  return (
    <header className="topbar">
      <div className="topbar-job">
        <span className="job-chip" title={professionName}>
          <ProfessionIcon id={professionId} size={18} />
          <span className="job-chip-name">{professionName}</span>
        </span>
        <ol className="progress-dots" aria-label={`Decisão ${sceneIndex + 1} de ${total}`}>
          {Array.from({ length: total }, (_, i) => {
            const state = i < answered ? 'done' : i === sceneIndex ? 'now' : ''
            return <li key={i} className={`${state} ${i === RULES.scenesPerPart ? 'gap' : ''}`} aria-hidden />
          })}
        </ol>
      </div>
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
