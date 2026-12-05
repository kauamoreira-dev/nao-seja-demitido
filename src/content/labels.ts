import type { StatKey } from '../engine/types'

export const STAT_LABEL: Record<StatKey, string> = {
  chefe: 'Chefe',
  cliente: 'Cliente',
  qualidade: 'Qualidade',
  energia: 'Energia',
}

export const STAT_LONG: Record<StatKey, string> = {
  chefe: 'Confiança do chefe',
  cliente: 'Satisfação do cliente',
  qualidade: 'Qualidade do trabalho',
  energia: 'Sua energia',
}
