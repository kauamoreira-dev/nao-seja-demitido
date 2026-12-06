import { motion } from 'motion/react'
import { Backdrop, Foreground } from '../art/scenery'
import { lightOf } from '../art/scenery/light'
import { placeOf } from '../art/scenery/place'
import { Portrait } from '../art/Portrait'
import { POSE_FOR } from '../art/poses'
import { CHARACTERS } from '../content/characters'
import { isRemote } from '../engine/engine'
import type { Expression, Place, Pose, ProfessionPack, Scene } from '../engine/types'

interface Props {
  pack: ProfessionPack
  scene: Scene
  lines: string[]
  /** Expressão de quem fala. */
  expression: Expression
  /** Expressão do protagonista (reage à fala e ao resultado). */
  heroExpression: Expression
  /** Durante a escolha, nas cenas remotas, o protagonista está lendo o celular. */
  reading: boolean
}

const EXPRESSION_WORD: Record<Expression, string> = {
  neutro: 'tranquilo',
  feliz: 'feliz',
  bravo: 'bravo',
  preocupado: 'preocupado',
  chocado: 'assustado',
  cansado: 'cansado',
  confiante: 'confiante',
}

const line = (i: number) => ({
  initial: { opacity: 0, y: 8 },
  animate: { opacity: 1, y: 0 },
  transition: { delay: 0.1 + i * 0.16, duration: 0.25 },
})

const poseOf = (expression: Expression, override?: Pose): Pose => override ?? POSE_FOR[expression]

/** Personagem que "pula" de leve quando muda de expressão: a reação fica visível. */
function Figure({ who, expression, pose, className }: { who: string; expression: Expression; pose: Pose; className: string }) {
  return (
    <div className={`fig ${className}`}>
      <motion.div
        key={`${who}-${expression}-${pose}`}
        className="fig-body"
        initial={{ scale: 0.94, y: 6 }}
        animate={{ scale: 1, y: 0 }}
        transition={{ type: 'spring', stiffness: 420, damping: 14 }}
      >
        <Portrait who={who} expression={expression} pose={pose} size={200} decorative />
      </motion.div>
    </div>
  )
}

const PLACE_WORD: Record<Place, string> = {
  escritorio: 'No escritório',
  reuniao: 'Na sala de reunião',
  casa: 'Em casa, à noite',
  salao: 'No salão da cantina',
  mesa: 'Na mesa do cliente',
  cozinha: 'Na cozinha',
  caixa: 'No caixa do mercado',
  onibus: 'No ônibus',
}

/**
 * Cena em camadas, num "mundo" de 1600×900: fundo (cenário e plano médio), personagens e
 * primeiro plano (móveis e objetos). O mundo é recortado pelo centro, então tudo fica
 * alinhado em qualquer tela; só muda quanto do cenário aparece.
 */
function SceneIllustration({ pack, scene, expression, heroExpression, reading }: Omit<Props, 'lines'>) {
  const remote = isRemote(scene)
  const place = placeOf(pack, scene)
  const light = lightOf(scene.time)
  const tense = expression === 'bravo' || expression === 'chocado'
  const speaker = CHARACTERS[scene.speaker]
  // Em pose de repouso, cada protagonista faz o gesto da profissão (o garçom segura a bandeja).
  const idle: Pose = pack.id === 'garcom' && !remote ? 'bandeja' : 'nenhuma'
  const heroPose: Pose = remote && reading ? 'celular' : heroExpression === 'neutro' ? idle : POSE_FOR[heroExpression]
  const description =
    `${PLACE_WORD[place]}. ` +
    (remote
      ? `Você, ${EXPRESSION_WORD[heroExpression]}, recebe uma mensagem de ${speaker.name}.`
      : `${speaker.name}, ${EXPRESSION_WORD[expression]}, fala com você, que está ${EXPRESSION_WORD[heroExpression]}.`) +
    (scene.cameo ? ` Ao fundo, ${CHARACTERS[scene.cameo.who].name}.` : '')

  return (
    <figure
      className={`scene-art place--${place} light--${light} ${tense ? 'is-tense' : ''} ${remote ? 'is-remote' : 'is-live'}`}
      role="img"
      aria-label={description}
    >
      <div className="world">
        <Backdrop place={place} scene={scene} light={light} />

        {scene.cameo && (
          <Figure
            who={scene.cameo.who}
            expression={scene.cameo.expression ?? 'neutro'}
            pose={poseOf(scene.cameo.expression ?? 'neutro', scene.cameo.pose)}
            className="fig--cameo"
          />
        )}

        <motion.div
          className="fig-enter fig-enter--hero"
          initial={{ x: -30, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 160, damping: 18 }}
        >
          <Figure who={pack.heroId} expression={heroExpression} pose={heroPose} className="fig--hero" />
        </motion.div>

        {remote ? (
          <motion.div
            key={scene.id}
            className="ping"
            initial={{ scale: 0, rotate: -12 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ delay: 0.25, type: 'spring', stiffness: 420, damping: 13 }}
          >
            <Portrait who={scene.speaker} expression={expression} size={64} decorative />
            <span className="ping-dot" />
          </motion.div>
        ) : (
          <motion.div
            key={scene.id}
            className="fig-enter fig-enter--speaker"
            initial={{ x: 40, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ type: 'spring', stiffness: 150, damping: 17 }}
          >
            <Figure who={scene.speaker} expression={expression} pose={poseOf(expression, scene.pose)} className="fig--speaker" />
          </motion.div>
        )}

        <Foreground place={place} scene={scene} light={light} />
      </div>
      {place !== 'escritorio' && <time className="stage-time">{scene.time}</time>}
      <span className="scene-vignette" aria-hidden />
    </figure>
  )
}

function SpeechBubble({ scene, lines }: { scene: Scene; lines: string[] }) {
  const c = CHARACTERS[scene.speaker]
  return (
    <div className="bubble" aria-live="polite">
      <p className="speaker">
        <strong>{c.name}</strong> <span>{c.role}</span>
        {scene.format === 'reuniao' && scene.subject && <span className="bubble-where"> · {scene.subject}</span>}
      </p>
      {lines.map((l, i) => (
        <motion.p key={`${scene.id}-${i}`} {...line(i)}>
          {l}
        </motion.p>
      ))}
    </div>
  )
}

function Chat({ pack, scene, lines, expression }: { pack: ProfessionPack; scene: Scene; lines: string[]; expression: Expression }) {
  const c = CHARACTERS[scene.speaker]
  return (
    <div className="chat-window">
      <div className="chat-head">
        <span className="chat-avatar">
          <Portrait who={scene.speaker} expression={expression} size={44} decorative />
        </span>
        <span>
          <strong>{c.name}</strong>
          <small>
            {pack.chatName} · {scene.time}
          </small>
        </span>
      </div>
      <div className="chat-body" aria-live="polite">
        {lines.map((l, i) => (
          <motion.p
            key={`${scene.id}-${i}`}
            className="chat-msg"
            initial={{ opacity: 0, scale: 0.85, x: -10 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ delay: 0.15 + i * 0.22, type: 'spring', stiffness: 260, damping: 20 }}
          >
            {l}
          </motion.p>
        ))}
      </div>
    </div>
  )
}

function Email({ scene, lines, expression }: { scene: Scene; lines: string[]; expression: Expression }) {
  const c = CHARACTERS[scene.speaker]
  return (
    <article className="email-window">
      <header className="email-head">
        <span className="email-avatar">
          <Portrait who={scene.speaker} expression={expression} size={40} decorative />
        </span>
        <dl>
          <dt>De</dt>
          <dd>{c.name} · Padaria Estrela</dd>
          <dt>Assunto</dt>
          <dd className="email-subject">{scene.subject}</dd>
        </dl>
        <time>{scene.time}</time>
      </header>
      <div className="email-body" aria-live="polite">
        {lines.map((l, i) => (
          <p key={`${scene.id}-${i}`}>{l}</p>
        ))}
      </div>
    </article>
  )
}

function Notificacao({ scene, lines, expression }: { scene: Scene; lines: string[]; expression: Expression }) {
  return (
    <div className="lockscreen" aria-live="polite">
      {lines.map((l, i) => (
        <motion.div
          key={`${scene.id}-${i}`}
          className="notif"
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.1 + i * 0.22, type: 'spring', stiffness: 220, damping: 18 }}
        >
          <span className="notif-avatar">
            <Portrait who={scene.speaker} expression={expression} size={36} decorative />
          </span>
          <span>
            <strong>
              {scene.subject} · {scene.time}
            </strong>
            <span>{l}</span>
          </span>
        </motion.div>
      ))}
    </div>
  )
}

function Memo({ pack, scene, lines }: { pack: ProfessionPack; scene: Scene; lines: string[] }) {
  return (
    <article className="memo">
      <header>
        <span className="memo-org">{pack.company}</span>
        <span className="memo-subject">{scene.subject}</span>
      </header>
      <div className="memo-body" aria-live="polite">
        {lines.map((l, i) => (
          <p key={`${scene.id}-${i}`}>{l}</p>
        ))}
      </div>
      <p className="memo-sign">
        {CHARACTERS[scene.speaker].name} · {scene.time}
      </p>
    </article>
  )
}

export function SceneStage(props: Props) {
  const { pack, scene, lines, expression } = props
  let message: React.ReactNode
  switch (scene.format) {
    case 'chat':
      message = <Chat pack={pack} scene={scene} lines={lines} expression={expression} />
      break
    case 'email':
      message = <Email scene={scene} lines={lines} expression={expression} />
      break
    case 'notificacao':
      message = <Notificacao scene={scene} lines={lines} expression={expression} />
      break
    case 'rh':
      message = <Memo pack={pack} scene={scene} lines={lines} />
      break
    default:
      message = <SpeechBubble scene={scene} lines={lines} />
  }
  return (
    <div className={`stage stage--${scene.format} stage--${pack.setting} ${isRemote(scene) ? 'is-remote' : 'is-live'}`}>
      <SceneIllustration {...props} />
      <div className="stage-message">{message}</div>
    </div>
  )
}
