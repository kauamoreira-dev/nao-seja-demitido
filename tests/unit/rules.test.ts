import { describe, expect, it } from 'vitest'
import { RULES, applyEffects, checkEarlyEnd, clamp, evaluate, finalEnding, nightRecovery, performance } from '../../src/engine/rules'
import type { Stats } from '../../src/engine/types'

const S = (chefe: number, cliente: number, qualidade: number, energia: number): Stats => ({ chefe, cliente, qualidade, energia })

describe('limites dos indicadores', () => {
  it('clamp mantém entre 0 e 100', () => {
    expect(clamp(-30)).toBe(0)
    expect(clamp(140)).toBe(100)
    expect(clamp(55.4)).toBe(55)
  })
  it('applyEffects nunca passa de 100 nem fica abaixo de 0 e devolve o delta real', () => {
    const r = applyEffects(S(98, 5, 50, 97), { chefe: 20, cliente: -20, energia: 10 })
    expect(r.stats).toEqual(S(100, 0, 50, 100))
    expect(r.delta).toEqual({ chefe: 2, cliente: -5, energia: 3 })
  })
  it('ganhos valem metade acima de 80 (exceto energia)', () => {
    expect(applyEffects(S(85, 70, 70, 85), { chefe: 10, energia: 10 }).delta).toEqual({ chefe: 5, energia: 10 })
    expect(applyEffects(S(85, 70, 70, 100), { chefe: -10 }).delta).toEqual({ chefe: -10 })
  })
})

describe('fim antecipado', () => {
  it('esgotamento tem prioridade sobre demissão', () => {
    expect(checkEarlyEnd(S(10, 70, 70, 0))?.ending).toBe('esgotado')
  })
  it('demite quando chefe, cliente ou qualidade despencam', () => {
    expect(checkEarlyEnd(S(RULES.fireThreshold.chefe, 70, 70, 50))?.ending).toBe('demitido')
    expect(checkEarlyEnd(S(70, RULES.fireThreshold.cliente, 70, 50))?.ending).toBe('demitido')
    expect(checkEarlyEnd(S(70, 70, RULES.fireThreshold.qualidade, 50))?.ending).toBe('demitido')
    expect(checkEarlyEnd(S(16, 11, 11, 1))).toBeNull()
  })
})

describe('critérios dos finais (mutuamente exclusivos, avaliados em ordem)', () => {
  it.each([
    [S(90, 90, 90, 60), 'funcionario-do-mes'],
    [S(90, 90, 90, 30), 'promovido'],
    [S(75, 72, 70, 30), 'promovido'],
    [S(65, 60, 60, 80), 'efetivado'],
    [S(50, 60, 60, 80), 'ultima-chance'],
    [S(41, 90, 90, 80), 'demitido'],
    [S(60, 40, 40, 80), 'demitido'],
    [S(95, 95, 95, 10), 'esgotado'],
  ] as const)('%o → %s', (stats, ending) => {
    expect(finalEnding(stats)).toBe(ending)
  })
  it('todo estado possível resulta em exatamente um final', () => {
    for (let c = 0; c <= 100; c += 5)
      for (let q = 0; q <= 100; q += 10)
        for (let e = 0; e <= 100; e += 10) {
          const end = finalEnding(S(c, q, q, e))
          expect(typeof end).toBe('string')
        }
  })
  it('desempenho pondera chefe 40%, cliente 30%, qualidade 30%', () => {
    expect(performance(S(100, 0, 0, 0))).toBe(40)
    expect(performance(S(50, 50, 50, 0))).toBe(50)
  })
})

describe('recuperação noturna', () => {
  it('é reduzida por horas extras, mas nunca zera', () => {
    expect(nightRecovery(0)).toBe(RULES.nightRecovery)
    expect(nightRecovery(1)).toBe(RULES.nightRecovery - RULES.overtimeRecoveryPenalty)
    expect(nightRecovery(5)).toBe(RULES.minNightRecovery)
  })
})

describe('condições', () => {
  const st = { flags: ['a', 'b'], stats: S(50, 50, 50, 50) }
  it('avalia flag, notFlag, stat, all e any', () => {
    expect(evaluate({ flag: 'a' }, st)).toBe(true)
    expect(evaluate({ notFlag: 'a' }, st)).toBe(false)
    expect(evaluate({ stat: 'chefe', lt: 51 }, st)).toBe(true)
    expect(evaluate({ stat: 'chefe', gte: 51 }, st)).toBe(false)
    expect(evaluate({ all: [{ flag: 'a' }, { flag: 'c' }] }, st)).toBe(false)
    expect(evaluate({ any: [{ flag: 'c' }, { flag: 'b' }] }, st)).toBe(true)
  })
})
