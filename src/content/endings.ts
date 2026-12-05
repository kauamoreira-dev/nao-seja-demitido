import type { EndingId } from '../engine/types'

/** Parte comum dos finais. Mensagens e frases de compartilhamento ficam em cada profissão. */
export interface EndingContent {
  id: EndingId
  title: string
  /** Texto do carimbo no crachá. */
  stamp: string
  tone: 'vitoria' | 'neutro' | 'derrota'
  criteria: string
}

export const ENDINGS: Record<EndingId, EndingContent> = {
  promovido: {
    id: 'promovido',
    title: 'Promovido',
    stamp: 'PROMOVIDO',
    tone: 'vitoria',
    criteria: 'Desempenho de 72 ou mais, chefe com 66 ou mais de confiança e energia acima de 25.',
  },
  sobreviveu: {
    id: 'sobreviveu',
    title: 'Sobreviveu',
    stamp: 'SOBREVIVEU',
    tone: 'neutro',
    criteria: 'Chegou ao fim do expediente com o emprego, mas sem impressionar o bastante para a promoção.',
  },
  demitido: {
    id: 'demitido',
    title: 'Demitido',
    stamp: 'DEMITIDO',
    tone: 'derrota',
    criteria: 'Chefe abaixo de 42 ou desempenho abaixo de 52 no fim, ou algum indicador de trabalho despencou no meio do caminho.',
  },
  esgotado: {
    id: 'esgotado',
    title: 'Esgotado',
    stamp: 'ESGOTADO',
    tone: 'derrota',
    criteria: 'A energia chegou a zero no meio do caminho ou terminou abaixo de 12.',
  },
}

export const ENDING_ORDER: EndingId[] = ['promovido', 'sobreviveu', 'demitido', 'esgotado']
