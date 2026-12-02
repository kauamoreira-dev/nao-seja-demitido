import { SCENES } from '../content/scenes'
import {
  RULES,
  applyEffects,
  checkEarlyEnd,
  evaluate,
  finalEnding,
  nightRecovery,
  sumEffects,
} from './rules'
import type { ArrivedConsequence, Choice, Day, Effects, GameState, Scene } from './types'

export const SAVE_VERSION = 1

export type Action =
  | { type: 'start'; playerName?: string }
  | { type: 'setName'; playerName: string }
  | { type: 'beginWork' }
  | { type: 'choose'; sceneId: number; choiceId: string }
  | { type: 'continue' }
  | { type: 'nextDay' }
  | { type: 'reset' }

export function newGame(playerName = ''): GameState {
  return {
    version: SAVE_VERSION,
    status: 'intro',
    sceneIndex: 0,
    phase: 'choosing',
    stats: { ...RULES.initialStats },
    flags: [],
    history: [],
    pending: [],
    arrivals: [],
    outcome: null,
    overtimeToday: 0,
    lastNight: null,
    ending: null,
    endReason: null,
    lowestChefe: RULES.initialStats.chefe,
    playerName: playerName.trim().slice(0, 24),
  }
}

export const dayOf = (sceneIndex: number) => (Math.floor(sceneIndex / RULES.scenesPerDay) + 1) as Day

/** Resolve a narrativa da cena para o estado atual (variações por escolhas anteriores). */
export function resolveScene(scene: Scene, state: Pick<GameState, 'flags' | 'stats'>) {
  const v = scene.variants?.find((x) => evaluate(x.when, state))
  return {
    context: v?.context ?? scene.context,
    lines: v?.lines ?? scene.lines,
    expression: v?.expression ?? scene.expression,
    variantMatched: Boolean(v),
  }
}

/** Calcula o que uma alternativa faria agora, sem mudar o estado. */
export function resolveChoice(choice: Choice, state: Pick<GameState, 'flags' | 'stats'>) {
  const matched = (choice.variants ?? []).filter((v) => evaluate(v.when, state))
  const effects: Effects = sumEffects(choice.effects, ...matched.map((v) => v.effects))
  const withText = matched.find((v) => v.outcome)
  const withReaction = matched.find((v) => v.reaction)
  return {
    effects,
    outcome: withText?.outcome ?? choice.outcome,
    reaction: withReaction?.reaction ?? choice.reaction,
  }
}

function enterScene(state: GameState, index: number, scenes: Scene[]): GameState {
  const scene = scenes[index]
  let stats = state.stats
  const arrivals: ArrivedConsequence[] = []
  const remaining: GameState['pending'] = []
  for (const p of state.pending) {
    if (p.atScene !== scene.id) {
      remaining.push(p)
      continue
    }
    if (!evaluate(p.when, { flags: state.flags, stats })) continue
    const r = applyEffects(stats, p.effects)
    stats = r.stats
    arrivals.push({ fromSceneId: p.fromSceneId, speaker: p.speaker, text: p.text, delta: r.delta })
  }
  const next: GameState = {
    ...state,
    status: 'playing',
    sceneIndex: index,
    phase: 'choosing',
    stats,
    pending: remaining,
    arrivals,
    outcome: null,
    lowestChefe: Math.min(state.lowestChefe, stats.chefe),
  }
  const early = checkEarlyEnd(stats)
  if (early) {
    const cause = arrivals.at(-1)?.text
    return {
      ...next,
      status: 'ended',
      ending: early.ending,
      endReason: cause ? `${cause} ${early.reason}` : early.reason,
    }
  }
  return next
}

function choose(state: GameState, sceneId: number, choiceId: string, scenes: Scene[]): GameState {
  // Guardas contra clique duplo / ações fora de hora: decisão só conta uma vez.
  if (state.status !== 'playing' || state.phase !== 'choosing') return state
  const scene = scenes[state.sceneIndex]
  if (!scene || scene.id !== sceneId) return state
  const choice = scene.choices.find((c) => c.id === choiceId)
  if (!choice) return state
  if (state.history.some((h) => h.sceneId === sceneId)) return state

  const resolved = resolveChoice(choice, state)
  let { stats, delta } = applyEffects(state.stats, resolved.effects)
  const notes: string[] = []

  if (stats.energia > 0 && stats.energia < RULES.fatigueBelow) {
    const tired = applyEffects(stats, { qualidade: RULES.fatigueQualityPenalty })
    stats = tired.stats
    delta = sumEffects(delta, tired.delta)
    if (tired.delta.qualidade) notes.push('Cansaço cobra seu preço: com pouca energia, você erra mais.')
  }

  const flags = [...new Set([...state.flags, ...(choice.setFlags ?? [])])]
  const pending = [
    ...state.pending,
    ...(choice.delayed ?? []).map((d) => ({ ...d, fromSceneId: scene.id })),
  ]

  const next: GameState = {
    ...state,
    phase: 'outcome',
    stats,
    flags,
    pending,
    arrivals: state.arrivals,
    history: [...state.history, { sceneId, choiceId, delta }],
    overtimeToday: state.overtimeToday + (choice.overtime ? 1 : 0),
    lowestChefe: Math.min(state.lowestChefe, stats.chefe),
    outcome: { sceneId, choiceId, text: resolved.outcome, reaction: resolved.reaction, delta, notes },
  }

  const early = checkEarlyEnd(stats)
  if (early) return { ...next, ending: early.ending, endReason: early.reason }
  return next
}

function advance(state: GameState, scenes: Scene[]): GameState {
  if (state.status !== 'playing' || state.phase !== 'outcome') return state
  if (state.ending) return { ...state, status: 'ended' }

  const last = state.sceneIndex >= scenes.length - 1
  if (last) {
    return { ...state, status: 'ended', ending: finalEnding(state.stats), endReason: null }
  }

  const endOfDay = (state.sceneIndex + 1) % RULES.scenesPerDay === 0
  if (endOfDay) {
    const day = dayOf(state.sceneIndex)
    const recovered = nightRecovery(state.overtimeToday)
    const { stats, delta } = applyEffects(state.stats, { ...RULES.dailyPressure, energia: recovered })
    const flags =
      state.stats.chefe < RULES.warningBelow ? [...new Set([...state.flags, `aviso-rh-${day}`])] : state.flags
    const early = checkEarlyEnd(stats)
    if (early) {
      return {
        ...state,
        status: 'ended',
        stats,
        flags,
        ending: early.ending,
        endReason: `No fim do expediente, os problemas acumulados cobraram a conta. ${early.reason}`,
        lowestChefe: Math.min(state.lowestChefe, stats.chefe),
      }
    }
    return {
      ...state,
      status: 'dayEnd',
      stats,
      flags,
      overtimeToday: 0,
      lastNight: { day, recovered: delta.energia ?? 0, pressure: delta, statsAtClose: state.stats },
    }
  }
  return enterScene(state, state.sceneIndex + 1, scenes)
}

export function reduce(state: GameState, action: Action, scenes: Scene[] = SCENES): GameState {
  switch (action.type) {
    case 'start':
      return newGame(action.playerName ?? state.playerName)
    case 'setName':
      if (state.status !== 'intro') return state
      return { ...state, playerName: action.playerName.replace(/\s+/g, ' ').trimStart().slice(0, 24) }
    case 'beginWork':
      if (state.status !== 'intro') return state
      return enterScene({ ...state, playerName: state.playerName.trim() }, 0, scenes)
    case 'choose':
      return choose(state, action.sceneId, action.choiceId, scenes)
    case 'continue':
      return advance(state, scenes)
    case 'nextDay':
      if (state.status !== 'dayEnd') return state
      return enterScene(state, state.sceneIndex + 1, scenes)
    case 'reset':
      return newGame(state.playerName)
  }
}

export function currentScene(state: GameState, scenes: Scene[] = SCENES): Scene {
  return scenes[Math.min(state.sceneIndex, scenes.length - 1)]
}
