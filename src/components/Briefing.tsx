import { motion } from 'motion/react'
import { useEffect, useRef } from 'react'
import { play } from '../audio/sfx'
import { Badge } from '../art/Badge'
import { StatIcon } from '../art/Icons'
import { Portrait } from '../art/Portrait'
import { CHARACTERS } from '../content/characters'
import { STAT_LONG } from '../content/labels'
import { getProfession } from '../content/professions'
import { RULES } from '../engine/rules'
import type { ProfessionId } from '../engine/types'

/** Uma tela só: quem é quem, o crachá e as regras. Rápido para chegar logo na primeira decisão. */
export function Briefing({
  professionId,
  playerName,
  onName,
  onBegin,
  onBack,
}: {
  professionId: ProfessionId
  playerName: string
  onName: (n: string) => void
  onBegin: () => void
  onBack: () => void
}) {
  const pack = getProfession(professionId)
  const headRef = useRef<HTMLHeadingElement>(null)
  useEffect(() => {
    headRef.current?.focus({ preventScroll: true })
    window.scrollTo({ top: 0 })
  }, [])

  const begin = () => {
    play('stamp')
    onBegin()
  }

  return (
    <div className={`briefing briefing--${pack.setting}`}>
      <header className="briefing-head">
        <p className="briefing-company">{pack.company}</p>
        <h1 ref={headRef} tabIndex={-1}>
          {pack.name}
        </h1>
        <p>{pack.briefing}</p>
      </header>

      <ul className="cast-row" aria-label="Quem você vai encontrar">
        {[pack.heroId, ...pack.cast].map((id, i) => {
          const c = CHARACTERS[id]
          const hero = id === pack.heroId
          return (
            <motion.li
              key={id}
              className={hero ? 'cast-hero' : undefined}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 + i * 0.1 }}
            >
              <Portrait who={id} expression={hero ? 'confiante' : i === 1 ? 'bravo' : 'feliz'} pose={hero ? 'polegar' : 'nenhuma'} size={88} />
              <p className="cast-name">{c.name}</p>
              <p className="cast-role">{c.role}</p>
              <p className="cast-quote">“{c.catchphrase}”</p>
            </motion.li>
          )
        })}
      </ul>

      <div className="badge-row">
        <Badge name={playerName} width={120} company={pack.badgeCompany} role={pack.badgeRole} className="badge-preview" />
        <label className="field">
          <span>Seu nome no crachá (opcional)</span>
          <input
            type="text"
            value={playerName}
            maxLength={24}
            autoComplete="off"
            placeholder="Novato(a)"
            onChange={(e) => onName(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && begin()}
          />
          <small>Fica só neste aparelho.</small>
        </label>
      </div>

      <ul className="rules-stats">
        {(['chefe', 'cliente', 'qualidade', 'energia'] as const).map((k) => (
          <li key={k}>
            <StatIcon stat={k} size={22} />
            <span>
              <strong>{STAT_LONG[k]}</strong>{' '}
              {k === 'energia'
                ? `começa em ${RULES.initialStats.energia}. Se zerar, você se esgota.`
                : 'começa em 70. Se despencar, você está fora.'}
            </span>
          </li>
        ))}
      </ul>

      <div className="intro-actions">
        <button type="button" className="btn btn--ghost" onClick={onBack}>
          Trocar
        </button>
        <button type="button" className="btn btn--primary" onClick={begin}>
          Bater o ponto
        </button>
      </div>
    </div>
  )
}
