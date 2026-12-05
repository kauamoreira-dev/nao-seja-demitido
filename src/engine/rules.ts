import type { Condition, Effects, EndingId, GameState, StatKey, Stats } from './types'

/** Regras numéricas do jogo. Todas em um só lugar para facilitar o balanceamento. */
export const RULES = {
  /** Energia começa em 80: no primeiro dia ninguém dorme direito. */
  initialStats: { chefe: 70, cliente: 70, qualidade: 70, energia: 80 } as Stats,
  /** Dois turnos de 5 decisões, com um intervalo entre eles. */
  scenesPerPart: 5,
  totalScenes: 10,

  /** Demissão antecipada: qualquer indicador de trabalho igual ou abaixo do limite. */
  fireThreshold: { chefe: 15, cliente: 10, qualidade: 10 } as Record<Exclude<StatKey, 'energia'>, number>,
  /** Esgotamento: energia chegou a zero. */
  burnoutAt: 0,

  /** Abaixo desta energia, cada decisão custa qualidade extra (cansaço gera erro). */
  fatigueBelow: 30,
  fatigueQualityPenalty: -3,

  /** Recuperação no intervalo, reduzida por escolhas que invadem o descanso no turno. */
  breakRecovery: 10,
  overtimeRecoveryPenalty: 10,
  minBreakRecovery: 4,

  /** Acima deste valor, ganhos valem metade: quanto mais alto, mais difícil subir. */
  diminishingAbove: 80,
  /** No intervalo as expectativas sobem e pequenos problemas se acumulam. */
  breakPressure: { chefe: -5, cliente: -4, qualidade: -3 },

  /** Aviso quando a confiança do chefe fica abaixo disto no intervalo. */
  warningBelow: 35,
} as const

export const STAT_KEYS: StatKey[] = ['chefe', 'cliente', 'qualidade', 'energia']

export const clamp = (n: number) => Math.max(0, Math.min(100, Math.round(n)))

/** Média ponderada de desempenho profissional (energia fica de fora, ela é saúde). */
export function performance(s: Stats): number {
  return Math.round(s.chefe * 0.4 + s.cliente * 0.3 + s.qualidade * 0.3)
}

export function sumEffects(...list: (Effects | undefined)[]): Effects {
  const out: Effects = {}
  for (const e of list) {
    if (!e) continue
    for (const k of STAT_KEYS) {
      if (e[k] !== undefined) out[k] = (out[k] ?? 0) + (e[k] as number)
    }
  }
  return out
}

/** Aplica efeitos respeitando limites 0..100 e devolve o delta real. */
export function applyEffects(stats: Stats, effects: Effects): { stats: Stats; delta: Effects } {
  const next = { ...stats }
  const delta: Effects = {}
  for (const k of STAT_KEYS) {
    let change = effects[k]
    if (!change) continue
    if (change > 0 && k !== 'energia' && stats[k] >= RULES.diminishingAbove) change = Math.ceil(change / 2)
    next[k] = clamp(stats[k] + change)
    const real = next[k] - stats[k]
    if (real !== 0) delta[k] = real
  }
  return { stats: next, delta }
}

export function evaluate(cond: Condition | undefined, state: Pick<GameState, 'flags' | 'stats'>): boolean {
  if (!cond) return true
  if ('flag' in cond) return state.flags.includes(cond.flag)
  if ('notFlag' in cond) return !state.flags.includes(cond.notFlag)
  if ('all' in cond) return cond.all.every((c) => evaluate(c, state))
  if ('any' in cond) return cond.any.some((c) => evaluate(c, state))
  if ('lt' in cond) return state.stats[cond.stat] < cond.lt
  return state.stats[cond.stat] >= cond.gte
}

/** Verifica fim antecipado. Esgotamento tem prioridade: a saúde vem antes do emprego. */
export function checkEarlyEnd(s: Stats): { ending: EndingId; reason: string } | null {
  if (s.energia <= RULES.burnoutAt) return { ending: 'esgotado', reason: 'Sua energia chegou a zero no meio do expediente.' }
  if (s.chefe <= RULES.fireThreshold.chefe) return { ending: 'demitido', reason: 'O chefe perdeu de vez a paciência com você.' }
  if (s.cliente <= RULES.fireThreshold.cliente)
    return { ending: 'demitido', reason: 'Os clientes reclamaram tanto que alguém precisava levar a culpa.' }
  if (s.qualidade <= RULES.fireThreshold.qualidade)
    return { ending: 'demitido', reason: 'O trabalho virou um castelo de cartas e desabou na frente de todo mundo.' }
  return null
}

/**
 * Final ao término das 10 decisões. Avaliado em ordem — o primeiro critério atendido vence,
 * o que garante que os finais sejam mutuamente exclusivos.
 */
export function finalEnding(s: Stats): EndingId {
  const perf = performance(s)
  if (s.energia < 20) return 'esgotado'
  if (s.chefe < 45 || perf < 56) return 'demitido'
  if (perf >= 74 && s.chefe >= 66 && Math.min(s.cliente, s.qualidade) >= 62 && s.energia >= 25) return 'promovido'
  return 'sobreviveu'
}

export function breakRecovery(overtimeInPart: number): number {
  return Math.max(RULES.minBreakRecovery, RULES.breakRecovery - overtimeInPart * RULES.overtimeRecoveryPenalty)
}
