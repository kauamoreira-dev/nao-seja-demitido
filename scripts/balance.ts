// Simulação de balanceamento: roda milhares de partidas com estratégias diferentes
// e mostra a distribuição de finais. Uso: npx tsx scripts/balance.ts
import { PROFESSIONS } from '../src/content/professions'
import { currentScene, newGame, reduce, resolveChoice } from '../src/engine/engine'
import { performance } from '../src/engine/rules'
import type { Choice, EndingId, GameState } from '../src/engine/types'

type Strategy = (s: GameState, choices: Choice[]) => Choice

function play(strategy: Strategy, prof: GameState['professionId']): GameState {
  let s = reduce(newGame(prof), { type: 'beginWork' })
  let guard = 0
  while (s.status !== 'ended' && guard++ < 200) {
    if (s.status === 'break') s = reduce(s, { type: 'nextPart' })
    else if (s.phase === 'outcome') s = reduce(s, { type: 'continue' })
    else {
      const scene = currentScene(s)
      const c = strategy(s, scene.choices)
      s = reduce(s, { type: 'choose', sceneId: scene.id, choiceId: c.id })
    }
  }
  return s
}

const rnd = (cs: Choice[]) => cs[Math.floor(Math.random() * cs.length)]
const byPractice = (p: Choice['practice']): Strategy => (_s, cs) => cs.find((c) => c.practice === p) ?? rnd(cs)
const greedy = (score: (s: GameState, c: Choice) => number): Strategy => (s, cs) =>
  [...cs].sort((a, b) => score(s, b) - score(s, a))[0]

const strategies: Record<string, Strategy> = {
  aleatorio: (_s, cs) => rnd(cs),
  'sempre boa pratica': byPractice('boa'),
  'sempre atalho': byPractice('atalho'),
  'sempre arriscado': byPractice('risco'),
  'agradar chefe': greedy((s, c) => resolveChoice(c, s).effects.chefe ?? 0),
  'agradar cliente': greedy((s, c) => resolveChoice(c, s).effects.cliente ?? 0),
  'gastar energia': greedy((s, c) => -(resolveChoice(c, s).effects.energia ?? 0)),
  'poupar energia': greedy((s, c) => resolveChoice(c, s).effects.energia ?? 0),
  'guloso desempenho': greedy((s, c) => {
    const e = resolveChoice(c, s).effects
    return (e.chefe ?? 0) * 0.4 + (e.cliente ?? 0) * 0.3 + (e.qualidade ?? 0) * 0.3
  }),
  'equilibrado': greedy((s, c) => {
    const e = resolveChoice(c, s).effects
    const after = { ...s.stats }
    for (const k of Object.keys(e) as (keyof typeof after)[]) after[k] += e[k] ?? 0
    return Math.min(after.chefe, after.cliente, after.qualidade) + Math.min(after.energia, 45) * 0.6
  }),
  '70% boa pratica': (s, cs) => (Math.random() < 0.7 ? byPractice('boa')(s, cs) : rnd(cs)),
}

const N = Number(process.argv[2] ?? 4000)
for (const pack of PROFESSIONS) {
console.log(`
=== ${pack.name} ===`)
for (const [name, strat] of Object.entries(strategies)) {
  const counts: Partial<Record<EndingId, number>> = {}
  let early = 0
  let perfSum = 0
  const deterministic = !name.includes('aleat') && !name.includes('%')
  const runs = deterministic ? 1 : N
  let sample: GameState | null = null
  for (let i = 0; i < runs; i++) {
    const s = play(strat, pack.id)
    sample = s
    counts[s.ending!] = (counts[s.ending!] ?? 0) + 1
    if (s.history.length < pack.scenes.length) early++
    perfSum += performance(s.stats)
  }
  const dist = Object.entries(counts)
    .map(([k, v]) => `${k}:${((v! / runs) * 100).toFixed(1)}%`)
    .join('  ')
  const st = sample!.stats
  console.log(
    `${name.padEnd(20)} ${dist}  | antecipado ${((early / runs) * 100).toFixed(0)}% | perf média ${(perfSum / runs).toFixed(0)}` +
      (deterministic ? ` | final ${JSON.stringify(st)} em ${sample!.history.length} decisões` : ''),
  )
}
}
