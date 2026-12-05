import { SAVE_VERSION } from '../engine/engine'
import { RULES, STAT_KEYS } from '../engine/rules'
import { isProfessionId } from '../content/professions'
import type { EndingId, GameState, ProfessionId } from '../engine/types'

export const SAVE_KEY = 'nao-seja-demitido:save'
export const PREFS_KEY = 'nao-seja-demitido:prefs'
export const RECORDS_KEY = 'nao-seja-demitido:recordes'

interface SaveFile {
  version: number
  savedAt: string
  state: GameState
}

const STATUSES = new Set(['intro', 'playing', 'break', 'ended'])
const ENDINGS = new Set(['promovido', 'sobreviveu', 'demitido', 'esgotado'])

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
  if (!isProfessionId(g.professionId)) return false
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

// Melhor resultado por profissão — fica só neste aparelho e alimenta a tela de escolha.

const RANK: Record<EndingId, number> = { promovido: 4, sobreviveu: 3, esgotado: 2, demitido: 1 }

export type Records = Partial<Record<ProfessionId, EndingId>>

export function loadRecords(): Records {
  try {
    const raw = JSON.parse(storage()?.getItem(RECORDS_KEY) ?? '{}') as Record<string, unknown>
    const out: Records = {}
    for (const [k, v] of Object.entries(raw)) if (isProfessionId(k) && typeof v === 'string' && v in RANK) out[k] = v as EndingId
    return out
  } catch {
    return {}
  }
}

/** Guarda o resultado se for o melhor da profissão. Devolve os recordes atualizados. */
export function recordResult(profession: ProfessionId, ending: EndingId): Records {
  const records = loadRecords()
  const prev = records[profession]
  if (!prev || RANK[ending] > RANK[prev]) records[profession] = ending
  try {
    storage()?.setItem(RECORDS_KEY, JSON.stringify(records))
  } catch {
    /* ignora */
  }
  return records
}
