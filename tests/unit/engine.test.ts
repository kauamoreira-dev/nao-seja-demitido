import { describe, expect, it } from 'vitest'
import { getProfession } from '../../src/content/professions'
import { currentScene, newGame, reduce, resolveScene } from '../../src/engine/engine'
import { RULES, breakRecovery } from '../../src/engine/rules'
import type { GameState, ProfessionId } from '../../src/engine/types'
import { ENDING_IDS, PROFESSION_IDS, STRATEGIES, findPath, play, playPath, rng } from '../helpers'

const begin = (p: ProfessionId = 'programador') => reduce(newGame(p), { type: 'beginWork' })
const choose = (s: GameState, id: string) => reduce(s, { type: 'choose', sceneId: currentScene(s).id, choiceId: id })
const next = (s: GameState) => {
  let x = reduce(s, { type: 'continue' })
  if (x.status === 'break') x = reduce(x, { type: 'nextPart' })
  return x
}
/** Avança escolhendo a sequência dada a partir do estado atual. */
const walk = (s: GameState, ids: string[]) => ids.reduce((acc, id) => next(choose(acc, id)), s)

describe('estado inicial', () => {
  it('começa na introdução da profissão escolhida, com 70/70/70 e energia 80', () => {
    const s = newGame('garcom', '  Ana  ')
    expect(s.professionId).toBe('garcom')
    expect(s.stats).toEqual({ chefe: 70, cliente: 70, qualidade: 70, energia: 80 })
    expect(s.status).toBe('intro')
    expect(s.playerName).toBe('Ana')
  })
  it('beginWork leva à primeira situação da profissão', () => {
    expect(currentScene(begin('caixa')).title).toBe('Abrindo o caixa')
    expect(currentScene(begin('garcom')).title).toBe('O de sempre')
    expect(currentScene(begin('programador')).title).toBe('Seu primeiro projeto')
  })
  it('start troca de profissão e mantém o nome; reset reinicia a mesma profissão', () => {
    const s = reduce(newGame('caixa', 'Bia'), { type: 'start', professionId: 'garcom' })
    expect(s.professionId).toBe('garcom')
    expect(s.playerName).toBe('Bia')
    expect(reduce(walk(begin('caixa'), ['a', 'a']), { type: 'reset' }).professionId).toBe('caixa')
  })
  it('setName só funciona na introdução e limita o tamanho', () => {
    expect(reduce(newGame(), { type: 'setName', playerName: 'x'.repeat(40) }).playerName).toHaveLength(24)
    const playing = begin()
    expect(reduce(playing, { type: 'setName', playerName: 'Z' })).toBe(playing)
  })
})

describe('decisões', () => {
  it('aplica os efeitos imediatos da escolha', () => {
    const s = choose(begin('caixa'), 'a') // contar o fundo de troco: chefe -2, qualidade +8, energia -2
    expect(s.stats).toEqual({ chefe: 68, cliente: 70, qualidade: 78, energia: 78 })
    expect(s.phase).toBe('outcome')
    expect(s.flags).toContain('conferiu-fundo')
  })

  it('ignora cliques duplicados: a mesma decisão não conta duas vezes', () => {
    const once = choose(begin(), 'a')
    expect(choose(once, 'a')).toBe(once)
    expect(choose(once, 'b')).toBe(once)
    expect(once.history).toHaveLength(1)
  })

  it('ignora decisões para a situação errada ou alternativa inexistente', () => {
    const s = begin()
    expect(reduce(s, { type: 'choose', sceneId: 2, choiceId: 'a' })).toBe(s)
    expect(reduce(s, { type: 'choose', sceneId: 1, choiceId: 'z' })).toBe(s)
  })

  it('ignora "continuar" antes de decidir e "próximo turno" fora do intervalo', () => {
    const s = begin()
    expect(reduce(s, { type: 'continue' })).toBe(s)
    expect(reduce(s, { type: 'nextPart' })).toBe(s)
  })

  it('com pouca energia, cada decisão custa qualidade extra', () => {
    let s = begin('caixa')
    s = { ...s, stats: { ...s.stats, energia: 30 } }
    s = choose(s, 'a') // energia -2 → 28
    expect(s.outcome?.notes.length).toBe(1)
    expect(s.outcome?.delta.qualidade).toBe(8 + RULES.fatigueQualityPenalty)
  })
})

describe('intervalo entre os turnos', () => {
  it('acontece depois da 5ª decisão: recupera energia e aplica a pressão', () => {
    let s = walk(begin('garcom'), ['a', 'a', 'a', 'a'])
    s = choose(s, 'a')
    const before = s.stats
    s = reduce(s, { type: 'continue' })
    expect(s.status).toBe('break')
    expect(s.lastBreak?.part).toBe(1)
    expect(s.stats.energia).toBe(Math.min(100, before.energia + RULES.breakRecovery))
    expect(s.stats.chefe).toBe(before.chefe + RULES.breakPressure.chefe)
    s = reduce(s, { type: 'nextPart' })
    expect(currentScene(s).id).toBe(6)
    expect(currentScene(s).part).toBe(2)
  })

  it('escolhas que invadem o descanso reduzem a recuperação', () => {
    // Garçom, situação 5 não tem hora extra; usamos uma lista de cenas injetada para isolar a regra.
    const scenes = getProfession('garcom').scenes.map((sc) => (sc.id === 3 ? { ...sc, choices: sc.choices.map((c) => ({ ...c, overtime: true })) as typeof sc.choices } : sc))
    let s = reduce(newGame('garcom'), { type: 'beginWork' }, scenes)
    for (let i = 0; i < 5; i++) {
      s = reduce(s, { type: 'choose', sceneId: scenes[i].id, choiceId: 'a' }, scenes)
      s = reduce(s, { type: 'continue' }, scenes)
    }
    expect(s.status).toBe('break')
    expect(s.lastBreak?.recovered).toBeLessThanOrEqual(breakRecovery(1))
  })

  it('se a pressão do intervalo derrubar um indicador abaixo do limite, a demissão acontece ali', () => {
    let s = walk(begin('garcom'), ['a', 'a', 'a', 'a'])
    s = choose({ ...s, stats: { ...s.stats, qualidade: 30 } }, 'a')
    s = { ...s, stats: { ...s.stats, qualidade: 12 } }
    s = reduce(s, { type: 'continue' })
    expect(s.status).toBe('ended')
    expect(s.ending).toBe('demitido')
    expect(s.endReason).toMatch(/intervalo/)
  })
})

describe('consequências futuras e memória de escolhas', () => {
  it('garçom: anotar "o de sempre" sem confirmar volta como prato errado na situação 4', () => {
    let s = next(choose(begin('garcom'), 'b'))
    expect(s.pending.some((p) => p.atScene === 4)).toBe(true)
    s = walk(s, ['a', 'a'])
    expect(currentScene(s).id).toBe(4)
    expect(s.arrivals).toHaveLength(1)
    expect(s.arrivals[0].fromSceneId).toBe(1)
    expect(s.arrivals[0].delta.cliente).toBeLessThan(0)
  })

  it('caixa: assinar sem contar só pesa no fechamento se o fundo não foi conferido', () => {
    let s = next(choose(begin('caixa'), 'b'))
    s = walk(s, ['a', 'a', 'a', 'a', 'a', 'a', 'a'])
    expect(currentScene(s).id).toBe(9)
    expect(s.arrivals.some((a) => a.fromSceneId === 1)).toBe(true)
  })

  it('a narrativa muda conforme escolhas anteriores (garçom, situação 4)', () => {
    const stats = newGame().stats
    const s4 = getProfession('garcom').scenes[3]
    expect(resolveScene(s4, { flags: ['confirmou-pedido'], stats }).lines.join()).toMatch(/certinho/)
    expect(resolveScene(s4, { flags: [], stats }).variantMatched).toBe(false)
  })

  it('programador: documentar muda o resultado de recusar mudanças (situação 7)', () => {
    const base = walk(begin(), ['a', 'a', 'a', 'a', 'b'])
    expect(currentScene(base).id).toBe(6)
    const comDoc = choose(next(choose(base, 'a')), 'c')
    const semDoc = choose(next(choose(base, 'c')), 'c')
    expect(comDoc.outcome!.delta.cliente!).toBeGreaterThan(semDoc.outcome!.delta.cliente!)
  })

  it('consequência condicional não dispara se a condição deixou de valer', () => {
    let s = begin()
    s = {
      ...s,
      flags: ['testou'],
      pending: [{ atScene: 2, effects: { chefe: -30 }, speaker: 'roberto', text: 'x', when: { notFlag: 'testou' }, fromSceneId: 1 }],
    }
    s = next(choose(s, 'c'))
    expect(currentScene(s).id).toBe(2)
    expect(s.arrivals).toHaveLength(0)
  })
})

describe('demissão antecipada e esgotamento', () => {
  it('demite assim que a confiança do chefe despenca', () => {
    let s = begin()
    s = choose({ ...s, stats: { ...s.stats, chefe: 18 } }, 'a') // chefe -3 → 15
    expect(s.ending).toBe('demitido')
    s = reduce(s, { type: 'continue' })
    expect(s.status).toBe('ended')
    expect(reduce(s, { type: 'choose', sceneId: 1, choiceId: 'b' })).toBe(s)
  })

  it('esgota quando a energia chega a zero', () => {
    const s = choose({ ...begin(), stats: { ...begin().stats, energia: 5 } }, 'b')
    expect(s.ending).toBe('esgotado')
  })

  it('uma consequência atrasada também pode demitir ao chegar', () => {
    let s = begin()
    s = { ...s, stats: { ...s.stats, cliente: 15 }, pending: [{ atScene: 2, effects: { cliente: -20 }, speaker: 'marcelo', text: 'O Marcelo desistiu.', fromSceneId: 1 }] }
    s = reduce(choose(s, 'c'), { type: 'continue' })
    expect(s.status).toBe('ended')
    expect(s.ending).toBe('demitido')
    expect(s.endReason).toMatch(/O Marcelo desistiu/)
  })
})

describe.each(PROFESSION_IDS)('partida completa: %s', (prof) => {
  it('termina depois de exatamente 10 decisões quando não há fim antecipado', () => {
    const { state, path } = play(STRATEGIES['boa prática'], prof)
    expect(path).toHaveLength(10)
    expect(state.status).toBe('ended')
    expect(state.history.map((h) => h.sceneId)).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9, 10])
  })

  it('os indicadores ficam sempre entre 0 e 100 em 1500 partidas aleatórias', () => {
    const r = rng(42)
    for (let i = 0; i < 1500; i++) {
      const { state } = play((_s, cs) => cs[Math.floor(r() * 3)], prof)
      for (const v of Object.values(state.stats)) {
        expect(v).toBeGreaterThanOrEqual(0)
        expect(v).toBeLessThanOrEqual(100)
      }
    }
  })

  it.each(ENDING_IDS)('o final "%s" é alcançável', (ending) => {
    const path = findPath(ending, prof)
    expect(path, `nenhum caminho para ${ending} em ${prof}`).not.toBeNull()
    expect(playPath(path!, prof).ending).toBe(ending)
  })
})
