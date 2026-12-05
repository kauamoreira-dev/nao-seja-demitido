import { MotionConfig } from 'motion/react'
import { useCallback, useEffect, useReducer, useState } from 'react'
import { play, setSoundEnabled, unlockAudio } from './audio/sfx'
import { BreakScreen } from './components/BreakScreen'
import { Briefing } from './components/Briefing'
import { Ending } from './components/Ending'
import { Game } from './components/Game'
import { ProfessionSelect } from './components/ProfessionSelect'
import { TitleScreen } from './components/TitleScreen'
import { newGame, reduce, type Action } from './engine/engine'
import type { GameState, ProfessionId } from './engine/types'
import { loadGame, loadPrefs, loadRecords, recordResult, saveGame, savePrefs, type Records } from './state/persistence'

const reducer = (s: GameState, a: Action) => reduce(s, a)

type View = 'title' | 'select' | 'game'

export default function App() {
  const [state, dispatch] = useReducer(reducer, undefined, () => loadGame() ?? newGame())
  const [view, setView] = useState<View>('title')
  const [sound, setSound] = useState(() => loadPrefs().sound)
  const [records, setRecords] = useState<Records>(() => loadRecords())

  useEffect(() => {
    setSoundEnabled(sound)
    savePrefs({ sound })
  }, [sound])

  // Áudio só é liberado depois da primeira interação do usuário.
  useEffect(() => {
    const unlock = () => unlockAudio()
    window.addEventListener('pointerdown', unlock, { once: true })
    window.addEventListener('keydown', unlock, { once: true })
    return () => {
      window.removeEventListener('pointerdown', unlock)
      window.removeEventListener('keydown', unlock)
    }
  }, [])

  // Salvamento automático a cada mudança de estado durante a partida.
  useEffect(() => {
    if (view === 'game') saveGame(state)
  }, [state, view])

  // Ao terminar, guarda o melhor resultado da profissão (a tela de escolha relê ao abrir).
  useEffect(() => {
    if (view === 'game' && state.status === 'ended' && state.ending) recordResult(state.professionId, state.ending)
  }, [view, state.status, state.ending, state.professionId])

  const goSelect = () => {
    setRecords(loadRecords())
    setView('select')
  }

  const toggleSound = useCallback(() => {
    unlockAudio()
    setSound((v) => {
      const next = !v
      setSoundEnabled(next)
      if (next) play('click')
      return next
    })
  }, [])

  const pickProfession = (id: ProfessionId) => {
    play('click')
    dispatch({ type: 'start', professionId: id })
    setView('game')
  }

  const hasProgress = state.status !== 'intro'

  let screen: React.ReactNode
  if (view === 'title') {
    screen = (
      <TitleScreen
        canContinue={hasProgress}
        continueLabel={state.status === 'ended' ? 'Ver último resultado' : 'Continuar partida'}
        playerName={state.playerName}
        sound={sound}
        onToggleSound={toggleSound}
        onStart={() => {
          play('click')
          goSelect()
        }}
        onContinue={() => {
          play('click')
          setView('game')
        }}
      />
    )
  } else if (view === 'select') {
    screen = <ProfessionSelect records={records} onPick={pickProfession} onBack={() => setView('title')} />
  } else if (state.status === 'intro') {
    screen = (
      <Briefing
        professionId={state.professionId}
        playerName={state.playerName}
        onName={(n) => dispatch({ type: 'setName', playerName: n })}
        onBegin={() => dispatch({ type: 'beginWork' })}
        onBack={goSelect}
      />
    )
  } else if (state.status === 'break') {
    screen = <BreakScreen key={`break-${state.sceneIndex}`} state={state} onNext={() => dispatch({ type: 'nextPart' })} />
  } else if (state.status === 'ended') {
    screen = (
      <Ending
        key={`end-${state.professionId}-${state.ending}-${state.history.length}`}
        state={state}
        onRestart={() => {
          dispatch({ type: 'start' })
          dispatch({ type: 'beginWork' })
        }}
        onOtherJob={goSelect}
        onTitle={() => setView('title')}
      />
    )
  } else {
    screen = <Game state={state} dispatch={dispatch} sound={sound} onToggleSound={toggleSound} onExit={() => setView('title')} />
  }

  return (
    <MotionConfig reducedMotion="user">
      <a className="skip" href="#conteudo">
        Pular para o conteúdo
      </a>
      <div className="app">{screen}</div>
    </MotionConfig>
  )
}
