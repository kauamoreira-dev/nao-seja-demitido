import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { lightOf } from '../../src/art/scenery/light'
import { placeOf } from '../../src/art/scenery/place'
import { SceneStage } from '../../src/components/SceneStage'
import { PROFESSIONS, getProfession } from '../../src/content/professions'
import { isRemote } from '../../src/engine/engine'

describe('cenários imersivos', () => {
  it.each(PROFESSIONS.flatMap((p) => p.scenes.map((s) => [p.name, s.id, p, s] as const)))('%s, situação %i: cena completa em camadas', (_n, _id, pack, scene) => {
    const html = renderToStaticMarkup(
      createElement(SceneStage, { pack, scene, lines: scene.lines, expression: scene.expression, heroExpression: 'neutro', reading: isRemote(scene) }),
    )
    expect(html).toContain('class="world"')
    expect(html).toContain('layer--front')
    expect(html).toContain('fig--hero')
    expect(html).toMatch(/aria-label="(No|Na|Em) /)
    if (!isRemote(scene)) expect(html).toContain('fig--speaker')
    else expect(html).toContain('class="ping"')
  })

  it('cada profissão usa os seus lugares', () => {
    const places = (id: 'programador' | 'garcom' | 'caixa') => new Set(getProfession(id).scenes.map((s) => placeOf(getProfession(id), s)))
    expect(places('programador')).toEqual(new Set(['escritorio', 'reuniao', 'casa']))
    expect(places('garcom')).toEqual(new Set(['mesa', 'cozinha', 'salao']))
    expect(places('caixa')).toEqual(new Set(['caixa', 'onibus']))
  })

  it('a luz acompanha o horário da cena', () => {
    expect(lightOf('07:55')).toBe('manha')
    expect(lightOf('13:30')).toBe('dia')
    expect(lightOf('17:46')).toBe('tarde')
    expect(lightOf('22:47')).toBe('noite')
  })

  it('o visor do caixa e o monitor do escritório mostram o que a cena pede', () => {
    const caixa = getProfession('caixa')
    const melancia = caixa.scenes[1]
    const html = renderToStaticMarkup(createElement(SceneStage, { pack: caixa, scene: melancia, lines: melancia.lines, expression: 'neutro', heroExpression: 'neutro', reading: false }))
    expect(html).toContain('SEM CÓDIGO')
    const prog = getProfession('programador')
    const erro = prog.scenes[8]
    const html2 = renderToStaticMarkup(createElement(SceneStage, { pack: prog, scene: erro, lines: erro.lines, expression: 'chocado', heroExpression: 'chocado', reading: true }))
    expect(html2).toContain('R$ -3,00')
    expect(html2).toContain('is-tense')
  })
})
