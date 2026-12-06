import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { Portrait } from '../../src/art/Portrait'
import { POSE_FOR } from '../../src/art/poses'
import { CHARACTERS } from '../../src/content/characters'
import { PROFESSIONS } from '../../src/content/professions'
import type { Expression, Pose } from '../../src/engine/types'

const EXPRESSIONS: Expression[] = ['neutro', 'feliz', 'preocupado', 'bravo', 'cansado', 'chocado', 'confiante']
const POSES: Pose[] = ['nenhuma', 'bracos-cruzados', 'apontando', 'maos-na-cabeca', 'polegar', 'mao-no-queixo', 'acenando', 'celular', 'bandeja']
const svg = (who: string, expression: Expression, pose: Pose = 'nenhuma') => renderToStaticMarkup(createElement(Portrait, { who, expression, pose }))

describe('sistema visual de personagens', () => {
  it('cada profissão tem protagonista, chefe, cliente e colega desenhados', () => {
    for (const p of PROFESSIONS) {
      for (const id of [p.heroId, ...p.cast]) {
        expect(CHARACTERS[id], id).toBeDefined()
        expect(svg(id, 'neutro').length, id).toBeGreaterThan(800)
      }
    }
  })

  it.each(Object.keys(CHARACTERS))('%s tem as 7 expressões, todas diferentes entre si', (who) => {
    const out = EXPRESSIONS.map((e) => svg(who, e))
    expect(new Set(out).size).toBe(EXPRESSIONS.length)
    for (const [i, e] of EXPRESSIONS.entries()) expect(out[i]).toContain(`data-expression="${e}"`)
  })

  it.each(Object.keys(CHARACTERS))('%s aceita todas as poses', (who) => {
    const base = svg(who, 'neutro')
    for (const pose of POSES.slice(1)) expect(svg(who, 'neutro', pose), pose).not.toBe(base)
  })

  it('toda expressão tem uma pose padrão', () => {
    for (const e of EXPRESSIONS) expect(POSES).toContain(POSE_FOR[e])
  })

  it('coadjuvantes e poses usados nas cenas existem', () => {
    for (const p of PROFESSIONS)
      for (const s of p.scenes) {
        if (s.pose) expect(POSES).toContain(s.pose)
        if (s.cameo) {
          expect(CHARACTERS[s.cameo.who], `${p.id} cena ${s.id}`).toBeDefined()
          expect(s.cameo.who).not.toBe(s.speaker)
        }
      }
  })
})
