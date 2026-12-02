import { describe, expect, it } from 'vitest'
import { CHARACTERS } from '../../src/content/characters'
import { ENDINGS, ENDING_ORDER } from '../../src/content/endings'
import { SCENES } from '../../src/content/scenes'
import type { Condition } from '../../src/engine/types'

const flagsIn = (c: Condition | undefined, out: string[] = []): string[] => {
  if (!c) return out
  if ('flag' in c) out.push(c.flag)
  else if ('notFlag' in c) out.push(c.notFlag)
  else if ('all' in c) c.all.forEach((x) => flagsIn(x, out))
  else if ('any' in c) c.any.forEach((x) => flagsIn(x, out))
  return out
}

describe('conteúdo narrativo', () => {
  it('tem 25 situações numeradas de 1 a 25, cinco por dia', () => {
    expect(SCENES).toHaveLength(25)
    SCENES.forEach((s, i) => {
      expect(s.id).toBe(i + 1)
      expect(s.day).toBe(Math.floor(i / 5) + 1)
    })
  })

  it.each(SCENES.map((s) => [s.id, s.title, s] as const))('situação %i (%s) está completa', (_id, _t, s) => {
    expect(s.title.length).toBeGreaterThan(3)
    expect(s.context.length).toBeGreaterThan(10)
    expect(s.lines.length).toBeGreaterThan(0)
    expect(CHARACTERS[s.speaker]).toBeDefined()
    expect(s.concept.name).toBeTruthy()
    expect(s.concept.explanation.length).toBeGreaterThan(40)
    expect(s.time).toMatch(/^\d\d:\d\d$/)
    expect(s.choices).toHaveLength(3)
    expect(new Set(s.choices.map((c) => c.id)).size).toBe(3)
    for (const c of s.choices) {
      expect(c.label.length).toBeGreaterThan(5)
      expect(c.outcome.length).toBeGreaterThan(20)
      expect(c.insight.length).toBeGreaterThan(20)
      // Toda decisão mexe em pelo menos um indicador.
      expect(Object.values(c.effects).some((v) => v !== 0)).toBe(true)
      for (const d of c.delayed ?? []) {
        expect(d.atScene).toBeGreaterThan(s.id)
        expect(SCENES.some((x) => x.id === d.atScene)).toBe(true)
      }
    }
  })

  it('não tem alternativa claramente dominante: toda situação mistura ganhos e perdas', () => {
    for (const s of SCENES) {
      const withCost = s.choices.filter((c) => Object.values(c.effects).some((v) => (v ?? 0) < 0))
      expect(withCost.length, `situação ${s.id}`).toBeGreaterThanOrEqual(2)
    }
  })

  it('toda flag usada em condição é definida por alguma escolha (ou pelo RH)', () => {
    const set = new Set(SCENES.flatMap((s) => s.choices.flatMap((c) => c.setFlags ?? [])))
    for (const s of SCENES) {
      const conds = [
        ...(s.variants ?? []).map((v) => v.when),
        ...s.choices.flatMap((c) => [...(c.variants ?? []).map((v) => v.when), ...(c.delayed ?? []).map((d) => d.when)]),
      ]
      for (const f of conds.flatMap((c) => flagsIn(c))) {
        expect(set.has(f) || f.startsWith('aviso-rh-'), `flag "${f}" na situação ${s.id}`).toBe(true)
      }
    }
  })

  it('usa todos os formatos de apresentação e todos os personagens', () => {
    expect(new Set(SCENES.map((s) => s.format))).toEqual(new Set(['presencial', 'chat', 'email', 'reuniao', 'notificacao', 'rh']))
    expect(new Set(SCENES.map((s) => s.speaker))).toEqual(new Set(['roberto', 'marcelo', 'julia', 'patricia']))
  })

  it('tem seis finais com conteúdo completo', () => {
    expect(ENDING_ORDER).toHaveLength(6)
    for (const id of ENDING_ORDER) {
      const e = ENDINGS[id]
      expect(e.title && e.message && e.criteria && e.shareLine && e.stamp).toBeTruthy()
    }
  })

  it('não há escolha que exija hora extra para ser "boa prática"', () => {
    const bad = SCENES.flatMap((s) => s.choices.filter((c) => c.overtime && c.practice === 'boa'))
    expect(bad).toEqual([])
  })
})
