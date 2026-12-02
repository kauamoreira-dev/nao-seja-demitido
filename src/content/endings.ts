import type { EndingId } from '../engine/types'

export interface EndingContent {
  id: EndingId
  title: string
  /** Frase curta do carimbo / selo. */
  stamp: string
  tone: 'vitoria' | 'neutro' | 'derrota'
  message: string
  criteria: string
  shareLine: string
}

export const ENDINGS: Record<EndingId, EndingContent> = {
  'funcionario-do-mes': {
    id: 'funcionario-do-mes',
    title: 'Funcionário do mês',
    stamp: 'DO MÊS',
    tone: 'vitoria',
    message:
      'Sua foto vai para o quadro da copa, ao lado da máquina de café. O Marcelo mandou uma cesta de pães com um cartão escrito "VOCÊ ENTENDEU O QUE EU QUERIA (mesmo eu não sabendo)". O Roberto não perguntou nada sobre sexta. Ainda.',
    criteria: 'Desempenho geral de 80 ou mais, nenhum indicador de trabalho abaixo de 72 e energia acima de 40.',
    shareLine: 'Virei FUNCIONÁRIO DO MÊS na primeira semana.',
  },
  promovido: {
    id: 'promovido',
    title: 'Promovido',
    stamp: 'PROMOVIDO',
    tone: 'vitoria',
    message:
      'Na sexta às 17h58, o Roberto aparece com um crachá novo: "Analista de Requisitos". Ele diz que é "pra ninguém mais começar projeto sem perguntar nada". Você é a pessoa que pergunta. E isso agora é um cargo.',
    criteria: 'Desempenho geral de 70 ou mais, confiança do chefe acima de 68 e energia acima de 25.',
    shareLine: 'Fui PROMOVIDO na primeira semana.',
  },
  efetivado: {
    id: 'efetivado',
    title: 'Efetivado',
    stamp: 'EFETIVADO',
    tone: 'neutro',
    message:
      'A Patrícia fecha a pasta e diz: "Bem-vindo de verdade!" Não teve confete, mas teve um contrato. O PãoJá funciona, o Marcelo está satisfeito e você tem uma segunda-feira garantida.',
    criteria: 'Desempenho geral de 58 ou mais e confiança do chefe acima de 52.',
    shareLine: 'Fui EFETIVADO. Sobrevivi à primeira semana.',
  },
  'ultima-chance': {
    id: 'ultima-chance',
    title: 'Última chance',
    stamp: 'EM OBSERVAÇÃO',
    tone: 'neutro',
    message:
      'Você sobreviveu. Por pouco. A Patrícia sorri e anuncia: "Vamos estender seu período de experiência!" O Roberto, ao fundo, levanta um dedo: "Uma semana. UMA."',
    criteria: 'Terminou a semana com o chefe entre 40 e 52 de confiança ou desempenho entre 48 e 58.',
    shareLine: 'Fiquei na ÚLTIMA CHANCE. Por um fio.',
  },
  demitido: {
    id: 'demitido',
    title: 'Demitido',
    stamp: 'DEMITIDO',
    tone: 'derrota',
    message:
      'A Patrícia sorri, como sempre. Ao lado dela, uma caixa de papelão com o seu nome escrito à mão. Ela já tinha separado o grampeador. "Foi uma conversinha rápida, né?"',
    criteria: 'Confiança do chefe abaixo de 40 ou desempenho abaixo de 48 no fim — ou um indicador de trabalho despencou durante a semana.',
    shareLine: 'Fui DEMITIDO antes da sexta.',
  },
  esgotado: {
    id: 'esgotado',
    title: 'Esgotado',
    stamp: 'ESGOTADO',
    tone: 'derrota',
    message:
      'Você dormiu em cima do teclado e acordou com a marca do "Enter" na bochecha. O médico receitou duas semanas de descanso. O PãoJá pode esperar. Você não deveria ter esperado tanto.',
    criteria: 'Energia chegou a zero durante a semana ou terminou abaixo de 12.',
    shareLine: 'Terminei ESGOTADO. Nenhum emprego vale isso.',
  },
}

export const ENDING_ORDER: EndingId[] = [
  'funcionario-do-mes',
  'promovido',
  'efetivado',
  'ultima-chance',
  'demitido',
  'esgotado',
]
