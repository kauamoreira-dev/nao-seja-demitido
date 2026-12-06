import type { ProfessionId, ProfessionPack } from '../../engine/types'
import { CAIXA_SCENES } from './caixa.scenes'
import { GARCOM_SCENES } from './garcom.scenes'
import { PROGRAMADOR_SCENES } from './programador.scenes'

// Cada profissão é um pacote de conteúdo. O motor do jogo é o mesmo para todas.

const programador: ProfessionPack = {
  id: 'programador',
  name: 'Programador',
  pitch: 'Um cliente que muda de ideia, um chefe com pressa e um app de padaria para entregar.',
  company: 'Sinergia Digital S.A.',
  badgeCompany: 'SINERGIA DIGITAL',
  badgeRole: 'Dev novato(a)',
  promotedRole: 'Analista de Requisitos',
  setting: 'escritorio',
  heroId: 'heroi-programador',
  bossId: 'roberto',
  cast: ['roberto', 'marcelo', 'julia'],
  briefing:
    'Seu projeto: o PãoJá, app de delivery da padaria do Marcelo. O Roberto quer pronto até sexta. O Marcelo ainda não sabe o que quer.',
  parts: [
    { name: 'Começo do projeto', teaser: 'Primeiro, entender o que o cliente quer. Boa sorte com isso.' },
    { name: 'Semana da entrega', teaser: 'Agora o app encontra a vida real: mudanças, bugs e a demonstração.' },
  ],
  breakName: 'Fim de semana',
  chatName: 'Papo Interno',
  bossWarning: 'O Roberto comentou com o RH que a confiança dele em você está baixa.',
  lessonIntro:
    'Tudo o que você viveu tem nome: Engenharia de Requisitos, a arte de descobrir, combinar e conferir o que um sistema precisa fazer antes de construí-lo.',
  endings: {
    promovido: {
      message:
        'Na sexta às 17h58, o Roberto aparece com um crachá novo: "Analista de Requisitos". Ele diz que é "pra ninguém mais começar projeto sem perguntar nada". Você é a pessoa que pergunta. E isso agora é um cargo.',
      shareLine: 'Fui PROMOVIDO como programador.',
    },
    sobreviveu: {
      message:
        'O PãoJá está no ar, com uns remendos. O Roberto resmunga "dá pro gasto" e te entrega o próximo projeto: um app de oficina mecânica. O cliente se chama Marcelo. Outro Marcelo.',
      shareLine: 'SOBREVIVI à semana como programador.',
    },
    demitido: {
      message:
        'A Patrícia, do RH, sorri como sempre. Ao lado dela, uma caixa de papelão com o seu nome escrito à mão. Ela já tinha separado o grampeador. "Foi uma conversinha rápida, né?"',
      shareLine: 'Fui DEMITIDO como programador.',
    },
    esgotado: {
      message:
        'Você dormiu em cima do teclado e acordou com a marca do "Enter" na bochecha. O médico receitou duas semanas de descanso. O PãoJá pode esperar. Você não deveria ter esperado tanto.',
      shareLine: 'Terminei ESGOTADO como programador.',
    },
  },
  scenes: PROGRAMADOR_SCENES,
}

const garcom: ProfessionPack = {
  id: 'garcom',
  name: 'Garçom',
  pitch: 'Sábado lotado, cozinha atrasada e um cliente que pede "o de sempre".',
  company: 'Cantina da Dona Lurdes',
  badgeCompany: 'CANTINA DA LURDES',
  badgeRole: 'Garçom/garçonete',
  promotedRole: 'Chefe de salão',
  setting: 'restaurante',
  heroId: 'heroi-garcom',
  bossId: 'lurdes',
  cast: ['lurdes', 'arnaldo', 'tiao'],
  briefing:
    'Primeiro sábado na cantina mais tradicional do bairro. Almoço cheio, jantar lotado e a Dona Lurdes de olho em cada mesa.',
  parts: [
    { name: 'Almoço de sábado', teaser: 'Mesas cheias, cozinha quente e o Seu Arnaldo já sentado na mesa 7.' },
    { name: 'Jantar lotado', teaser: 'O salão enche de novo. Desta vez, com aniversário e maquininha teimosa.' },
  ],
  breakName: 'Intervalo entre turnos',
  chatName: 'Grupo da Cantina',
  bossWarning: 'A Dona Lurdes foi vista anotando seu nome no caderno. Do lado das reclamações.',
  lessonIntro:
    'Atender bem é entender o que o cliente quer, combinar com quem vai fazer e conferir antes de entregar. Isso vale para um prato de comida e para qualquer projeto.',
  endings: {
    promovido: {
      message:
        'Dona Lurdes tira o avental, dobra com cuidado e te entrega: "A partir de semana que vem, o salão é seu." O Tião aumenta o pagode em sua homenagem.',
      shareLine: 'Fui PROMOVIDO a chefe de salão.',
    },
    sobreviveu: {
      message:
        'Teve prato errado, teve correria, mas o salão fechou de pé. Dona Lurdes te entrega o pagamento do dia e um potinho de lasanha. "Sábado que vem, mesma hora."',
      shareLine: 'SOBREVIVI ao sábado como garçom.',
    },
    demitido: {
      message:
        'Dona Lurdes pega seu avental de volta, com carinho e firmeza. "Não é pessoal, é que mesa parada é dinheiro parado." O Seu Arnaldo acena da mesa 7, sem saber de nada.',
      shareLine: 'Fui DEMITIDO como garçom.',
    },
    esgotado: {
      message:
        'Você sentou "só um minutinho" numa cadeira da cozinha e acordou com o Tião te cobrindo com um pano de prato. Suas pernas entraram de férias sem avisar.',
      shareLine: 'Terminei ESGOTADO como garçom.',
    },
  },
  scenes: GARCOM_SCENES,
}

const caixa: ProfessionPack = {
  id: 'caixa',
  name: 'Operador de caixa',
  pitch: 'Fila até o açougue, sistema travando e uma melancia sem código de barras.',
  company: 'Supermercado Preço Bom',
  badgeCompany: 'PREÇO BOM',
  badgeRole: 'Operador(a) de caixa',
  promotedRole: 'Fiscal de caixa',
  setting: 'mercado',
  heroId: 'heroi-caixa',
  bossId: 'wesley',
  cast: ['wesley', 'neide', 'bia'],
  briefing:
    'Primeiro dia no caixa 4 do maior mercado do bairro. O Wesley cronometra, a Dona Neide aparece três vezes e a fila não para nunca.',
  parts: [
    { name: 'Manhã "tranquila"', teaser: 'A loja acabou de abrir. A fila ainda não sabe disso.' },
    { name: 'Hora do rush', teaser: 'Fim de tarde: todo mundo saiu do trabalho e decidiu fazer compras ao mesmo tempo.' },
  ],
  breakName: 'Intervalo do café',
  chatName: 'Rádio da loja',
  bossWarning: 'O Wesley parou de cronometrar você e começou a anotar. Isso nunca é bom.',
  lessonIntro:
    'Conferir na fonte, registrar o que aconteceu e pedir ajuda na hora certa. Em qualquer trabalho, é isso que separa a correria do controle.',
  endings: {
    promovido: {
      message:
        'Wesley entrega um colete novo, com "FISCAL" bordado. "Você confere tudo e ainda é rápido. Quero você cuidando dos caixas." A Bia aplaude do caixa 3.',
      shareLine: 'Fui PROMOVIDO a fiscal de caixa.',
    },
    sobreviveu: {
      message:
        'O caixa fechou quase certinho, a fila andou e a Dona Neide vai voltar amanhã. O Wesley carimba sua folha de ponto: "Amanhã, 7h55. Caixa 4."',
      shareLine: 'SOBREVIVI ao primeiro dia no caixa.',
    },
    demitido: {
      message:
        'Wesley pede seu crachá de volta, falando baixinho no fone: "…sim, já estou resolvendo." A Bia te dá um pacote de bolacha de despedida.',
      shareLine: 'Fui DEMITIDO do caixa.',
    },
    esgotado: {
      message:
        'Você passou o mesmo pacote de arroz quatro vezes, depois apoiou a cabeça na balança e dormiu. A balança marcou 4,7 kg de cansaço.',
      shareLine: 'Terminei ESGOTADO no caixa.',
    },
  },
  scenes: CAIXA_SCENES,
}

export const PROFESSIONS: ProfessionPack[] = [programador, garcom, caixa]

const BY_ID: Record<ProfessionId, ProfessionPack> = { programador, garcom, caixa }

export const PROFESSION_IDS = Object.keys(BY_ID) as ProfessionId[]

export function getProfession(id: ProfessionId): ProfessionPack {
  return BY_ID[id] ?? programador
}

export const isProfessionId = (x: unknown): x is ProfessionId => typeof x === 'string' && x in BY_ID
