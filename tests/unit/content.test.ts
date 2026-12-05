import { describe, expect, it } from 'vitest'
import { CHARACTERS } from '../../src/content/characters'
import { ENDINGS, ENDING_ORDER } from '../../src/content/endings'
import { PROFESSIONS, getProfession } from '../../src/content/professions'
import type { Condition } from '../../src/engine/types'

const flagsIn = (c: Condition | undefined, out: string[] = []): string[] => {
  if (!c) return out
  if ('flag' in c) out.push(c.flag)
  else if ('notFlag' in c) out.push(c.notFlag)
  else if ('all' in c) c.all.forEach((x) => flagsIn(x, out))
  else if ('any' in c) c.any.forEach((x) => flagsIn(x, out))
  return out
}

describe('profissões', () => {
  it('são três: programador, garçom e operador de caixa', () => {
    expect(PROFESSIONS.map((p) => p.id)).toEqual(['programador', 'garcom', 'caixa'])
    expect(getProfession('garcom').name).toBe('Garçom')
  })

  it('tem quatro finais com conteúdo completo', () => {
    expect(ENDING_ORDER).toEqual(['promovido', 'sobreviveu', 'demitido', 'esgotado'])
    for (const id of ENDING_ORDER) expect(ENDINGS[id].title && ENDINGS[id].stamp && ENDINGS[id].criteria).toBeTruthy()
  })
})

describe.each(PROFESSIONS.map((p) => [p.name, p] as const))('%s', (_name, pack) => {
  it('tem 10 situações numeradas de 1 a 10, em dois turnos de 5', () => {
    expect(pack.scenes).toHaveLength(10)
    pack.scenes.forEach((s, i) => {
      expect(s.id).toBe(i + 1)
      expect(s.part).toBe(i < 5 ? 1 : 2)
    })
  })

  it('tem elenco, chefe, turnos e textos de todos os finais', () => {
    expect(pack.cast).toContain(pack.bossId)
    for (const id of pack.cast) expect(CHARACTERS[id], id).toBeDefined()
    expect(pack.parts).toHaveLength(2)
    for (const id of ENDING_ORDER) {
      expect(pack.endings[id].message.length).toBeGreaterThan(40)
      expect(pack.endings[id].shareLine.length).toBeGreaterThan(10)
    }
  })

  it.each(pack.scenes.map((s) => [s.id, s.title, s] as const))('situação %i (%s) está completa', (_id, _t, s) => {
    expect(s.context.length).toBeGreaterThan(10)
    expect(s.lines.length).toBeGreaterThan(0)
    expect(CHARACTERS[s.speaker], s.speaker).toBeDefined()
    expect(s.concept.name).toBeTruthy()
    expect(s.concept.explanation.length).toBeGreaterThan(40)
    expect(s.time).toMatch(/^\d\d:\d\d$/)
    expect(s.choices).toHaveLength(3)
    expect(new Set(s.choices.map((c) => c.id)).size).toBe(3)
    for (const c of s.choices) {
      expect(c.label.length).toBeGreaterThan(5)
      expect(c.outcome.length).toBeGreaterThan(20)
      expect(c.insight.length).toBeGreaterThan(20)
      expect(Object.values(c.effects).some((v) => v !== 0)).toBe(true)
      for (const d of c.delayed ?? []) {
        expect(d.atScene).toBeGreaterThan(s.id)
        expect(pack.scenes.some((x) => x.id === d.atScene)).toBe(true)
      }
    }
  })

  it('não tem alternativa claramente dominante: toda situação mistura ganhos e perdas', () => {
    for (const s of pack.scenes) {
      const withCost = s.choices.filter((c) => Object.values(c.effects).some((v) => (v ?? 0) < 0))
      expect(withCost.length, `situação ${s.id}`).toBeGreaterThanOrEqual(2)
    }
  })

  it('toda flag usada em condição é definida por alguma escolha da própria profissão', () => {
    const set = new Set(pack.scenes.flatMap((s) => s.choices.flatMap((c) => c.setFlags ?? [])))
    for (const s of pack.scenes) {
      const conds = [
        ...(s.variants ?? []).map((v) => v.when),
        ...s.choices.flatMap((c) => [...(c.variants ?? []).map((v) => v.when), ...(c.delayed ?? []).map((d) => d.when)]),
      ]
      for (const f of conds.flatMap((c) => flagsIn(c))) {
        expect(set.has(f) || f.startsWith('aviso-'), `flag "${f}" na situação ${s.id}`).toBe(true)
      }
    }
  })

  it('tem pelo menos uma consequência futura', () => {
    expect(pack.scenes.some((s) => s.choices.some((c) => c.delayed?.length))).toBe(true)
  })

  it('nunca marca hora extra como boa prática', () => {
    expect(pack.scenes.flatMap((s) => s.choices.filter((c) => c.overtime && c.practice === 'boa'))).toEqual([])
  })
})
