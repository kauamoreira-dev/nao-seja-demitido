import { motion } from 'motion/react'
import { useEffect, useRef } from 'react'
import { ProfessionIcon } from '../art/Icons'
import { Portrait } from '../art/Portrait'
import { ENDINGS } from '../content/endings'
import { PROFESSIONS } from '../content/professions'
import type { ProfessionId } from '../engine/types'
import type { Records } from '../state/persistence'

export function ProfessionSelect({
  records,
  onPick,
  onBack,
}: {
  records: Records
  onPick: (id: ProfessionId) => void
  onBack: () => void
}) {
  const headRef = useRef<HTMLHeadingElement>(null)
  useEffect(() => {
    headRef.current?.focus({ preventScroll: true })
    window.scrollTo({ top: 0 })
  }, [])
  const played = Object.keys(records).length

  return (
    <div className="select">
      <header className="select-head">
        <h1 ref={headRef} tabIndex={-1}>
          Qual vai ser o seu emprego?
        </h1>
        <p>10 decisões. Um expediente. Tente não ser demitido em nenhum deles.</p>
        {played > 0 && (
          <p className="select-score">
            {played} de {PROFESSIONS.length} profissões jogadas
          </p>
        )}
      </header>

      <ul className="jobs">
        {PROFESSIONS.map((p, i) => {
          const best = records[p.id]
          return (
            <motion.li key={p.id} initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.08 * i, type: 'spring', stiffness: 200, damping: 20 }}>
              <button type="button" className={`job job--${p.id}`} onClick={() => onPick(p.id)} data-profession={p.id}>
                <span className="job-portrait" aria-hidden>
                  <span className="job-hero">
                    <Portrait who={p.heroId} expression="confiante" pose="polegar" size={96} decorative />
                  </span>
                  <Portrait who={p.bossId} expression="bravo" size={96} decorative />
                </span>
                <span className="job-text">
                  <span className="job-name">
                    <ProfessionIcon id={p.id} size={20} />
                    {p.name}
                  </span>
                  <span className="job-pitch">{p.pitch}</span>
                </span>
                {best && (
                  <span className={`job-best job-best--${ENDINGS[best].tone}`}>
                    <span className="sr-only">Seu melhor resultado: </span>
                    {ENDINGS[best].stamp}
                  </span>
                )}
              </button>
            </motion.li>
          )
        })}
      </ul>

      <button type="button" className="btn btn--link select-back" onClick={onBack}>
        Voltar ao início
      </button>
    </div>
  )
}
