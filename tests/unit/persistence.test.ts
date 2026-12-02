// @vitest-environment jsdom
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { currentScene, newGame, reduce } from '../../src/engine/engine'
import { SAVE_KEY, clearSave, isValidState, loadGame, loadPrefs, saveGame, savePrefs } from '../../src/state/persistence'

const midGame = () => {
  let s = reduce(newGame('Rafa'), { type: 'beginWork' })
  s = reduce(s, { type: 'choose', sceneId: currentScene(s).id, choiceId: 'a' })
  return reduce(s, { type: 'continue' })
}

describe('salvamento e recuperação', () => {
  beforeEach(() => localStorage.clear())

  it('salva e recupera a partida exatamente como estava', () => {
    const s = midGame()
    expect(saveGame(s)).toBe(true)
    expect(loadGame()).toEqual(s)
  })

  it('o save tem versão e data', () => {
    saveGame(midGame())
    const raw = JSON.parse(localStorage.getItem(SAVE_KEY)!)
    expect(raw.version).toBe(1)
    expect(new Date(raw.savedAt).toString()).not.toBe('Invalid Date')
  })

  it('sem save, retorna null', () => {
    expect(loadGame()).toBeNull()
  })

  it('descarta JSON corrompido sem quebrar', () => {
    localStorage.setItem(SAVE_KEY, '{isso não é json')
    expect(loadGame()).toBeNull()
    expect(localStorage.getItem(SAVE_KEY)).toBeNull()
  })

  it('descarta save de versão incompatível', () => {
    localStorage.setItem(SAVE_KEY, JSON.stringify({ version: 999, state: midGame() }))
    expect(loadGame()).toBeNull()
  })

  it.each([
    ['indicador fora do limite', { stats: { chefe: 250, cliente: 70, qualidade: 70, energia: 100 } }],
    ['índice de situação inválido', { sceneIndex: 99 }],
    ['status desconhecido', { status: 'hackeado' }],
    ['final inexistente', { ending: 'bilionario' }],
    ['flags que não são texto', { flags: [1, 2] }],
    ['jogo encerrado sem final', { status: 'ended', ending: null }],
  ])('rejeita save adulterado: %s', (_name, patch) => {
    const bad = { ...midGame(), ...patch }
    expect(isValidState(bad)).toBe(false)
    localStorage.setItem(SAVE_KEY, JSON.stringify({ version: 1, savedAt: '', state: bad }))
    expect(loadGame()).toBeNull()
  })

  it('não quebra quando o armazenamento está bloqueado', () => {
    const spy = vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new Error('QuotaExceeded')
    })
    expect(saveGame(midGame())).toBe(false)
    spy.mockRestore()
    const spy2 = vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => {
      throw new Error('SecurityError')
    })
    expect(loadGame()).toBeNull()
    expect(loadPrefs()).toEqual({ sound: true })
    spy2.mockRestore()
  })

  it('reiniciar limpa o save', () => {
    saveGame(midGame())
    clearSave()
    expect(loadGame()).toBeNull()
  })

  it('guarda a preferência de som', () => {
    savePrefs({ sound: false })
    expect(loadPrefs()).toEqual({ sound: false })
  })
})
