import { motion } from 'motion/react'
import { useState } from 'react'
import { Badge } from '../art/Badge'
import { SoundIcon, StatIcon } from '../art/Icons'
import { Portrait } from '../art/Portrait'

export function Logo({ small = false }: { small?: boolean }) {
  return (
    <div className={`logo ${small ? 'logo--small' : ''}`} role="img" aria-label="Não seja demitido!">
      <span className="logo-top" aria-hidden>
        Não seja
      </span>
      <span className="logo-main" aria-hidden>
        Demitido<span className="logo-bang">!</span>
      </span>
    </div>
  )
}

export function TitleScreen({
  canContinue,
  continueLabel,
  playerName,
  sound,
  onToggleSound,
  onStart,
  onContinue,
}: {
  canContinue: boolean
  continueLabel: string
  playerName: string
  sound: boolean
  onToggleSound: () => void
  onStart: () => void
  onContinue: () => void
}) {
  const [help, setHelp] = useState(false)
  return (
    <div className="title-screen">
      <button type="button" className="icon-btn title-sound" onClick={onToggleSound} aria-pressed={sound} aria-label={sound ? 'Desligar sons' : 'Ligar sons'}>
        <SoundIcon on={sound} />
      </button>

      <div className="title-hero">
        <motion.div
          className="title-badge"
          initial={{ rotate: -14, y: -200 }}
          animate={{ rotate: [-14, 8, -4, 2, 0], y: 0 }}
          transition={{ duration: 1.4, ease: 'easeOut' }}
        >
          <Badge name={playerName || 'Você?'} width={150} lanyard="#FF6257" company="PRIMEIRO DIA" />
        </motion.div>
        <div className="title-heroes" aria-hidden>
          <Portrait who="heroi-programador" expression="feliz" pose="acenando" size={150} decorative />
          <Portrait who="heroi-garcom" expression="confiante" pose="polegar" size={150} decorative />
          <Portrait who="heroi-caixa" expression="feliz" pose="acenando" size={150} decorative />
        </div>
        <div className="title-cast" aria-hidden>
          <Portrait who="roberto" expression="bravo" size={118} decorative className="cast-roberto" />
          <Portrait who="lurdes" expression="bravo" size={96} decorative className="cast-marcelo" />
          <Portrait who="wesley" expression="preocupado" size={92} decorative className="cast-patricia" />
        </div>
      </div>

      <motion.div className="title-copy" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}>
        <h1 className="sr-only">Não seja demitido!</h1>
        <Logo />
        <p className="slogan">3 profissões. 10 decisões. 1 emprego.</p>
        <p className="title-pitch">
          Programador, garçom ou operador de caixa: escolha um emprego e tente sobreviver ao primeiro expediente.
        </p>
      </motion.div>

      <div className="title-actions">
        {canContinue && (
          <button type="button" className="btn btn--primary" onClick={onContinue}>
            {continueLabel}
          </button>
        )}
        <button type="button" className={`btn ${canContinue ? 'btn--ghost' : 'btn--primary'}`} onClick={onStart}>
          {canContinue ? 'Escolher outra profissão' : 'Escolher profissão'}
        </button>
        <button type="button" className="btn btn--link" aria-expanded={help} aria-controls="como-jogar" onClick={() => setHelp((v) => !v)}>
          Como jogar
        </button>
      </div>

      {help && (
        <motion.section id="como-jogar" className="howto" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
          <h2>Como jogar</h2>
          <ol>
            <li>Escolha uma profissão. São 10 decisões, com um intervalo no meio.</li>
            <li>A cada situação, escolha uma de três atitudes. Toque nela ou use as teclas 1, 2 e 3.</li>
            <li>
              Fique de olho em quatro indicadores: <StatIcon stat="chefe" size={14} /> chefe, <StatIcon stat="cliente" size={14} /> cliente,{' '}
              <StatIcon stat="qualidade" size={14} /> qualidade e <StatIcon stat="energia" size={14} /> energia.
            </li>
            <li>Algumas escolhas voltam mais tarde. O jogo lembra de tudo.</li>
            <li>Se o chefe, o cliente ou a qualidade despencarem, você é demitido. Se a energia zerar, você se esgota.</li>
            <li>O progresso é salvo neste aparelho. Nada de cadastro.</li>
          </ol>
        </motion.section>
      )}

      <p className="title-foot">Quatro finais por profissão: promovido, sobreviveu, demitido ou esgotado.</p>
    </div>
  )
}
