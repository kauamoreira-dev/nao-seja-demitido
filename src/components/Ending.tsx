import { motion, useReducedMotion } from 'motion/react'
import { useEffect, useRef, useState } from 'react'
import { play } from '../audio/sfx'
import { Badge } from '../art/Badge'
import { EndingArt } from '../art/EndingArt'
import { PracticeMark, ProfessionIcon, StatIcon } from '../art/Icons'
import { Portrait } from '../art/Portrait'
import { ENDINGS } from '../content/endings'
import { STAT_LONG } from '../content/labels'
import { getProfession } from '../content/professions'
import { partOf } from '../engine/engine'
import { STAT_KEYS, performance } from '../engine/rules'
import type { CharacterId, EndingId, Expression, GameState, ProfessionPack } from '../engine/types'
import { canvasToBlob, renderCard } from '../share/card'
import { buildShareText, copyText, downloadBlob, gameUrl, isInAppBrowser, shareResult } from '../share/share'
import { Confetti } from './Confetti'

const MOOD: Record<EndingId, 'feliz' | 'neutro' | 'triste' | 'dormindo'> = {
  promovido: 'feliz',
  sobreviveu: 'neutro',
  demitido: 'triste',
  esgotado: 'dormindo',
}

/** Quem dá a notícia em cada final: o chefe, ou o colega quando você se esgota. */
function messenger(pack: ProfessionPack, ending: EndingId): [CharacterId, Expression] {
  if (ending === 'esgotado') return [pack.cast[2], 'preocupado']
  if (ending === 'sobreviveu') return [pack.bossId, 'neutro']
  return [pack.bossId, 'feliz']
}

const LINE: Record<EndingId, string> = {
  promovido: 'Tenho uma notícia pra você.',
  sobreviveu: 'Senta aí. Vamos conversar sobre hoje.',
  demitido: 'Vamos só ter uma conversinha rápida.',
  esgotado: 'Ei… ei! Acorda. Vai pra casa, sério.',
}

export function Ending({
  state,
  onRestart,
  onOtherJob,
  onTitle,
}: {
  state: GameState
  onRestart: () => void
  onOtherJob: () => void
  onTitle: () => void
}) {
  const [revealed, setRevealed] = useState(false)
  return revealed ? (
    <Results state={state} onRestart={onRestart} onOtherJob={onOtherJob} onTitle={onTitle} />
  ) : (
    <Reveal state={state} onDone={() => setRevealed(true)} />
  )
}

function Reveal({ state, onDone }: { state: GameState; onDone: () => void }) {
  const pack = getProfession(state.professionId)
  const ending = ENDINGS[state.ending!]
  const reduced = useReducedMotion()
  const [stamped, setStamped] = useState(Boolean(reduced))
  const headRef = useRef<HTMLHeadingElement>(null)
  const early = state.history.length < pack.scenes.length
  const [speaker, face] = messenger(pack, ending.id)

  useEffect(() => {
    headRef.current?.focus({ preventScroll: true })
    window.scrollTo({ top: 0 })
    const t = setTimeout(
      () => {
        setStamped(true)
        play('stamp')
        setTimeout(() => play(ending.tone === 'derrota' ? 'fired' : 'fanfare'), 250)
      },
      reduced ? 0 : 1500,
    )
    return () => clearTimeout(t)
  }, [ending.tone, reduced])

  return (
    <div className={`reveal reveal--${ending.tone} reveal--${ending.id} ${stamped ? 'is-stamped' : ''}`}>
      {stamped && ending.tone === 'vitoria' && <Confetti />}
      <p className="reveal-when">
        {early ? `${pack.parts[partOf(state.sceneIndex) - 1].name}. O expediente acabou mais cedo.` : `${pack.name}: fim do expediente`}
      </p>
      <div className="reveal-scene">
        <motion.div initial={{ x: -40, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ type: 'spring', stiffness: 140, damping: 16 }}>
          <Portrait who={speaker} expression={face} size={130} />
        </motion.div>
        <motion.p className="reveal-line" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }}>
          “{LINE[ending.id]}”
        </motion.p>
      </div>
      <motion.div
        className="reveal-badge"
        animate={stamped && !reduced && ending.tone === 'derrota' ? { x: [0, -10, 9, -6, 4, 0], rotate: [0, -2, 2, -1, 0] } : {}}
        transition={{ duration: 0.45 }}
      >
        <Badge
          name={state.playerName}
          mood={stamped ? MOOD[ending.id] : 'neutro'}
          width={190}
          company={pack.badgeCompany}
          stampText={stamped ? ending.stamp : undefined}
          stampColor={ending.tone === 'derrota' ? '#FF6257' : '#171717'}
          lanyard={ending.id === 'promovido' ? '#FF6257' : '#FACC15'}
          role={ending.id === 'promovido' ? pack.promotedRole : pack.badgeRole}
        />
      </motion.div>
      <motion.div className="reveal-copy" initial={{ opacity: 0, y: 12 }} animate={stamped ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.3 }}>
        <h1 ref={headRef} tabIndex={-1}>
          {stamped ? ending.title : 'Resultado do expediente'}
        </h1>
        {state.endReason && stamped && <p className="reveal-reason">{state.endReason}</p>}
        {stamped && (
          <button type="button" className="btn btn--primary btn--wide" onClick={onDone}>
            Ver meu resultado
          </button>
        )}
      </motion.div>
    </div>
  )
}

function Results({
  state,
  onRestart,
  onOtherJob,
  onTitle,
}: {
  state: GameState
  onRestart: () => void
  onOtherJob: () => void
  onTitle: () => void
}) {
  const pack = getProfession(state.professionId)
  const ending = ENDINGS[state.ending!]
  const text = pack.endings[ending.id]
  const perf = performance(state.stats)
  const headRef = useRef<HTMLHeadingElement>(null)
  const portraitRef = useRef<HTMLDivElement>(null)
  const blobRef = useRef<Blob | null>(null)
  const [cardUrl, setCardUrl] = useState<string | null>(null)
  const [feedback, setFeedback] = useState('')
  const [manualLink, setManualLink] = useState(false)
  const url = gameUrl()
  const shareText = buildShareText(text.shareLine, perf)
  const [cw, ce] = messenger(pack, ending.id)

  const picks = state.history.map((h) => {
    const scene = pack.scenes.find((s) => s.id === h.sceneId)!
    const choice = scene.choices.find((c) => c.id === h.choiceId)!
    return { scene, choice }
  })
  const good = picks.filter((p) => p.choice.practice === 'boa')
  const overtime = picks.filter((p) => p.choice.overtime).length

  useEffect(() => {
    headRef.current?.focus({ preventScroll: true })
    window.scrollTo({ top: 0 })
  }, [])

  useEffect(() => {
    let alive = true
    let objectUrl: string | null = null
    const svg = portraitRef.current?.querySelector('svg')
    const portraitSvg = svg ? new XMLSerializer().serializeToString(svg) : undefined
    renderCard({
      playerName: state.playerName,
      professionName: pack.name,
      stamp: ending.stamp,
      tone: ending.tone,
      stats: state.stats,
      perf,
      url,
      portraitSvg,
    })
      .then(canvasToBlob)
      .then((b) => {
        if (!alive || !b) return
        blobRef.current = b
        objectUrl = URL.createObjectURL(b)
        setCardUrl(objectUrl)
      })
      .catch(() => setCardUrl(null))
    return () => {
      alive = false
      if (objectUrl) URL.revokeObjectURL(objectUrl)
    }
  }, [ending, pack.name, perf, state.playerName, state.stats, url])

  const fileName = 'nao-seja-demitido-resultado.png'

  const onShare = async () => {
    const file = blobRef.current ? new File([blobRef.current], fileName, { type: 'image/png' }) : null
    const r = await shareResult({ text: shareText, url, file })
    setFeedback(
      {
        'shared-file': 'Card compartilhado!',
        'shared-link': 'Link compartilhado!',
        copied: 'Seu navegador não abre o compartilhamento. Copiamos o texto com o link: é só colar.',
        cancelled: '',
        unsupported: 'Não deu para compartilhar daqui. Copie o link abaixo.',
      }[r],
    )
    if (r === 'unsupported') setManualLink(true)
  }

  const onSave = () => {
    if (!blobRef.current) return
    if (isInAppBrowser()) {
      setFeedback('Neste navegador, pressione e segure a imagem do card para salvá-la.')
      return
    }
    const ok = downloadBlob(blobRef.current, fileName)
    setFeedback(ok ? 'Imagem salva! Confira seus downloads.' : 'Pressione e segure a imagem do card para salvá-la.')
  }

  const onCopy = async () => {
    const ok = await copyText(url)
    setFeedback(ok ? 'Link copiado!' : 'Não foi possível copiar automaticamente. Selecione o link abaixo.')
    if (!ok) setManualLink(true)
  }

  return (
    <div className={`results results--${ending.tone}`}>
      <header className="results-hero">
        <div className="results-art">
          <EndingArt ending={ending.id} bossId={pack.bossId} promotedRole={pack.promotedRole} />
        </div>
        <p className="results-kicker">
          <ProfessionIcon id={pack.id} size={18} /> {pack.name}
        </p>
        <h1 ref={headRef} tabIndex={-1}>
          {ending.title}
        </h1>
        <p className="results-message">{text.message}</p>
        {state.endReason && <p className="results-reason">{state.endReason}</p>}
      </header>

      <div className="results-next">
        <button type="button" className="btn btn--primary" onClick={onOtherJob}>
          Tentar outra profissão
        </button>
        <button type="button" className="btn btn--ghost" onClick={onRestart}>
          Jogar novamente
        </button>
      </div>

      <section className="results-block share" aria-labelledby="compartilhar">
        <h2 id="compartilhar">Mostre seu resultado</h2>
        <div className="card-preview">
          {cardUrl ? (
            <img src={cardUrl} alt={`Card do resultado: ${pack.name}, ${ending.title}, desempenho ${perf} de 100`} width={540} height={675} />
          ) : (
            <p className="card-loading">Preparando o card…</p>
          )}
        </div>
        <div className="share-actions">
          <button type="button" className="btn btn--primary" onClick={onShare}>
            Compartilhar resultado
          </button>
          <button type="button" className="btn btn--ghost" onClick={onSave} disabled={!cardUrl}>
            Salvar imagem
          </button>
          <button type="button" className="btn btn--ghost" onClick={onCopy}>
            Copiar link
          </button>
        </div>
        <p className="share-feedback" role="status" aria-live="polite">
          {feedback}
        </p>
        {manualLink && <input className="manual-link" readOnly value={url} onFocus={(e) => e.currentTarget.select()} aria-label="Link do jogo para copiar" />}
      </section>

      <section className="results-block" aria-labelledby="resumo">
        <h2 id="resumo">Resumo do expediente</h2>
        <div className="score">
          <span className="score-num">{perf}</span>
          <span className="score-label">
            desempenho
            <br />
            de 100
          </span>
        </div>
        <ul className="final-stats">
          {STAT_KEYS.map((k) => (
            <li key={k}>
              <StatIcon stat={k} size={20} level={k === 'energia' ? state.stats[k] : undefined} />
              <span>{STAT_LONG[k]}</span>
              <span className="final-bar" aria-hidden>
                <i style={{ width: `${state.stats[k]}%` }} className={state.stats[k] < 30 ? 'low' : ''} />
              </span>
              <strong>{state.stats[k]}</strong>
            </li>
          ))}
        </ul>
        <dl className="facts">
          <div>
            <dt>Decisões tomadas</dt>
            <dd>
              {picks.length} de {pack.scenes.length}
            </dd>
          </div>
          <div>
            <dt>Boas práticas</dt>
            <dd>{good.length}</dd>
          </div>
          <div>
            <dt>Menor confiança do chefe</dt>
            <dd>{state.lowestChefe}</dd>
          </div>
          <div>
            <dt>Vezes que passou do limite</dt>
            <dd>{overtime}</dd>
          </div>
        </dl>
        <p className="criteria">
          <strong>Como se chega aqui:</strong> {ending.criteria}
        </p>
      </section>

      <section className="results-block" aria-labelledby="analise">
        <h2 id="analise">Suas decisões, uma por uma</h2>
        <p className="legend">
          <span>
            <PracticeMark practice="boa" /> boa prática
          </span>
          <span>
            <PracticeMark practice="atalho" /> atalho
          </span>
          <span>
            <PracticeMark practice="risco" /> arriscado
          </span>
        </p>
        {pack.parts.map((part, idx) => {
          const list = picks.filter((p) => p.scene.part === idx + 1)
          if (!list.length) return null
          return (
            <details key={part.name} className="day-review" open={idx === 0}>
              <summary>
                {part.name} <span>{list.filter((p) => p.choice.practice === 'boa').length} de {list.length} boas práticas</span>
              </summary>
              <ol>
                {list.map(({ scene, choice }) => (
                  <li key={scene.id} className={`review review--${choice.practice}`}>
                    <PracticeMark practice={choice.practice} />
                    <div>
                      <p className="review-title">
                        {scene.id}. {scene.title}
                      </p>
                      <p className="review-choice">Você: “{choice.label}”</p>
                      <p className="review-insight">{choice.insight}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </details>
          )
        })}
      </section>

      <section className="results-block" aria-labelledby="conceitos">
        <h2 id="conceitos">O que esse expediente ensina</h2>
        <p>{pack.lessonIntro}</p>
        <ul className="concepts">
          {picks.map(({ scene, choice }) => (
            <li key={scene.id} className={choice.practice === 'boa' ? 'is-good' : ''}>
              <p className="concept-name">
                <PracticeMark practice={choice.practice} />
                {scene.concept.name}
              </p>
              <p>{scene.concept.explanation}</p>
            </li>
          ))}
        </ul>
      </section>

      <div className="results-end">
        <button type="button" className="btn btn--primary btn--wide" onClick={onOtherJob}>
          Tentar outra profissão
        </button>
        <button type="button" className="btn btn--link" onClick={onTitle}>
          Voltar ao início
        </button>
      </div>

      <div ref={portraitRef} className="offscreen" aria-hidden>
        <Portrait who={cw} expression={ce} size={360} decorative />
      </div>
    </div>
  )
}
