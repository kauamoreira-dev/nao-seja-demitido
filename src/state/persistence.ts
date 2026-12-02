import { SAVE_VERSION } from '../engine/engine'
import { RULES, STAT_KEYS } from '../engine/rules'
import type { GameState } from '../engine/types'

export const SAVE_KEY = 'nao-seja-demitido:save'
export const PREFS_KEY = 'nao-seja-demitido:prefs'

interface SaveFile {
  version: number
  savedAt: string
  state: GameState
}

const STATUSES = new Set(['intro', 'playing', 'dayEnd', 'ended'])
const ENDINGS = new Set(['funcionario-do-mes', 'promovido', 'efetivado', 'ultima-chance', 'demitido', 'esgotado'])

function storage(): Storage | null {
  try {
    return typeof window !== 'undefined' ? window.localStorage : null
  } catch {
    return null // navegação privada / armazenamento bloqueado
  }
}

const isInt = (n: unknown, min: number, max: number) =>
  typeof n === 'number' && Number.isInteger(n) && n >= min && n <= max

/** Valida estruturalmente um save. Qualquer coisa estranha = save descartado. */
export function isValidState(s: unknown): s is GameState {
  if (!s || typeof s !== 'object') return false
  const g = s as Record<string, unknown>
  if (g.version !== SAVE_VERSION) return false
  if (!STATUSES.has(g.status as string)) return false
  if (!isInt(g.sceneIndex, 0, RULES.totalScenes - 1)) return false
  if (g.phase !== 'choosing' && g.phase !== 'outcome') return false
  const stats = g.stats as Record<string, unknown> | undefined
  if (!stats || !STAT_KEYS.every((k) => isInt(stats[k], 0, 100))) return false
  if (!Array.isArray(g.flags) || !g.flags.every((f) => typeof f === 'string')) return false
  if (!Array.isArray(g.history) || g.history.length > RULES.totalScenes) return false
  if (!g.history.every((h) => h && typeof h === 'object' && isInt((h as { sceneId: unknown }).sceneId, 1, 99)))
    return false
  if (!Array.isArray(g.pending) || !Array.isArray(g.arrivals)) return false
  if (g.ending !== null && !ENDINGS.has(g.ending as string)) return false
  if (g.status === 'ended' && g.ending === null) return false
  if (typeof g.playerName !== 'string') return false
  if (!isInt(g.overtimeToday, 0, 10) || !isInt(g.lowestChefe, 0, 100)) return false
  return true
}

export function saveGame(state: GameState): boolean {
  const st = storage()
  if (!st) return false
  try {
    const file: SaveFile = { version: SAVE_VERSION, savedAt: new Date().toISOString(), state }
    st.setItem(SAVE_KEY, JSON.stringify(file))
    return true
  } catch {
    return false
  }
}

/** Carrega o progresso. Saves inválidos, antigos ou corrompidos são removidos sem quebrar o jogo. */
export function loadGame(): GameState | null {
  const st = storage()
  if (!st) return null
  let raw: string | null = null
  try {
    raw = st.getItem(SAVE_KEY)
  } catch {
    return null
  }
  if (!raw) return null
  try {
    const file = JSON.parse(raw) as Partial<SaveFile>
    if (file?.version === SAVE_VERSION && isValidState(file.state)) return file.state
  } catch {
    /* JSON corrompido */
  }
  clearSave()
  return null
}

export function clearSave() {
  try {
    storage()?.removeItem(SAVE_KEY)
  } catch {
    /* ignora */
  }
}

export interface Prefs {
  sound: boolean
}

export function loadPrefs(): Prefs {
  try {
    const p = JSON.parse(storage()?.getItem(PREFS_KEY) ?? '{}') as Partial<Prefs>
    return { sound: p.sound !== false }
  } catch {
    return { sound: true }
  }
}

export function savePrefs(p: Prefs) {
  try {
    storage()?.setItem(PREFS_KEY, JSON.stringify(p))
  } catch {
    /* ignora */
  }
}
