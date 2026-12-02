import { describe, expect, it } from 'vitest'
import { performance } from '../../src/engine/rules'
import type { EndingId } from '../../src/engine/types'
import { STRATEGIES, byPractice, play, rng } from '../helpers'

// Simula perfis de jogadores para verificar equilíbrio entre dificuldade e aprendizado.

describe('estratégias de jogadores', () => {
  it('quem aplica boas práticas chega ao topo, com energia sobrando', () => {
    const { state } = play(STRATEGIES['boa prática'])
    expect(['funcionario-do-mes', 'promovido']).toContain(state.ending)
    expect(state.stats.energia).toBeGreaterThan(40)
  })

  it('quem só agrada o chefe é demitido: a qualidade desaba', () => {
    const { state } = play(STRATEGIES['agradar o chefe'])
    expect(state.ending).toBe('demitido')
    expect(state.history.length).toBeLessThan(25)
  })

  it('quem só poupa energia também perde o emprego', () => {
    const { state } = play(STRATEGIES['poupar energia'])
    expect(state.ending).toBe('demitido')
  })

  it('desempenho a qualquer custo esgota: trabalhar até o limite não é condição para vencer', () => {
    const { state } = play(STRATEGIES['desempenho a qualquer custo'])
    expect(state.ending).toBe('esgotado')
    expect(performance(state.stats)).toBeGreaterThan(80)
  })

  it('só atalhos não bastam', () => {
    const { state } = play(byPractice('atalho'))
    expect(['demitido', 'ultima-chance']).toContain(state.ending)
  })

  it('jogando ao acaso, todos os finais aparecem e nenhum domina', () => {
    const r = rng(2026)
    const n = 3000
    const counts: Partial<Record<EndingId, number>> = {}
    for (let i = 0; i < n; i++) {
      const { state } = play((_s, cs) => cs[Math.floor(r() * 3)])
      counts[state.ending!] = (counts[state.ending!] ?? 0) + 1
    }
    expect(Object.keys(counts)).toHaveLength(6)
    for (const v of Object.values(counts)) expect(v! / n).toBeLessThan(0.55)
    // Topo é raro ao acaso: precisa de intenção.
    expect((counts['funcionario-do-mes'] ?? 0) / n).toBeLessThan(0.1)
  })
})
