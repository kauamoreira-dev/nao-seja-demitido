import { motion } from 'motion/react'
import { useEffect, useRef } from 'react'
import { play } from '../audio/sfx'
import { StatIcon } from '../art/Icons'
import { Portrait } from '../art/Portrait'
import { DAY_NAMES, DAY_THEMES, SCENES } from '../content/scenes'
import { STAT_KEYS, sumEffects } from '../engine/rules'
import type { GameState } from '../engine/types'
import { STAT_LABEL } from '../content/labels'
import { DeltaList } from './StatsHud'

export function DayEnd({ state, onNext }: { state: GameState; onNext: () => void }) {
  const night = state.lastNight
  const names: readonly string[] = DAY_NAMES
  const day = night?.day ?? 1
  const btnRef = useRef<HTMLButtonElement>(null)
  const headRef = useRef<HTMLHeadingElement>(null)

  useEffect(() => {
    headRef.current?.focus({ preventScroll: true })
    window.scrollTo({ top: 0 })
    play('page')
  }, [])

  const todays = state.history.filter((h) => SCENES.find((s) => s.id === h.sceneId)?.day === day)
  const dayDelta = sumEffects(...todays.map((h) => h.delta))
  const warned = state.flags.includes(`aviso-rh-${day}`)
  const pressure = { ...(night?.pressure ?? {}) }
  delete pressure.energia

  return (
    <div className="dayend">
      <motion.div className="punchcard" initial={{ y: 40, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ type: 'spring', stiffness: 140, damping: 18 }}>
        <p className="punch-kicker">Cartão de ponto · {DAY_NAMES[day - 1]}</p>
        <h1 ref={headRef} tabIndex={-1}>
          Fim do expediente
        </h1>
        <p className="punch-theme">“{DAY_THEMES[day - 1].title}” — dia {day} de 5 concluído.</p>

        <motion.div
          className="punch-hole"
          aria-hidden
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.5, type: 'spring', stiffness: 600, damping: 14 }}
          onAnimationStart={() => play('stamp')}
        >
          18:00
        </motion.div>

        <h2>Como foi o dia</h2>
        <DeltaList delta={dayDelta} />

        <h2>Seus indicadores agora</h2>
        <ul className="punch-stats">
          {STAT_KEYS.map((k) => (
            <li key={k}>
              <StatIcon stat={k} size={18} level={k === 'energia' ? state.stats.energia : undefined} />
              <span>{STAT_LABEL[k]}</span>
              <strong>{state.stats[k]}</strong>
            </li>
          ))}
        </ul>

        <div className="night">
          <p>
            <strong>À noite:</strong> você recuperou <strong>+{night?.recovered ?? 0} de energia</strong>
            {state.history.some((h) => SCENES.find((s) => s.id === h.sceneId)?.day === day && SCENES.find((s) => s.id === h.sceneId)?.choices.find((c) => c.id === h.choiceId)?.overtime)
              ? ' — menos do que o normal, porque o trabalho invadiu o seu descanso.'
              : '.'}
          </p>
          <p>
            <strong>Enquanto isso:</strong> as expectativas subiram e pequenos problemas se acumularam.
          </p>
          <DeltaList delta={pressure} />
        </div>

        {warned && (
          <div className="warning" role="alert">
            <Portrait who="patricia" expression="preocupado" size={56} decorative />
            <p>
              <strong>Comunicado do RH:</strong> “Oi! O Roberto comentou que a confiança dele em você está baixa. Nada demais. Só… fica de olho, tá?”
            </p>
          </div>
        )}

        {day < 5 && (
          <p className="teaser">
            <strong>Amanhã, {names[day]?.toLowerCase()}:</strong> {(DAY_THEMES as readonly { teaser: string }[])[day]?.teaser}
          </p>
        )}

        <button ref={btnRef} type="button" className="btn btn--primary btn--wide" onClick={onNext}>
          Começar {names[day]?.toLowerCase() ?? 'o próximo dia'}
        </button>
      </motion.div>
    </div>
  )
}
