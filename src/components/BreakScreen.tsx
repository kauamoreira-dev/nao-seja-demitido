import { motion } from 'motion/react'
import { useEffect, useRef } from 'react'
import { play } from '../audio/sfx'
import { StatIcon } from '../art/Icons'
import { Portrait } from '../art/Portrait'
import { STAT_LABEL } from '../content/labels'
import { getProfession } from '../content/professions'
import { STAT_KEYS, sumEffects } from '../engine/rules'
import type { GameState } from '../engine/types'
import { DeltaList } from './StatsHud'

/** Intervalo entre os dois turnos: resumo, recuperação de energia e prévia do que vem. */
export function BreakScreen({ state, onNext }: { state: GameState; onNext: () => void }) {
  const pack = getProfession(state.professionId)
  const brk = state.lastBreak
  const part = brk?.part ?? 1
  const headRef = useRef<HTMLHeadingElement>(null)

  useEffect(() => {
    headRef.current?.focus({ preventScroll: true })
    window.scrollTo({ top: 0 })
    play('page')
  }, [])

  const partScenes = pack.scenes.filter((s) => s.part === part)
  const todays = state.history.filter((h) => partScenes.some((s) => s.id === h.sceneId))
  const turnDelta = sumEffects(...todays.map((h) => h.delta))
  const overtime = todays.some((h) => partScenes.find((s) => s.id === h.sceneId)?.choices.find((c) => c.id === h.choiceId)?.overtime)
  const warned = state.flags.includes(`aviso-${part}`)
  const pressure = { ...(brk?.pressure ?? {}) }
  delete pressure.energia
  const next = part === 1 ? pack.parts[1] : undefined

  return (
    <div className="dayend">
      <motion.div className="punchcard" initial={{ y: 40, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ type: 'spring', stiffness: 140, damping: 18 }}>
        <p className="punch-kicker">
          {pack.name} · {pack.parts[part - 1].name}
        </p>
        <h1 ref={headRef} tabIndex={-1}>
          {pack.breakName}
        </h1>
        <p className="punch-theme">Metade do caminho: 5 de 10 decisões.</p>

        <motion.div
          className="punch-hole"
          aria-hidden
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.5, type: 'spring', stiffness: 600, damping: 14 }}
          onAnimationStart={() => play('stamp')}
        >
          PAUSA
        </motion.div>

        <h2>Como foi o turno</h2>
        <DeltaList delta={turnDelta} />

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
            <strong>Na pausa:</strong> você recuperou <strong>+{brk?.recovered ?? 0} de energia</strong>
            {overtime ? ', menos do que o normal, porque o trabalho invadiu o seu descanso.' : '.'}
          </p>
          <p>
            <strong>Enquanto isso:</strong> as expectativas subiram e pequenos problemas se acumularam.
          </p>
          <DeltaList delta={pressure} />
        </div>

        {warned && (
          <div className="warning" role="alert">
            <Portrait who={pack.bossId} expression="bravo" size={56} decorative />
            <p>
              <strong>Atenção:</strong> {pack.bossWarning}
            </p>
          </div>
        )}

        {next && (
          <p className="teaser">
            <strong>A seguir, {next.name.toLowerCase()}:</strong> {next.teaser}
          </p>
        )}

        <button type="button" className="btn btn--primary btn--wide" onClick={onNext}>
          Voltar ao trabalho
        </button>
      </motion.div>
    </div>
  )
}
