import { describe, expect, it } from 'vitest'
import { SCENES } from '../../src/content/scenes'
import { currentScene, newGame, reduce, resolveScene } from '../../src/engine/engine'
import { RULES } from '../../src/engine/rules'
import type { EndingId, GameState } from '../../src/engine/types'
import { STRATEGIES, findPath, play, playPath, rng } from '../helpers'

const begin = () => reduce(newGame(), { type: 'beginWork' })
const choose = (s: GameState, id: string) => reduce(s, { type: 'choose', sceneId: currentScene(s).id, choiceId: id })
const next = (s: GameState) => {
  let x = reduce(s, { type: 'continue' })
  if (x.status === 'dayEnd') x = reduce(x, { type: 'nextDay' })
  return x
}
/** Avança escolhendo a sequência dada a partir do estado atual. */
const walk = (s: GameState, ids: string[]) => ids.reduce((acc, id) => next(choose(acc, id)), s)

describe('estado inicial', () => {
  it('começa com 70/70/70/100 na introdução', () => {
    const s = newGame('  Ana  ')
    expect(s.stats).toEqual({ chefe: 70, cliente: 70, qualidade: 70, energia: 100 })
    expect(s.status).toBe('intro')
    expect(s.playerName).toBe('Ana')
  })
  it('beginWork leva à situação 1', () => {
    const s = begin()
    expect(s.status).toBe('playing')
    expect(currentScene(s).id).toBe(1)
  })
  it('setName só funciona na introdução e limita o tamanho', () => {
    const s = reduce(newGame(), { type: 'setName', playerName: 'x'.repeat(40) })
    expect(s.playerName).toHaveLength(24)
    const playing = begin()
    expect(reduce(playing, { type: 'setName', playerName: 'Z' })).toBe(playing)
  })
})

describe('decisões', () => {
  it('aplica os efeitos imediatos da escolha', () => {
    const s = choose(begin(), 'b') // começar a programar: chefe +8, qualidade -8, energia -6
    expect(s.stats).toEqual({ chefe: 78, cliente: 70, qualidade: 62, energia: 94 })
    expect(s.phase).toBe('outcome')
    expect(s.outcome?.delta).toEqual({ chefe: 8, qualidade: -8, energia: -6 })
    expect(s.flags).toContain('comecou-sem-entender')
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

  it('ignora "continuar" antes de decidir e "próximo dia" fora do fim do dia', () => {
    const s = begin()
    expect(reduce(s, { type: 'continue' })).toBe(s)
    expect(reduce(s, { type: 'nextDay' })).toBe(s)
  })
})

describe('dias e energia', () => {
  it('fecha o dia depois de 5 situações, recupera energia e aplica a pressão diária', () => {
    let s = begin()
    for (let i = 0; i < 4; i++) s = next(choose(s, 'c'))
    s = choose(s, 'c')
    const before = s.stats
    s = reduce(s, { type: 'continue' })
    expect(s.status).toBe('dayEnd')
    expect(s.lastNight?.day).toBe(1)
    expect(s.stats.energia).toBe(Math.min(100, before.energia + RULES.nightRecovery))
    expect(s.stats.chefe).toBe(before.chefe + RULES.dailyPressure.chefe)
    s = reduce(s, { type: 'nextDay' })
    expect(currentScene(s).id).toBe(6)
    expect(currentScene(s).day).toBe(2)
  })

  it('hora extra reduz a recuperação da noite', () => {
    let s = walk(begin(), ['c', 'a', 'a', 'a', 'b', 'a', 'c', 'a', 'a', 'a', 'a'])
    expect(currentScene(s).id).toBe(12)
    s = next(choose(s, 'b')) // trabalhar de madrugada
    expect(s.overtimeToday).toBe(1)
    s = walk(s, ['a', 'a'])
    s = choose(s, 'a')
    s = reduce(s, { type: 'continue' })
    expect(s.status).toBe('dayEnd')
    expect(s.lastNight?.recovered).toBeLessThanOrEqual(RULES.nightRecovery - RULES.overtimeRecoveryPenalty)
  })

  it('com pouca energia, cada decisão custa qualidade extra', () => {
    let s = begin()
    s = { ...s, stats: { ...s.stats, energia: 30 } }
    s = choose(s, 'b') // energia -6 → 24
    expect(s.outcome?.notes.length).toBe(1)
    expect(s.outcome?.delta.qualidade).toBe(-8 + RULES.fatigueQualityPenalty)
  })
})

describe('consequências futuras e memória de escolhas', () => {
  it('aceitar escopo inflado (situação 4) cobra o preço na situação 13', () => {
    let s = walk(begin(), ['a', 'a', 'a'])
    s = next(choose(s, 'b')) // situação 4: "dar um jeito"
    expect(s.pending.some((p) => p.atScene === 13)).toBe(true)
    s = walk(s, ['b', 'a', 'c', 'a', 'a', 'a', 'a'])
    expect(currentScene(s).id).toBe(12)
    s = next(choose(s, 'c'))
    expect(currentScene(s).id).toBe(13)
    expect(s.arrivals).toHaveLength(1)
    expect(s.arrivals[0].fromSceneId).toBe(4)
    expect(s.arrivals[0].delta.energia).toBeLessThan(0)
    expect(s.pending.some((p) => p.atScene === 13)).toBe(false)
  })

  it('estimar com cuidado (situação 5) rende confiança na situação 9', () => {
    let s = walk(begin(), ['a', 'a', 'a', 'a'])
    s = next(choose(s, 'c'))
    s = walk(s, ['a', 'a', 'a'])
    expect(currentScene(s).id).toBe(9)
    expect(s.arrivals[0]?.delta.chefe).toBeGreaterThan(0)
  })

  it('documentar (situação 10) muda o resultado de recusar mudanças (situação 11)', () => {
    const base = walk(begin(), ['a', 'a', 'a', 'a', 'b', 'a', 'c', 'a', 'a'])
    expect(currentScene(base).id).toBe(10)
    const comDoc = choose(next(choose(base, 'a')), 'c')
    const semDoc = choose(next(choose(base, 'c')), 'c')
    expect(comDoc.outcome!.delta.cliente!).toBeGreaterThan(semDoc.outcome!.delta.cliente!)
    expect(comDoc.outcome!.text).not.toBe(semDoc.outcome!.text)
  })

  it('a narrativa da situação 15 muda conforme a promessa feita na situação 5', () => {
    const stats = newGame().stats
    const s15 = SCENES[14]
    expect(resolveScene(s15, { flags: ['promessa-sexta'], stats }).lines.join()).toMatch(/TUDO/)
    expect(resolveScene(s15, { flags: ['promessa-realista'], stats }).lines.join()).toMatch(/realista/)
    expect(resolveScene(s15, { flags: [], stats }).variantMatched).toBe(false)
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
    s = { ...s, stats: { ...s.stats, chefe: 18 } }
    s = choose(s, 'a') // chefe -3 → 15
    expect(s.ending).toBe('demitido')
    expect(s.endReason).toMatch(/Roberto/)
    s = reduce(s, { type: 'continue' })
    expect(s.status).toBe('ended')
    expect(reduce(s, { type: 'choose', sceneId: 1, choiceId: 'b' })).toBe(s)
  })

  it('esgota quando a energia chega a zero', () => {
    let s = begin()
    s = { ...s, stats: { ...s.stats, energia: 5 } }
    s = choose(s, 'b')
    expect(s.ending).toBe('esgotado')
  })

  it('uma consequência atrasada também pode demitir ao chegar', () => {
    let s = begin()
    s = {
      ...s,
      stats: { ...s.stats, cliente: 15 },
      pending: [{ atScene: 2, effects: { cliente: -20 }, speaker: 'marcelo', text: 'O Marcelo desistiu.', fromSceneId: 1 }],
    }
    s = choose(s, 'c')
    s = reduce(s, { type: 'continue' })
    expect(s.status).toBe('ended')
    expect(s.ending).toBe('demitido')
    expect(s.endReason).toMatch(/O Marcelo desistiu/)
  })
})

describe('partida completa', () => {
  it('termina depois de exatamente 25 decisões quando não há fim antecipado', () => {
    const { state, path } = play(STRATEGIES['boa prática'])
    expect(path).toHaveLength(25)
    expect(state.status).toBe('ended')
    expect(state.history.map((h) => h.sceneId)).toEqual(SCENES.map((s) => s.id))
  })

  it('reiniciar volta ao estado inicial mantendo o nome', () => {
    const { state } = play(STRATEGIES['boa prática'])
    const r = reduce({ ...state, playerName: 'Bia' }, { type: 'reset' })
    expect(r.stats).toEqual(RULES.initialStats)
    expect(r.history).toEqual([])
    expect(r.playerName).toBe('Bia')
  })

  it('os indicadores ficam sempre entre 0 e 100 em 2000 partidas aleatórias', () => {
    const r = rng(42)
    for (let i = 0; i < 2000; i++) {
      const { state } = play((_s, cs) => cs[Math.floor(r() * 3)])
      for (const v of Object.values(state.stats)) {
        expect(v).toBeGreaterThanOrEqual(0)
        expect(v).toBeLessThanOrEqual(100)
      }
    }
  })
})

describe('os seis finais são alcançáveis', () => {
  const endings: EndingId[] = ['funcionario-do-mes', 'promovido', 'efetivado', 'ultima-chance', 'demitido', 'esgotado']
  it.each(endings)('%s', (ending) => {
    const path = findPath(ending)
    expect(path, `nenhum caminho para ${ending}`).not.toBeNull()
    expect(playPath(path!).ending).toBe(ending)
  })
})

describe('fechamento do dia', () => {
  it('se a pressão da noite derrubar um indicador abaixo do limite, a demissão acontece no fim do expediente', () => {
    let s = walk(begin(), ['a', 'a', 'a', 'a'])
    s = { ...s, stats: { ...s.stats, qualidade: 14 } }
    s = choose(s, 'a') // promessa realista: qualidade +6 → 20; pressão -3 → 17 (ainda vivo)
    s = { ...s, stats: { ...s.stats, qualidade: 12 } }
    s = reduce(s, { type: 'continue' })
    expect(s.status).toBe('ended')
    expect(s.ending).toBe('demitido')
    expect(s.endReason).toMatch(/fim do expediente/)
  })
})
