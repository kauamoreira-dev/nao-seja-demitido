import { AnimatePresence, motion } from 'motion/react'
import { StatIcon } from '../art/Icons'
import { STAT_KEYS } from '../engine/rules'
import { STAT_LABEL, STAT_LONG } from '../content/labels'
import type { Effects, Stats } from '../engine/types'

/** Indicadores com número, barra e marcação de perigo por padrão listrado (não só cor). */
export function StatsHud({ stats, delta, pulseKey }: { stats: Stats; delta?: Effects | null; pulseKey?: string }) {
  return (
    <ul className="hud" aria-label="Indicadores">
      {STAT_KEYS.map((k) => {
        const v = stats[k]
        const d = delta?.[k]
        const danger = v < 30
        return (
          <li key={k} className={`hud-item hud-item--${k} ${danger ? 'is-danger' : ''}`}>
            <span className="hud-label">
              <StatIcon stat={k} size={16} level={k === 'energia' ? v : undefined} />
              {STAT_LABEL[k]}
            </span>
            <span className="hud-value" aria-label={`${STAT_LONG[k]}: ${v} de 100${danger ? ', em perigo' : ''}`}>
              {danger && (
                <span className="hud-alert" aria-hidden>
                  !
                </span>
              )}
              {v}
            </span>
            <span className="hud-bar" aria-hidden>
              <motion.span
                className="hud-fill"
                initial={false}
                animate={{ width: `${v}%` }}
                transition={{ type: 'spring', stiffness: 120, damping: 20 }}
              />
            </span>
            <AnimatePresence>
              {d ? (
                <motion.span
                  key={`${pulseKey}-${k}`}
                  className={`hud-delta ${d > 0 ? 'is-up' : 'is-down'}`}
                  initial={{ opacity: 0, y: 6, scale: 0.8 }}
                  animate={{ opacity: 1, y: -2, scale: 1 }}
                  exit={{ opacity: 0, y: -14 }}
                  transition={{ duration: 0.35 }}
                  aria-hidden
                >
                  {d > 0 ? '▲' : '▼'}
                  {Math.abs(d)}
                </motion.span>
              ) : null}
            </AnimatePresence>
          </li>
        )
      })}
    </ul>
  )
}

/** Lista legível de mudanças, para leitores de tela e para o painel de consequência. */
export function DeltaList({ delta }: { delta: Effects }) {
  const items = STAT_KEYS.filter((k) => delta[k])
  if (!items.length) return <p className="delta-none">Nenhum indicador mudou.</p>
  return (
    <ul className="delta-list">
      {items.map((k) => {
        const d = delta[k] as number
        return (
          <li key={k} className={d > 0 ? 'is-up' : 'is-down'}>
            <StatIcon stat={k} size={16} />
            <span>
              {d > 0 ? '▲ +' : '▼ −'}
              {Math.abs(d)} {STAT_LABEL[k]}
            </span>
          </li>
        )
      })}
    </ul>
  )
}
