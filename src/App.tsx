import { MotionConfig } from 'motion/react'
import { useCallback, useEffect, useReducer, useState } from 'react'
import { play, setSoundEnabled, unlockAudio } from './audio/sfx'
import { DayEnd } from './components/DayEnd'
import { Ending } from './components/Ending'
import { Game } from './components/Game'
import { Intro } from './components/Intro'
import { TitleScreen } from './components/TitleScreen'
import { newGame, reduce, type Action } from './engine/engine'
import type { GameState } from './engine/types'
import { loadGame, loadPrefs, saveGame, savePrefs } from './state/persistence'

const reducer = (s: GameState, a: Action) => reduce(s, a)

export default function App() {
  const [state, dispatch] = useReducer(reducer, undefined, () => loadGame() ?? newGame())
  const [view, setView] = useState<'title' | 'game'>('title')
  const [sound, setSound] = useState(() => loadPrefs().sound)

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

  const toggleSound = useCallback(() => {
    unlockAudio()
    setSound((v) => {
      const next = !v
      setSoundEnabled(next)
      if (next) play('click')
      return next
    })
  }, [])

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
          dispatch({ type: 'start' })
          setView('game')
        }}
        onContinue={() => {
          play('click')
          setView('game')
        }}
      />
    )
  } else if (state.status === 'intro') {
    screen = (
      <Intro
        playerName={state.playerName}
        onName={(n) => dispatch({ type: 'setName', playerName: n })}
        onBegin={() => dispatch({ type: 'beginWork' })}
        onBack={() => setView('title')}
      />
    )
  } else if (state.status === 'dayEnd') {
    screen = <DayEnd key={`dayend-${state.sceneIndex}`} state={state} onNext={() => dispatch({ type: 'nextDay' })} />
  } else if (state.status === 'ended') {
    screen = (
      <Ending
        key={`end-${state.ending}-${state.history.length}`}
        state={state}
        onRestart={() => {
          dispatch({ type: 'start' })
          dispatch({ type: 'beginWork' })
        }}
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
