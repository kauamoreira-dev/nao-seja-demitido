// Tipos centrais do jogo. O motor (engine) e o conteúdo (content) só conversam por aqui.

export type StatKey = 'chefe' | 'cliente' | 'qualidade' | 'energia'

export type Stats = Record<StatKey, number>

export type Effects = Partial<Record<StatKey, number>>

/** Personagens são definidos no conteúdo; o motor só precisa do identificador. */
export type CharacterId = string

export type ProfessionId = 'programador' | 'garcom' | 'caixa'

/** 'chocado' aparece para o jogador como "assustado". */
export type Expression = 'neutro' | 'feliz' | 'bravo' | 'preocupado' | 'chocado' | 'cansado' | 'confiante'

/** Poses: camada de braços desenhada por cima de qualquer personagem. */
export type Pose = 'nenhuma' | 'bracos-cruzados' | 'apontando' | 'maos-na-cabeca' | 'polegar' | 'mao-no-queixo' | 'acenando' | 'celular' | 'bandeja'

/** Onde a cena acontece: define cenário, primeiro plano e posição dos personagens. */
export type Place = 'escritorio' | 'reuniao' | 'casa' | 'salao' | 'mesa' | 'cozinha' | 'caixa' | 'onibus'

/** Personagem extra ao fundo da cena (ex.: a colega observando). */
export interface Cameo {
  who: CharacterId
  expression?: Expression
  pose?: Pose
}

/** Forma de apresentação da situação na tela. */
export type SceneFormat = 'presencial' | 'chat' | 'email' | 'reuniao' | 'notificacao' | 'rh'

/** Cada partida tem dois turnos de 5 decisões, com um intervalo no meio. */
export type Part = 1 | 2

/** Condição declarativa avaliada contra o estado da partida. */
export type Condition =
  | { flag: string }
  | { notFlag: string }
  | { stat: StatKey; lt: number }
  | { stat: StatKey; gte: number }
  | { all: Condition[] }
  | { any: Condition[] }

/** Efeito agendado para acontecer quando o jogador chegar a uma situação futura. */
export interface DelayedEffect {
  atScene: number
  effects: Effects
  speaker: CharacterId
  text: string
  /** Só dispara se a condição ainda for verdadeira no momento da chegada. */
  when?: Condition
}

/** Ajuste aplicado a uma alternativa quando a condição é verdadeira (memória de escolhas). */
export interface ChoiceVariant {
  when: Condition
  /** Somado aos efeitos base. */
  effects?: Effects
  /** Substitui o texto de consequência. */
  outcome?: string
  reaction?: Expression
}

/**
 * Leitura da alternativa à luz da Engenharia de Requisitos — usada só na análise final,
 * nunca mostrada antes da escolha.
 */
export type Practice = 'boa' | 'atalho' | 'risco'

export interface Choice {
  id: string
  label: string
  effects: Effects
  outcome: string
  reaction: Expression
  practice: Practice
  /** Comentário curto exibido na análise das decisões. */
  insight: string
  setFlags?: string[]
  delayed?: DelayedEffect[]
  variants?: ChoiceVariant[]
  /** Escolha que invade o descanso (noite, fim de semana): reduz a recuperação noturna. */
  overtime?: boolean
}

export interface SceneVariant {
  when: Condition
  context?: string
  lines?: string[]
  expression?: Expression
}

export interface Concept {
  name: string
  explanation: string
}

export interface Scene {
  id: number
  /** Pose do personagem que fala (padrão: derivada da expressão). */
  pose?: Pose
  /** Coadjuvante visível ao fundo, quando fizer sentido. */
  cameo?: Cameo
  /** Lugar da cena (padrão: derivado da profissão, do formato e de quem fala). */
  place?: Place
  /** Objetos que contam a situação (ex.: 'bolo', 'melancia', 'fila-longa'). */
  props?: string[]
  /** Texto do monitor (escritório) ou do visor de preço (caixa). */
  screen?: string
  part: Part
  title: string
  format: SceneFormat
  speaker: CharacterId
  /** Horário fictício exibido no relógio da cena. */
  time: string
  /** Assunto de e-mail / título de reunião / remetente de notificação. */
  subject?: string
  context: string
  lines: string[]
  expression: Expression
  concept: Concept
  /** Variações de narrativa conforme escolhas anteriores (a primeira que bater vence). */
  variants?: SceneVariant[]
  choices: [Choice, Choice, Choice]
}

export type EndingId = 'promovido' | 'sobreviveu' | 'demitido' | 'esgotado'

export type Setting = 'escritorio' | 'restaurante' | 'mercado'

export interface EndingText {
  message: string
  shareLine: string
}

/** Tudo o que uma profissão precisa: o motor é o mesmo para todas. */
export interface ProfessionPack {
  id: ProfessionId
  name: string
  /** Frase curta da tela de escolha. */
  pitch: string
  company: string
  /** Nome curto que vai no crachá. */
  badgeCompany: string
  badgeRole: string
  promotedRole: string
  setting: Setting
  /** Protagonista: o jogador, desenhado em todas as cenas. */
  heroId: CharacterId
  bossId: CharacterId
  cast: CharacterId[]
  briefing: string
  parts: [{ name: string; teaser: string }, { name: string; teaser: string }]
  breakName: string
  /** Nome do canal de mensagens da equipe (chat). */
  chatName: string
  bossWarning: string
  lessonIntro: string
  endings: Record<EndingId, EndingText>
  scenes: Scene[]
}

export interface HistoryEntry {
  sceneId: number
  choiceId: string
  /** Variação real aplicada aos indicadores (após limites). */
  delta: Effects
}

export interface ArrivedConsequence {
  fromSceneId: number
  speaker: CharacterId
  text: string
  delta: Effects
}

export interface Outcome {
  sceneId: number
  choiceId: string
  text: string
  reaction: Expression
  delta: Effects
  /** Avisos do sistema (cansaço, etc.). */
  notes: string[]
}

export type Status = 'intro' | 'playing' | 'break' | 'ended'

export interface GameState {
  version: number
  professionId: ProfessionId
  status: Status
  /** Índice 0..24 da situação atual. */
  sceneIndex: number
  /** 'choosing' = aguardando decisão; 'outcome' = mostrando consequência. */
  phase: 'choosing' | 'outcome'
  stats: Stats
  flags: string[]
  history: HistoryEntry[]
  pending: (DelayedEffect & { fromSceneId: number })[]
  /** Consequências que chegaram ao entrar na situação atual. */
  arrivals: ArrivedConsequence[]
  outcome: Outcome | null
  /** Quantas escolhas de hora extra no turno atual. */
  overtimeToday: number
  /** Resumo do último intervalo. */
  lastBreak: { part: Part; recovered: number; pressure: Effects; statsAtClose: Stats } | null
  ending: EndingId | null
  /** Motivo de um final antecipado. */
  endReason: string | null
  /** Menor confiança do chefe atingida (estatística). */
  lowestChefe: number
  playerName: string
}
