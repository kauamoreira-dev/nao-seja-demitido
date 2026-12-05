import { describe, expect, it } from 'vitest'
import type { EndingId } from '../../src/engine/types'
import { PROFESSION_IDS, STRATEGIES, play, rng } from '../helpers'

// Simula perfis de jogadores para verificar equilíbrio entre dificuldade e aprendizado.

describe.each(PROFESSION_IDS)('estratégias de jogadores: %s', (prof) => {
  it('quem aplica boas práticas é promovido, com energia sobrando', () => {
    const { state } = play(STRATEGIES['boa prática'], prof)
    expect(state.ending).toBe('promovido')
    expect(state.stats.energia).toBeGreaterThan(40)
  })

  it('quem gasta toda a energia se esgota: trabalhar até o limite não é condição para vencer', () => {
    expect(play(STRATEGIES['gastar energia'], prof).state.ending).toBe('esgotado')
  })

  it('só atalhos ou só agradar o chefe não promovem', () => {
    expect(play(STRATEGIES['só atalhos'], prof).state.ending).not.toBe('promovido')
    expect(play(STRATEGIES['agradar o chefe'], prof).state.ending).not.toBe('promovido')
  })

  it('jogando ao acaso, nenhum final domina completamente e a promoção não é garantida', () => {
    const r = rng(2026)
    const n = 2000
    const counts: Partial<Record<EndingId, number>> = {}
    for (let i = 0; i < n; i++) {
      const { state } = play((_s, cs) => cs[Math.floor(r() * 3)], prof)
      counts[state.ending!] = (counts[state.ending!] ?? 0) + 1
    }
    expect(Object.keys(counts).length).toBeGreaterThanOrEqual(3)
    for (const v of Object.values(counts)) expect(v! / n).toBeLessThan(0.8)
    expect((counts.promovido ?? 0) / n).toBeLessThan(0.6)
  })
})
