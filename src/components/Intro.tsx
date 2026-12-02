import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useRef, useState } from 'react'
import { play } from '../audio/sfx'
import { Badge } from '../art/Badge'
import { StatIcon } from '../art/Icons'
import { Portrait } from '../art/Portrait'
import { CHARACTERS, COMPANY } from '../content/characters'
import type { CharacterId } from '../engine/types'
import { STAT_LONG } from '../content/labels'

const CAST: CharacterId[] = ['roberto', 'marcelo', 'julia', 'patricia']
const STEPS = ['Contratação', 'Crachá', 'Equipe', 'Regras'] as const

export function Intro({
  playerName,
  onName,
  onBegin,
  onBack,
}: {
  playerName: string
  onName: (n: string) => void
  onBegin: () => void
  onBack: () => void
}) {
  const [step, setStep] = useState(0)
  const headRef = useRef<HTMLHeadingElement>(null)

  useEffect(() => {
    headRef.current?.focus({ preventScroll: true })
    window.scrollTo({ top: 0 })
  }, [step])

  const next = () => {
    play('page')
    setStep((s) => Math.min(STEPS.length - 1, s + 1))
  }

  return (
    <div className="intro">
      <div className="intro-progress" aria-label={`Etapa ${step + 1} de ${STEPS.length}: ${STEPS[step]}`}>
        {STEPS.map((s, i) => (
          <span key={s} className={i <= step ? 'is-on' : ''} aria-hidden />
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.section
          key={step}
          className={`intro-step intro-step--${step}`}
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -40 }}
          transition={{ duration: 0.28 }}
        >
          {step === 0 && (
            <article className="memo memo--intro">
              <header>
                <span className="memo-org">{COMPANY.name} · Recursos Humanos</span>
                <span className="memo-subject">Bem-vindo(a) à equipe!</span>
              </header>
              <div className="memo-portrait">
                <Portrait who="patricia" expression="feliz" size={100} />
              </div>
              <div className="memo-body">
                <h1 ref={headRef} tabIndex={-1}>
                  Parabéns, você foi contratado(a)!
                </h1>
                <p>A partir de segunda-feira você faz parte da {COMPANY.name}. Nosso lema: “{COMPANY.motto}”</p>
                <p>
                  Seu período de experiência dura <strong>uma semana</strong>. Na sexta, a gente bate um papo sobre como foi. É só uma
                  conversinha rápida!
                </p>
              </div>
              <p className="memo-sign">Patrícia — RH</p>
            </article>
          )}

          {step === 1 && (
            <div className="badge-step">
              <h1 ref={headRef} tabIndex={-1}>
                Seu crachá
              </h1>
              <Badge name={playerName} width={170} className="badge-preview" />
              <label className="field">
                <span>Como quer aparecer no crachá? (opcional)</span>
                <input
                  type="text"
                  value={playerName}
                  maxLength={24}
                  autoComplete="off"
                  placeholder="Novato(a)"
                  onChange={(e) => onName(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && next()}
                />
              </label>
              <p className="fine">Fica só neste aparelho. Pode ser um apelido.</p>
            </div>
          )}

          {step === 2 && (
            <div className="cast-step">
              <h1 ref={headRef} tabIndex={-1}>
                Quem você vai conhecer
              </h1>
              <ul className="cast-list">
                {CAST.map((id, i) => {
                  const c = CHARACTERS[id]
                  return (
                    <motion.li
                      key={id}
                      className={`cast-card cast-card--${id}`}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.1 + i * 0.12 }}
                    >
                      <Portrait who={id} expression={id === 'roberto' ? 'bravo' : 'feliz'} size={96} />
                      <div>
                        <p className="cast-name">
                          {c.name} <span>{c.role}</span>
                        </p>
                        <p className="cast-quote">“{c.catchphrase}”</p>
                        <p className="cast-bio">{c.bio}</p>
                      </div>
                    </motion.li>
                  )
                })}
              </ul>
            </div>
          )}

          {step === 3 && (
            <div className="rules-step">
              <h1 ref={headRef} tabIndex={-1}>
                Como sobreviver
              </h1>
              <p>
                Seu projeto: o <strong>{COMPANY.project}</strong>, {COMPANY.projectPitch}. Cada decisão mexe em quatro indicadores:
              </p>
              <ul className="rules-stats">
                {(['chefe', 'cliente', 'qualidade', 'energia'] as const).map((k) => (
                  <li key={k}>
                    <StatIcon stat={k} size={24} />
                    <span>
                      <strong>{STAT_LONG[k]}</strong>
                      {k === 'energia' ? ' começa em 100. Se zerar, você se esgota.' : ' começa em 70. Se despencar, você está fora.'}
                    </span>
                  </li>
                ))}
              </ul>
              <p>Não existe resposta mágica. Agradar alguém hoje pode custar caro na quinta-feira.</p>
            </div>
          )}
        </motion.section>
      </AnimatePresence>

      <div className="intro-actions">
        <button type="button" className="btn btn--ghost" onClick={() => (step === 0 ? onBack() : setStep(step - 1))}>
          Voltar
        </button>
        {step < STEPS.length - 1 ? (
          <button type="button" className="btn btn--primary" onClick={next}>
            {step === 1 ? 'Pendurar o crachá' : 'Continuar'}
          </button>
        ) : (
          <button
            type="button"
            className="btn btn--primary"
            onClick={() => {
              play('stamp')
              onBegin()
            }}
          >
            Bater o ponto
          </button>
        )}
      </div>
    </div>
  )
}
