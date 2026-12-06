import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { useEffect, useRef, useState } from 'react'
import { play } from '../audio/sfx'
import { Portrait } from '../art/Portrait'
import { CHARACTERS } from '../content/characters'
import { getProfession } from '../content/professions'
import type { Action } from '../engine/engine'
import { currentScene, isRemote, resolveScene } from '../engine/engine'
import { RULES } from '../engine/rules'
import type { Effects, Expression, GameState } from '../engine/types'
import { SceneStage } from './SceneStage'
import { DeltaList, StatsHud } from './StatsHud'
import { TopBar } from './TopBar'

const total = (d: Effects) => Object.entries(d).reduce((a, [k, v]) => a + (k === 'energia' ? (v ?? 0) * 0.5 : (v ?? 0)), 0)

/** Como o protagonista reage: à fala (antes de decidir) e ao resultado (depois). */
function heroReaction(speaker: Expression, delta: Effects | null, energia: number): Expression {
  const tired = energia < RULES.fatigueBelow
  if (delta) {
    const t = total(delta)
    if (tired && t <= 0) return 'cansado'
    if (t >= 8) return 'confiante'
    if (t > 0) return 'feliz'
    if (t <= -10) return 'chocado'
    if (t < 0) return 'preocupado'
    return 'neutro'
  }
  if (tired) return 'cansado'
  const toSpeaker: Record<Expression, Expression> = {
    bravo: 'preocupado',
    chocado: 'chocado',
    preocupado: 'preocupado',
    feliz: 'feliz',
    neutro: 'neutro',
    cansado: 'preocupado',
    confiante: 'neutro',
  }
  return toSpeaker[speaker]
}

export function Game({
  state,
  dispatch,
  sound,
  onToggleSound,
  onExit,
}: {
  state: GameState
  dispatch: (a: Action) => void
  sound: boolean
  onToggleSound: () => void
  onExit: () => void
}) {
  const pack = getProfession(state.professionId)
  const scenes = pack.scenes
  const scene = currentScene(state)
  const view = resolveScene(scene, state)
  const reduced = useReducedMotion()
  // Seleção guardada junto com a situação: ao mudar de situação ela se desfaz sozinha.
  const [selection, setSelection] = useState<{ sceneId: number; choiceId: string } | null>(null)
  const picked = selection?.sceneId === scene.id ? selection.choiceId : null
  // Trava síncrona: cliques repetidos no mesmo quadro não chegam a disparar duas decisões.
  const lockRef = useRef<number | null>(null)
  const titleRef = useRef<HTMLHeadingElement>(null)
  const continueRef = useRef<HTMLButtonElement>(null)
  const choosing = state.phase === 'choosing'
  const outcome = state.outcome?.sceneId === scene.id ? state.outcome : null

  // Nova situação: limpa seleção, foca o título e toca o alerta de consequência, se houver.
  useEffect(() => {
    titleRef.current?.focus({ preventScroll: true })
    window.scrollTo({ top: 0 })
    if (state.arrivals.length) play('notify')
    else play('page')
  }, [scene.id, state.arrivals.length])

  useEffect(() => {
    if (!outcome) return
    play(total(outcome.delta) >= 0 ? 'gain' : 'loss')
    const t = setTimeout(() => continueRef.current?.focus({ preventScroll: false }), 60)
    return () => clearTimeout(t)
  }, [outcome])

  const pick = (choiceId: string) => {
    if (!choosing || picked || lockRef.current === scene.id) return
    lockRef.current = scene.id
    setSelection({ sceneId: scene.id, choiceId })
    play('stamp')
    const go = () => dispatch({ type: 'choose', sceneId: scene.id, choiceId })
    if (reduced) go()
    else setTimeout(go, 520)
  }

  useEffect(() => {
    if (!choosing) return
    const onKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement) return
      const idx = ['1', '2', '3'].indexOf(e.key)
      if (idx >= 0) pick(scene.choices[idx].id)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  })

  const expression = outcome?.reaction ?? view.expression
  const heroExpression = heroReaction(view.expression, outcome?.delta ?? null, state.stats.energia)
  const delta = outcome?.delta ?? (state.arrivals.length ? state.arrivals.reduce<Effects>((acc, a) => ({ ...acc, ...a.delta }), {}) : null)
  const endsPart = (state.sceneIndex + 1) % RULES.scenesPerPart === 0
  const isLast = state.sceneIndex === scenes.length - 1
  const chosen = outcome ? scene.choices.find((c) => c.id === outcome.choiceId) : null

  let continueLabel = 'Próxima situação'
  if (state.ending) continueLabel = 'Ver o que aconteceu'
  else if (isLast) continueLabel = 'Ir para o resultado'
  else if (endsPart) continueLabel = `Ir para o ${pack.breakName.toLowerCase()}`

  return (
    <div className={`game ${outcome && state.ending ? 'is-doomed' : ''}`}>
      <TopBar
        professionId={pack.id}
        professionName={pack.name}
        sceneIndex={state.sceneIndex}
        answered={state.history.length}
        total={scenes.length}
        sound={sound}
        onToggleSound={onToggleSound}
        onExit={onExit}
      />
      <StatsHud stats={state.stats} delta={delta} pulseKey={`${scene.id}-${state.phase}`} />

      <main className="game-main" id="conteudo">
        <SceneStage
          pack={pack}
          scene={scene}
          lines={view.lines}
          expression={expression}
          heroExpression={heroExpression}
          reading={choosing && isRemote(scene)}
        />

        {/* No celular os itens do painel se intercalam com a cena; no desktop viram um painel sobre o cenário. */}
        <div className="side">
        <div className="scene-head">
          <p className="scene-count">
            <span className="scene-job">{pack.name} · </span>
            {pack.parts[scene.part - 1].name} · decisão {state.sceneIndex + 1} de {scenes.length}
          </p>
          <h1 ref={titleRef} tabIndex={-1} className="scene-title">
            {scene.title}
          </h1>
          <p className="scene-context">{view.context}</p>
        </div>

        <div className="arrivals">
        <AnimatePresence>
          {state.arrivals.map((a, i) => (
            <motion.aside
              key={`${scene.id}-${i}`}
              className={`arrival ${total(a.delta) >= 0 ? 'is-good' : ''}`}
              role="status"
              initial={{ opacity: 0, y: -16, rotate: -1.5 }}
              animate={{ opacity: 1, y: 0, rotate: -0.6 }}
              transition={{ delay: 0.1 + i * 0.2, type: 'spring', stiffness: 200, damping: 16 }}
            >
              <span className="arrival-portrait">
                <Portrait who={a.speaker} expression={total(a.delta) >= 0 ? 'feliz' : 'preocupado'} size={52} decorative />
              </span>
              <div>
                <p className="arrival-kicker">Consequência da decisão {a.fromSceneId}</p>
                <p className="arrival-text">{a.text}</p>
                <DeltaList delta={a.delta} />
              </div>
            </motion.aside>
          ))}
        </AnimatePresence>
        </div>

        <section className="decision" aria-label="Sua decisão">
          {choosing ? (
            <>
              <h2 className="decision-title">O que você faz?</h2>
              <ol className="choices">
                {scene.choices.map((c, i) => (
                  <li key={c.id}>
                    <button
                      type="button"
                      className={`choice ${picked === c.id ? 'is-picked' : ''} ${picked && picked !== c.id ? 'is-dimmed' : ''}`}
                      onClick={() => pick(c.id)}
                      disabled={Boolean(picked)}
                      aria-keyshortcuts={String(i + 1)}
                      data-choice={c.id}
                    >
                      <span className="choice-key" aria-hidden>
                        {i + 1}
                      </span>
                      <span className="choice-label">{c.label}</span>
                      {picked === c.id && (
                        <motion.span
                          className="choice-stamp"
                          aria-hidden
                          initial={{ scale: 2.4, opacity: 0, rotate: -24 }}
                          animate={{ scale: 1, opacity: 1, rotate: -12 }}
                          transition={{ type: 'spring', stiffness: 500, damping: 22 }}
                        >
                          Decidido
                        </motion.span>
                      )}
                    </button>
                  </li>
                ))}
              </ol>
            </>
          ) : (
            outcome &&
            chosen && (
              <motion.div
                className="outcome"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ type: 'spring', stiffness: 180, damping: 20 }}
              >
                <p className="outcome-choice">
                  <span className="outcome-stamp" aria-hidden>
                    Decidido
                  </span>
                  <span className="sr-only">Você escolheu: </span>
                  {chosen.label}
                </p>
                <p className="outcome-text" role="status">
                  {outcome.text}
                </p>
                <DeltaList delta={outcome.delta} />
                {outcome.notes.map((n) => (
                  <p key={n} className="outcome-note">
                    {n}
                  </p>
                ))}
                <aside className="postit" aria-label={`Dica sobre ${scene.concept.name}`}>
                  <p className="postit-head">Fica a dica</p>
                  <p>{chosen.insight}</p>
                  <p className="postit-concept">{scene.concept.name}</p>
                </aside>
                <button ref={continueRef} type="button" className="btn btn--primary btn--wide" onClick={() => dispatch({ type: 'continue' })}>
                  {continueLabel}
                </button>
              </motion.div>
            )
          )}
        </section>
        </div>
      </main>
      <p className="sr-only" aria-live="polite">
        {CHARACTERS[scene.speaker].name} — {scene.title}
      </p>
    </div>
  )
}
