import type { Condition, Effects, EndingId, GameState, StatKey, Stats } from './types'

/** Regras numéricas do jogo. Todas em um só lugar para facilitar o balanceamento. */
export const RULES = {
  initialStats: { chefe: 70, cliente: 70, qualidade: 70, energia: 100 } as Stats,
  scenesPerDay: 5,
  totalScenes: 25,

  /** Demissão antecipada: qualquer indicador de trabalho igual ou abaixo do limite. */
  fireThreshold: { chefe: 15, cliente: 10, qualidade: 10 } as Record<Exclude<StatKey, 'energia'>, number>,
  /** Esgotamento: energia chegou a zero. */
  burnoutAt: 0,

  /** Abaixo desta energia, cada decisão custa qualidade extra (cansaço gera erro). */
  fatigueBelow: 30,
  fatigueQualityPenalty: -3,

  /** Recuperação ao fim de cada dia, reduzida por escolhas de hora extra no dia. */
  nightRecovery: 18,
  overtimeRecoveryPenalty: 10,
  minNightRecovery: 4,

  /** Acima deste valor, ganhos valem metade: quanto mais alto, mais difícil subir. */
  diminishingAbove: 80,
  /** Ao fim de cada dia as expectativas sobem e pequenos problemas se acumulam. */
  dailyPressure: { chefe: -5, cliente: -4, qualidade: -3 },

  /** Aviso do RH quando a confiança do chefe fica abaixo disto ao fim do dia. */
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
  if (s.energia <= RULES.burnoutAt) {
    return { ending: 'esgotado', reason: 'Sua energia chegou a zero no meio da semana.' }
  }
  if (s.chefe <= RULES.fireThreshold.chefe) {
    return { ending: 'demitido', reason: 'O Roberto perdeu de vez a confiança em você.' }
  }
  if (s.cliente <= RULES.fireThreshold.cliente) {
    return { ending: 'demitido', reason: 'O Marcelo cancelou o contrato — e alguém precisava levar a culpa.' }
  }
  if (s.qualidade <= RULES.fireThreshold.qualidade) {
    return { ending: 'demitido', reason: 'O app virou um castelo de cartas e desabou na frente de todo mundo.' }
  }
  return null
}

/**
 * Final ao término das 25 situações. Avaliado em ordem — o primeiro critério atendido vence,
 * o que garante que os finais sejam mutuamente exclusivos.
 */
export function finalEnding(s: Stats): EndingId {
  const perf = performance(s)
  const minWork = Math.min(s.chefe, s.cliente, s.qualidade)
  if (s.energia < 12) return 'esgotado'
  if (s.chefe < 42 || perf < 52) return 'demitido'
  if (perf >= 82 && minWork >= 74 && s.energia >= 40) return 'funcionario-do-mes'
  if (perf >= 72 && s.chefe >= 68 && s.energia >= 25) return 'promovido'
  if (perf >= 61 && s.chefe >= 55) return 'efetivado'
  return 'ultima-chance'
}

export function nightRecovery(overtimeToday: number): number {
  return Math.max(RULES.minNightRecovery, RULES.nightRecovery - overtimeToday * RULES.overtimeRecoveryPenalty)
}
