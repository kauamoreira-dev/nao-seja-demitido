// Utilitários compartilhados entre testes unitários e E2E.
import { PROFESSIONS } from '../src/content/professions'
import { currentScene, newGame, reduce, resolveChoice } from '../src/engine/engine'
import type { Choice, EndingId, GameState, ProfessionId } from '../src/engine/types'

export type Strategy = (s: GameState, choices: Choice[]) => Choice

export const PROFESSION_IDS: ProfessionId[] = PROFESSIONS.map((p) => p.id)
export const ENDING_IDS: EndingId[] = ['promovido', 'sobreviveu', 'demitido', 'esgotado']

/** Gerador pseudoaleatório determinístico (mulberry32). */
export function rng(seed: number) {
  let a = seed >>> 0
  return () => {
    a = (a + 0x6d2b79f5) >>> 0
    let t = a
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

/** Joga uma partida inteira e devolve o estado final e a sequência de escolhas. */
export function play(strategy: Strategy, profession: ProfessionId = 'programador'): { state: GameState; path: string[] } {
  let s = reduce(newGame(profession), { type: 'beginWork' })
  const path: string[] = []
  for (let guard = 0; s.status !== 'ended' && guard < 100; guard++) {
    if (s.status === 'break') s = reduce(s, { type: 'nextPart' })
    else if (s.phase === 'outcome') s = reduce(s, { type: 'continue' })
    else {
      const scene = currentScene(s)
      const c = strategy(s, scene.choices)
      path.push(c.id)
      s = reduce(s, { type: 'choose', sceneId: scene.id, choiceId: c.id })
    }
  }
  return { state: s, path }
}

/** Joga seguindo uma sequência fixa de ids ("a" | "b" | "c"). */
export function playPath(path: string[], profession: ProfessionId = 'programador'): GameState {
  let i = 0
  return play((_s, cs) => {
    const id = path[i++]
    return cs.find((c) => c.id === id) ?? cs[0]
  }, profession).state
}

export const byPractice =
  (p: Choice['practice'], fallback: Strategy = (_s, cs) => cs[0]): Strategy =>
  (s, cs) =>
    cs.find((c) => c.practice === p) ?? fallback(s, cs)

export const greedy =
  (score: (s: GameState, c: Choice) => number): Strategy =>
  (s, cs) =>
    [...cs].sort((a, b) => score(s, b) - score(s, a))[0]

export const STRATEGIES: Record<string, Strategy> = {
  'boa prática': byPractice('boa'),
  'agradar o chefe': greedy((s, c) => resolveChoice(c, s).effects.chefe ?? 0),
  'poupar energia': greedy((s, c) => resolveChoice(c, s).effects.energia ?? 0),
  'gastar energia': greedy((s, c) => -(resolveChoice(c, s).effects.energia ?? 0)),
  'só atalhos': byPractice('atalho'),
}

/** Encontra, de forma determinística, uma sequência de escolhas que leva ao final pedido. */
export function findPath(ending: EndingId, profession: ProfessionId = 'programador', seed = 7, tries = 40000): string[] | null {
  for (const strat of Object.values(STRATEGIES)) {
    const res = play(strat, profession)
    if (res.state.ending === ending) return res.path
  }
  const r = rng(seed)
  for (let i = 0; i < tries; i++) {
    const bias = r()
    const res = play((_s, cs) => (r() < bias ? (cs.find((c) => c.practice === 'boa') ?? cs[0]) : cs[Math.floor(r() * cs.length)]), profession)
    if (res.state.ending === ending) return res.path
  }
  return null
}
