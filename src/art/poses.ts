import type { Expression, Pose } from '../engine/types'

/** Pose padrão para cada expressão, quando a cena não define uma. */
export const POSE_FOR: Record<Expression, Pose> = {
  neutro: 'nenhuma',
  feliz: 'acenando',
  bravo: 'bracos-cruzados',
  preocupado: 'mao-no-queixo',
  chocado: 'maos-na-cabeca',
  cansado: 'nenhuma',
  confiante: 'polegar',
}
