import { getProfession } from '../content/professions'
import {
  RULES,
  applyEffects,
  breakRecovery,
  checkEarlyEnd,
  evaluate,
  finalEnding,
  sumEffects,
} from './rules'
import type { ArrivedConsequence, Choice, Effects, GameState, Part, ProfessionId, Scene } from './types'

/** v2: partidas por profissão (10 decisões). Saves da v1 são descartados com segurança. */
export const SAVE_VERSION = 2

export type Action =
  | { type: 'start'; professionId?: ProfessionId; playerName?: string }
  | { type: 'setName'; playerName: string }
  | { type: 'beginWork' }
  | { type: 'choose'; sceneId: number; choiceId: string }
  | { type: 'continue' }
  | { type: 'nextPart' }
  | { type: 'reset' }

export function newGame(professionId: ProfessionId = 'programador', playerName = ''): GameState {
  return {
    version: SAVE_VERSION,
    professionId,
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
    lastBreak: null,
    ending: null,
    endReason: null,
    lowestChefe: RULES.initialStats.chefe,
    playerName: playerName.trim().slice(0, 24),
  }
}

export const partOf = (sceneIndex: number) => (Math.floor(sceneIndex / RULES.scenesPerPart) + 1) as Part

/** Cenas em que o personagem não está presente (mensagem, e-mail, notificação, comunicado). */
export const isRemote = (scene: Scene) => !['presencial', 'reuniao'].includes(scene.format)

export const scenesOf = (state: Pick<GameState, 'professionId'>): Scene[] => getProfession(state.professionId).scenes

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
    return { ...next, status: 'ended', ending: early.ending, endReason: cause ? `${cause} ${early.reason}` : early.reason }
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
  const pending = [...state.pending, ...(choice.delayed ?? []).map((d) => ({ ...d, fromSceneId: scene.id }))]

  const next: GameState = {
    ...state,
    phase: 'outcome',
    stats,
    flags,
    pending,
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

  if (state.sceneIndex >= scenes.length - 1) {
    return { ...state, status: 'ended', ending: finalEnding(state.stats), endReason: null }
  }

  const endOfPart = (state.sceneIndex + 1) % RULES.scenesPerPart === 0
  if (endOfPart) {
    const part = partOf(state.sceneIndex)
    const recovered = breakRecovery(state.overtimeToday)
    const { stats, delta } = applyEffects(state.stats, { ...RULES.breakPressure, energia: recovered })
    const flags = state.stats.chefe < RULES.warningBelow ? [...new Set([...state.flags, `aviso-${part}`])] : state.flags
    const early = checkEarlyEnd(stats)
    if (early) {
      return {
        ...state,
        status: 'ended',
        stats,
        flags,
        ending: early.ending,
        endReason: `No intervalo, os problemas acumulados cobraram a conta. ${early.reason}`,
        lowestChefe: Math.min(state.lowestChefe, stats.chefe),
      }
    }
    return {
      ...state,
      status: 'break',
      stats,
      flags,
      overtimeToday: 0,
      lastBreak: { part, recovered: delta.energia ?? 0, pressure: delta, statsAtClose: state.stats },
    }
  }
  return enterScene(state, state.sceneIndex + 1, scenes)
}

/**
 * Reducer da partida. As cenas vêm da profissão do estado; testes podem injetar outra lista.
 */
export function reduce(state: GameState, action: Action, scenesOverride?: Scene[]): GameState {
  const scenes = scenesOverride ?? scenesOf(state)
  switch (action.type) {
    case 'start':
      return newGame(action.professionId ?? state.professionId, action.playerName ?? state.playerName)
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
    case 'nextPart':
      if (state.status !== 'break') return state
      return enterScene(state, state.sceneIndex + 1, scenes)
    case 'reset':
      return newGame(state.professionId, state.playerName)
  }
}

export function currentScene(state: GameState, scenesOverride?: Scene[]): Scene {
  const scenes = scenesOverride ?? scenesOf(state)
  return scenes[Math.min(state.sceneIndex, scenes.length - 1)]
}
