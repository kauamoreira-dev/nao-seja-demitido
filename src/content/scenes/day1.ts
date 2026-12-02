import type { Scene } from '../../engine/types'

// SEGUNDA-FEIRA — O primeiro dia
// Conceitos: identificação de stakeholders, elicitação e levantamento de requisitos.

export const DAY1: Scene[] = [
  {
    id: 1,
    day: 1,
    title: 'Seu primeiro projeto',
    format: 'presencial',
    speaker: 'roberto',
    time: '09:04',
    expression: 'neutro',
    context: 'Você mal achou a sua mesa e o Roberto já está de pé ao lado dela, segurando um café e uma pasta.',
    lines: [
      'Bem-vindo à Sinergia! Sem tempo pra integração, a gente aprende fazendo.',
      'Seu projeto: o PãoJá, um app de delivery pra padaria do Marcelo. Ele é… criativo.',
      'Isso não fica pronto até sexta?',
    ],
    concept: {
      name: 'Identificação de stakeholders',
      explanation:
        'Antes de construir qualquer coisa, é preciso saber quem usa, quem paga e quem decide. Essas pessoas são os stakeholders — e cada uma quer uma coisa diferente.',
    },
    choices: [
      {
        id: 'a',
        label: 'Perguntar quem vai usar o app, quem decide e quem paga.',
        effects: { chefe: -3, qualidade: 8, energia: -4 },
        outcome:
          'Roberto bufa, mas responde: o Marcelo decide, a sócia dele, Dona Cida, opina em tudo, os entregadores usam o app o dia inteiro e os clientes só querem pão quente. Você anota tudo.',
        reaction: 'preocupado',
        practice: 'boa',
        insight: 'Mapear stakeholders logo no início evita descobrir no fim que alguém importante foi esquecido.',
        setFlags: ['mapeou-stakeholders'],
      },
      {
        id: 'b',
        label: 'Abrir o editor e começar a programar agora mesmo.',
        effects: { chefe: 8, qualidade: -8, energia: -6 },
        outcome:
          'Roberto sorri: "Gostei da atitude!" Em uma hora você tem uma tela de login linda. Só não sabe ainda para que serve o resto do app.',
        reaction: 'feliz',
        practice: 'atalho',
        insight: 'Começar a construir sem entender o problema agrada no começo, mas costuma gerar retrabalho.',
        setFlags: ['comecou-sem-entender'],
      },
      {
        id: 'c',
        label: 'Pedir à Júlia um resumo do projeto antes de qualquer coisa.',
        effects: { qualidade: 5, energia: -2 },
        outcome:
          'Júlia gira a cadeira: "Pergunta boa. O Marcelo já trocou de ideia três vezes só no contrato." Ela te passa as anotações da venda. Vocês começam bem.',
        reaction: 'neutro',
        practice: 'boa',
        insight: 'Colegas experientes são fontes de informação valiosas — e também são stakeholders.',
        setFlags: ['aliada-julia'],
      },
    ],
  },
  {
    id: 2,
    day: 1,
    title: 'O pedido confuso',
    format: 'email',
    speaker: 'marcelo',
    time: '10:31',
    subject: 'URGENTE!!! ideia do app (ler tudo)',
    expression: 'feliz',
    context: 'Chega o primeiro e-mail do cliente. Tem três pontos de exclamação no assunto e nenhum ponto final no corpo.',
    lines: [
      'Bom dia!!! Então, o app é tipo um Uber, mas de pão',
      'Simples, sabe? Mas completo. Com aquela coisa que pisca quando o pão sai do forno',
      'Ah e tem que funcionar sem internet também. Abraço, Marcelo',
    ],
    variants: [
      {
        when: { flag: 'comecou-sem-entender' },
        context:
          'Você já escreveu 200 linhas de código. Aí chega o primeiro e-mail do cliente. Ele não parece descrever o app que você começou.',
      },
    ],
    concept: {
      name: 'Elicitação de requisitos',
      explanation:
        'Clientes raramente sabem explicar o que precisam. Elicitar é fazer as perguntas certas para transformar "uma coisa que pisca" em algo que dá pra construir.',
    },
    choices: [
      {
        id: 'a',
        label: 'Responder com três perguntas objetivas sobre o que ele precisa.',
        effects: { cliente: 4, qualidade: 7, energia: -4 },
        outcome:
          'Marcelo responde em 4 minutos. Descobre-se que "a coisa que pisca" é um aviso de "fornada saindo", e que "sem internet" na verdade era "rápido".',
        reaction: 'feliz',
        practice: 'boa',
        insight: 'Perguntas objetivas transformam pedidos vagos em requisitos verificáveis.',
        setFlags: ['perguntas-claras'],
      },
      {
        id: 'b',
        label: 'Interpretar sozinho e fazer o que parecer melhor.',
        effects: { chefe: 3, cliente: -3, qualidade: -6, energia: -3 },
        outcome:
          'Você decide que "pisca" significa uma animação de neon no app inteiro. O Roberto acha moderno. Ninguém perguntou ao Marcelo.',
        reaction: 'feliz',
        practice: 'risco',
        insight: 'Suposições não confirmadas são requisitos inventados — e o cliente vai notar.',
        setFlags: ['suposicoes'],
        variants: [
          {
            when: { flag: 'comecou-sem-entender' },
            effects: { qualidade: -3 },
            outcome:
              'Você tenta encaixar o e-mail no código que já escreveu. O "Uber de pão" vira um formulário de login com uma animação de neon. Nada combina com nada.',
          },
        ],
      },
      {
        id: 'c',
        label: 'Marcar uma ligação de 15 minutos com ele.',
        effects: { chefe: -2, cliente: 6, qualidade: 5, energia: -6 },
        outcome:
          'A ligação dura 47 minutos. Você ouve a história da padaria desde 1987, mas sai com uma lista clara do que importa. O Roberto pergunta por que você estava "no telefone de novo".',
        reaction: 'feliz',
        practice: 'boa',
        insight: 'Conversa ao vivo esclarece rápido, mas consome tempo — vale para dúvidas grandes.',
        setFlags: ['ligacao'],
      },
    ],
  },
  {
    id: 3,
    day: 1,
    title: 'A reunião com o cliente',
    format: 'reuniao',
    speaker: 'marcelo',
    time: '14:00',
    subject: 'Alinhamento PãoJá — Sala Sinergia 3',
    expression: 'feliz',
    context: 'Marcelo chega com farinha na camisa e um pão de queijo para cada pessoa. A reunião está marcada para durar 30 minutos.',
    lines: [
      'Olha, eu sei exatamente o que eu quero.',
      'É exatamente isso que vocês mostraram na proposta… mas diferente.',
      'Mais moderno. Mais "padaria". Vocês entendem.',
    ],
    variants: [
      {
        when: { flag: 'perguntas-claras' },
        lines: [
          'Gostei das suas perguntas no e-mail, viu? Me fizeram pensar.',
          'É exatamente isso que eu quero… mas diferente.',
          'Vamos resolver o resto aqui mesmo?',
        ],
      },
    ],
    concept: {
      name: 'Técnicas de elicitação',
      explanation:
        'Entrevista com roteiro, escuta ativa e protótipos são formas diferentes de descobrir requisitos. Cada técnica revela coisas que as outras não mostram.',
    },
    choices: [
      {
        id: 'a',
        label: 'Conduzir com roteiro: o que o cliente da padaria precisa fazer no app?',
        effects: { cliente: 4, qualidade: 8, energia: -6 },
        outcome:
          'Você guia a conversa por tarefas: escolher pão, pagar, acompanhar entrega. Em 30 minutos você tem o fluxo principal. Marcelo: "Nossa, é bem isso".',
        reaction: 'feliz',
        practice: 'boa',
        insight: 'Pensar em tarefas do usuário (casos de uso) organiza a conversa e o sistema.',
        setFlags: ['entrevista-estruturada'],
      },
      {
        id: 'b',
        label: 'Deixar ele falar tudo e anotar cada detalhe.',
        effects: { cliente: 8, qualidade: 2, energia: -10 },
        outcome:
          'Duas horas depois, você tem 11 páginas de anotações, incluindo a receita do sonho de creme. Marcelo sai encantado. Você sai exausto.',
        reaction: 'feliz',
        practice: 'atalho',
        insight: 'Ouvir constrói confiança, mas sem foco a quantidade de informação não vira clareza.',
        setFlags: ['ouviu-tudo'],
      },
      {
        id: 'c',
        label: 'Desenhar um rascunho das telas no papel e mostrar pra ele.',
        effects: { chefe: 2, cliente: 6, qualidade: 6, energia: -8 },
        outcome:
          'Marcelo pega a caneta e risca metade do desenho. "AH! Agora eu sei o que eu quero!" Pela primeira vez, ele aponta em vez de explicar.',
        reaction: 'chocado',
        practice: 'boa',
        insight: 'Protótipos simples fazem o cliente reagir a algo concreto — muito mais fácil que imaginar.',
        setFlags: ['prototipo'],
      },
    ],
  },
  {
    id: 4,
    day: 1,
    title: 'O orçamento limitado',
    format: 'chat',
    speaker: 'roberto',
    time: '16:12',
    expression: 'preocupado',
    context: 'Uma mensagem aparece no Papo Interno, o chat da empresa.',
    lines: [
      'Notícia: o Marcelo só pode pagar metade do orçamento.',
      'Mas o escopo continua o mesmo, né?',
      'Me fala até as 17h.',
    ],
    concept: {
      name: 'Restrições e escopo',
      explanation:
        'Orçamento, prazo e equipe limitam o que pode ser construído. Requisitos precisam caber dentro dessas restrições — ou alguém precisa decidir o que fica de fora.',
    },
    choices: [
      {
        id: 'a',
        label: 'Propor uma primeira versão só com o essencial.',
        effects: { chefe: 2, cliente: -3, qualidade: 6, energia: -2 },
        outcome:
          'Você lista o mínimo que resolve o problema: pedir pão, pagar e receber. Marcelo resmunga que queria "o pacote completo", mas aceita.',
        reaction: 'neutro',
        practice: 'boa',
        insight: 'Um produto mínimo viável entrega valor cedo e cabe no orçamento.',
        setFlags: ['mvp'],
      },
      {
        id: 'b',
        label: 'Aceitar o mesmo escopo e "dar um jeito".',
        effects: { chefe: 8, cliente: 5, qualidade: -5, energia: -6 },
        outcome:
          'Roberto manda um polegar para cima. Marcelo manda um áudio de 3 minutos agradecendo. Ninguém pergunta como você vai fazer o dobro com a metade.',
        reaction: 'feliz',
        practice: 'risco',
        insight: 'Aceitar escopo maior que o orçamento só adia o problema para o fim do projeto.',
        setFlags: ['escopo-inflado'],
        delayed: [
          {
            atScene: 13,
            effects: { energia: -8, qualidade: -4 },
            speaker: 'roberto',
            text: 'Lembra que você ia "dar um jeito" no orçamento? O jeito chegou: tudo atrasou de uma vez.',
          },
        ],
      },
      {
        id: 'c',
        label: 'Montar duas opções de preço e prazo para o cliente escolher.',
        effects: { chefe: -2, cliente: 5, qualidade: 4, energia: -4 },
        outcome:
          'Marcelo adora poder escolher e fica com a opção menor. Roberto só pergunta: "Desde quando você fala direto com o cliente sobre preço?"',
        reaction: 'preocupado',
        practice: 'boa',
        insight: 'Mostrar alternativas com custo claro deixa a decisão com quem tem o poder de decidir.',
        setFlags: ['opcoes-transparentes'],
      },
    ],
  },
  {
    id: 5,
    day: 1,
    title: 'A promessa ao chefe',
    format: 'presencial',
    speaker: 'roberto',
    time: '17:46',
    expression: 'neutro',
    context: 'Você está desligando o computador quando sente a presença do Roberto atrás da sua cadeira.',
    lines: [
      'Primeiro dia, hein? Gostei.',
      'Só uma coisinha antes de você ir.',
      'Isso não fica pronto até sexta?',
    ],
    variants: [
      {
        when: { flag: 'comecou-sem-entender' },
        lines: ['Vi a tela de login. Bonita! Já tá quase, né?', 'Isso não fica pronto até sexta?'],
        expression: 'feliz',
      },
    ],
    concept: {
      name: 'Estimativa e compromisso',
      explanation:
        'Prometer prazo sem estimar é apostar. Uma boa estimativa considera o que se sabe — e o que ainda não se sabe — antes de virar compromisso.',
    },
    choices: [
      {
        id: 'a',
        label: '"Fica sim! Pode contar comigo."',
        effects: { chefe: 12, energia: -2 },
        outcome:
          'Roberto dá dois tapinhas no seu ombro e anuncia no corredor: "Sexta tá entregue!" Agora todo mundo sabe.',
        reaction: 'feliz',
        practice: 'risco',
        insight: 'Promessas sem estimativa agradam hoje e cobram juros depois.',
        setFlags: ['promessa-sexta'],
      },
      {
        id: 'b',
        label: '"O essencial fica. O resto entra numa segunda entrega."',
        effects: { chefe: -4, qualidade: 6, energia: -2 },
        outcome: 'Roberto franze a testa: "Segunda entrega…" Mas anota. Você vai embora com um compromisso que consegue cumprir.',
        reaction: 'preocupado',
        practice: 'boa',
        insight: 'Dividir a entrega em partes torna o compromisso realista e negociável.',
        setFlags: ['promessa-realista'],
      },
      {
        id: 'c',
        label: '"Te respondo amanhã cedo, depois de estimar com a Júlia."',
        effects: { chefe: -6, qualidade: 4, energia: -3 },
        outcome: 'Roberto solta um "tá bom…" que claramente significa "não tá bom". Mas amanhã você terá números de verdade.',
        reaction: 'bravo',
        practice: 'boa',
        insight: 'Pedir tempo para estimar irrita no momento, mas gera confiança quando o número se confirma.',
        setFlags: ['estimou'],
        delayed: [
          {
            atScene: 9,
            effects: { chefe: 7 },
            speaker: 'roberto',
            text: 'Aquela estimativa que você fez com a Júlia? Tá batendo certinho. O Roberto mostrou pro diretor.',
          },
        ],
      },
    ],
  },
]
