import type { Scene } from '../../engine/types'
import { DAY1 } from './day1'
import { DAY2 } from './day2'
import { DAY3 } from './day3'
import { DAY4 } from './day4'
import { DAY5 } from './day5'

export const SCENES: Scene[] = [...DAY1, ...DAY2, ...DAY3, ...DAY4, ...DAY5]

export const DAY_NAMES = ['Segunda-feira', 'Terça-feira', 'Quarta-feira', 'Quinta-feira', 'Sexta-feira'] as const

export const DAY_THEMES = [
  { title: 'O primeiro dia', teaser: 'Crachá novo, projeto novo, cliente novo. O que pode dar errado?' },
  { title: 'O cliente complicado', teaser: 'O Marcelo traz uma convidada. E ela tem opiniões.' },
  { title: 'Tudo mudou', teaser: 'Dizem que quarta é o dia em que os clientes mudam de ideia.' },
  { title: 'O projeto deu ruim', teaser: 'O app encontra usuários de verdade. Que os testes estejam com você.' },
  { title: 'A reunião decisiva', teaser: 'A demo, o cliente, o chefe e a Patrícia. Tudo no mesmo dia.' },
] as const
