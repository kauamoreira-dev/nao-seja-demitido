import { motion } from 'motion/react'
import { CheckoutEdge, DeskEdge, MarketWall, MeetingWall, OfficeWall, RestaurantWall, WallClock } from '../art/Office'
import { Portrait } from '../art/Portrait'
import { CHARACTERS } from '../content/characters'
import type { Expression, ProfessionPack, Scene } from '../engine/types'

interface Props {
  pack: ProfessionPack
  scene: Scene
  context: string
  lines: string[]
  expression: Expression
}

const line = (i: number) => ({
  initial: { opacity: 0, y: 8 },
  animate: { opacity: 1, y: 0 },
  transition: { delay: 0.25 + i * 0.32, duration: 0.3 },
})

function Speaker({ scene }: { scene: Scene }) {
  const c = CHARACTERS[scene.speaker]
  return (
    <p className="speaker">
      <strong>{c.name}</strong> <span>{c.role}</span>
    </p>
  )
}

function Presencial({ pack, scene, lines, expression }: Props) {
  const Wall = { escritorio: OfficeWall, restaurante: RestaurantWall, mercado: MarketWall }[pack.setting]
  const Edge = pack.setting === 'mercado' ? CheckoutEdge : DeskEdge
  return (
    <div className={`stage stage--presencial stage--${pack.setting}`}>
      <div className="stage-room">
        <Wall />
        {pack.setting === 'escritorio' ? (
          <div className="stage-clock">
            <WallClock time={scene.time} size={52} />
          </div>
        ) : (
          <time className="stage-time">{scene.time}</time>
        )}
        <motion.div
          key={scene.id}
          className="stage-portrait"
          initial={{ y: 40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 160, damping: 18 }}
        >
          <ReactivePortrait scene={scene} expression={expression} />
        </motion.div>
        <Edge />
      </div>
      <div className="bubble" aria-live="polite">
        <Speaker scene={scene} />
        {lines.map((l, i) => (
          <motion.p key={`${scene.id}-${i}`} {...line(i)}>
            {l}
          </motion.p>
        ))}
      </div>
    </div>
  )
}

function Reuniao({ scene, lines, expression }: Props) {
  return (
    <div className="stage stage--reuniao">
      <div className="stage-room">
        <MeetingWall />
        <div className="invite-chip">
          <span className="invite-dot" aria-hidden />
          {scene.time} · {scene.subject}
        </div>
        <motion.div
          key={scene.id}
          className="stage-portrait"
          initial={{ x: 60, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 150, damping: 18 }}
        >
          <ReactivePortrait scene={scene} expression={expression} />
        </motion.div>
        <div className="meeting-table" aria-hidden />
      </div>
      <div className="bubble" aria-live="polite">
        <Speaker scene={scene} />
        {lines.map((l, i) => (
          <motion.p key={`${scene.id}-${i}`} {...line(i)}>
            {l}
          </motion.p>
        ))}
      </div>
    </div>
  )
}

function Chat({ pack, scene, lines, expression }: Props) {
  const c = CHARACTERS[scene.speaker]
  return (
    <div className="stage stage--chat">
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
              transition={{ delay: 0.3 + i * 0.45, type: 'spring', stiffness: 260, damping: 20 }}
            >
              {l}
            </motion.p>
          ))}
          <motion.span
            className="chat-typing"
            aria-hidden
            initial={{ opacity: 1 }}
            animate={{ opacity: 0 }}
            transition={{ delay: 0.3 + lines.length * 0.45 }}
          >
            <i />
            <i />
            <i />
          </motion.span>
        </div>
      </div>
    </div>
  )
}

function Email({ scene, lines, expression }: Props) {
  const c = CHARACTERS[scene.speaker]
  return (
    <div className="stage stage--email">
      <motion.article
        className="email-window"
        initial={{ y: 24, opacity: 0, rotate: -1 }}
        animate={{ y: 0, opacity: 1, rotate: 0 }}
        transition={{ type: 'spring', stiffness: 170, damping: 20 }}
      >
        <header className="email-head">
          <span className="email-avatar">
            <Portrait who={scene.speaker} expression={expression} size={40} decorative />
          </span>
          <dl>
            <dt>De</dt>
            <dd>
              {c.name} · Padaria Estrela
            </dd>
            <dt>Assunto</dt>
            <dd className="email-subject">{scene.subject}</dd>
          </dl>
          <time>{scene.time}</time>
        </header>
        <div className="email-body">
          {lines.map((l, i) => (
            <p key={`${scene.id}-${i}`}>{l}</p>
          ))}
        </div>
      </motion.article>
    </div>
  )
}

function Notificacao({ scene, lines, expression }: Props) {
  return (
    <div className="stage stage--notificacao">
      <div className="lockscreen">
        <p className="lock-time">{scene.time}</p>
        <p className="lock-date">{scene.time > '20:00' ? 'Boa noite. Ou era pra ser.' : 'Bom dia. Ou era pra ser.'}</p>
        {lines.map((l, i) => (
          <motion.div
            key={`${scene.id}-${i}`}
            className="notif"
            initial={{ y: -30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 + i * 0.5, type: 'spring', stiffness: 220, damping: 18 }}
          >
            <span className="notif-avatar">
              <Portrait who={scene.speaker} expression={expression} size={36} decorative />
            </span>
            <span>
              <strong>{scene.subject}</strong>
              <span>{l}</span>
            </span>
          </motion.div>
        ))}
      </div>
    </div>
  )
}

function Rh({ pack, scene, lines, expression }: Props) {
  return (
    <div className="stage stage--rh">
      <motion.article
        className="memo"
        initial={{ y: 30, opacity: 0, rotate: 2 }}
        animate={{ y: 0, opacity: 1, rotate: -0.6 }}
        transition={{ type: 'spring', stiffness: 150, damping: 18 }}
      >
        <header>
          <span className="memo-org">{pack.company}</span>
          <span className="memo-subject">{scene.subject}</span>
        </header>
        <div className="memo-portrait">
          <ReactivePortrait scene={scene} expression={expression} size={110} />
        </div>
        <div className="memo-body" aria-live="polite">
          {lines.map((l, i) => (
            <motion.p key={`${scene.id}-${i}`} {...line(i)}>
              {l}
            </motion.p>
          ))}
        </div>
        <p className="memo-sign">
          {CHARACTERS[scene.speaker].name} · {scene.time}
        </p>
      </motion.article>
    </div>
  )
}

/** O retrato "pula" quando a expressão muda — reação visível à decisão do jogador. */
function ReactivePortrait({ scene, expression, size = 170 }: { scene: Scene; expression: Expression; size?: number }) {
  return (
    <motion.div
      key={expression}
      className="portrait-wrap"
      initial={{ scale: 0.92, rotate: -2 }}
      animate={{ scale: 1, rotate: 0 }}
      transition={{ type: 'spring', stiffness: 400, damping: 12 }}
    >
      <Portrait who={scene.speaker} expression={expression} size={size} />
    </motion.div>
  )
}

export function SceneStage(props: Props) {
  switch (props.scene.format) {
    case 'presencial':
      return <Presencial {...props} />
    case 'reuniao':
      return <Reuniao {...props} />
    case 'chat':
      return <Chat {...props} />
    case 'email':
      return <Email {...props} />
    case 'notificacao':
      return <Notificacao {...props} />
    case 'rh':
      return <Rh {...props} />
  }
}
