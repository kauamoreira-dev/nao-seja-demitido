import type { Scene } from '../../engine/types'

// QUARTA-FEIRA — Tudo mudou
// Conceitos: gerenciamento de mudanças, negociação e análise de impacto.

export const DAY3: Scene[] = [
  {
    id: 11,
    day: 3,
    title: 'O cliente mudou de ideia',
    format: 'email',
    speaker: 'marcelo',
    time: '08:55',
    subject: 'mudança pequena (eu acho)',
    expression: 'feliz',
    context: 'O e-mail chegou às 6h da manhã. O Marcelo acorda junto com os pães.',
    lines: [
      'Pensei melhor essa noite',
      'Em vez de delivery, que tal ASSINATURA de pão? O cliente paga por mês e recebe todo dia',
      'É uma mudança pequena né? É só trocar o botão',
    ],
    concept: {
      name: 'Gerenciamento de mudanças',
      explanation:
        'Mudanças são normais — o problema é aceitá-las sem entender o impacto. Toda mudança tem custo em prazo, dinheiro ou qualidade, e alguém precisa decidir conscientemente.',
    },
    choices: [
      {
        id: 'a',
        label: 'Analisar o impacto e mostrar o custo e o prazo da mudança.',
        effects: { cliente: -2, qualidade: 6, energia: -6 },
        outcome:
          'Você mostra que "trocar o botão" muda pagamento, cadastro e entregas. Marcelo fica surpreso: "Tudo isso?" Ele decide que a assinatura vem na versão 2.',
        reaction: 'chocado',
        practice: 'boa',
        insight: 'Análise de impacto transforma "é só um botão" em uma decisão informada.',
        setFlags: ['analisou-impacto'],
        variants: [
          {
            when: { flag: 'documentou' },
            effects: { cliente: 5 },
            outcome:
              'Você abre o documento que ele aprovou ontem e mostra o que muda. Marcelo ri sem graça: "É, eu aprovei isso mesmo…" A assinatura vai para a versão 2, sem briga.',
            reaction: 'feliz',
          },
        ],
      },
      {
        id: 'b',
        label: 'Aceitar na hora. O cliente sempre tem razão.',
        effects: { cliente: 8, qualidade: -8, energia: -8 },
        outcome: 'Marcelo manda "VOCÊ É O MELHOR!!!". Você começa a reescrever pagamento, cadastro e entregas. Não era só o botão.',
        reaction: 'feliz',
        practice: 'risco',
        insight: 'Aceitar mudanças sem análise faz o projeto mudar de rumo sem ninguém perceber o custo.',
        setFlags: ['mudanca-sem-analise'],
      },
      {
        id: 'c',
        label: 'Recusar: o combinado foi delivery.',
        effects: { chefe: 2, cliente: -10, energia: 2 },
        outcome: 'Marcelo responde só com "ok." — com ponto final. Quem conhece o Marcelo sabe que isso é grave.',
        reaction: 'bravo',
        practice: 'atalho',
        insight: 'Recusar sem conversar protege o escopo, mas desgasta a relação.',
        variants: [
          {
            when: { flag: 'documentou' },
            effects: { cliente: 6 },
            outcome:
              'Você recusa educadamente, citando o documento aprovado. Marcelo fica chateado, mas reconhece: "Combinado é combinado."',
            reaction: 'neutro',
          },
        ],
      },
    ],
  },
  {
    id: 12,
    day: 3,
    title: 'A mensagem fora do expediente',
    format: 'notificacao',
    speaker: 'roberto',
    time: '22:47',
    subject: 'Roberto (Papo Interno)',
    expression: 'neutro',
    context: 'Quarta, quase onze da noite. Você está de pijama, no sofá. O celular vibra.',
    lines: ['Tá acordado?', 'Rapidinho: dá pra subir aquela tela hoje ainda?', 'Seria ótimo pro diretor ver amanhã cedo.'],
    concept: {
      name: 'Acordos de comunicação',
      explanation:
        'Projetos saudáveis definem canais e horários de comunicação. Urgência real é rara; quando tudo é urgente, nada é planejado.',
    },
    choices: [
      {
        id: 'a',
        label: 'Não responder agora. Amanhã cedo, resolver primeiro isso.',
        effects: { chefe: -4, energia: 6 },
        outcome: 'Você dorme. Às 9h em ponto a tela está no ar. Roberto comenta: "Achei que você ia ver ontem." O diretor só abriu o link às 11h.',
        reaction: 'preocupado',
        practice: 'boa',
        insight: 'Respeitar o próprio descanso e entregar cedo no dia seguinte costuma atender a necessidade real.',
        setFlags: ['respeitou-limite'],
      },
      {
        id: 'b',
        label: 'Abrir o notebook e trabalhar até resolver.',
        effects: { chefe: 8, qualidade: -4, energia: -18 },
        outcome: 'Às 2h14 a tela está no ar, com dois erros que você só vai ver de manhã. Roberto manda um "top" às 6h. Agora ele sabe que você responde de madrugada.',
        reaction: 'feliz',
        practice: 'risco',
        insight: 'Trabalho na madrugada costuma sair com mais erros e ensina a todos que isso é normal.',
        setFlags: ['madrugada'],
        overtime: true,
        delayed: [
          {
            atScene: 14,
            effects: { energia: -7 },
            speaker: 'roberto',
            text: 'Desde a madrugada de quarta, o Roberto manda mensagem toda noite. "Já que você tá acordado…"',
          },
        ],
      },
      {
        id: 'c',
        label: 'Responder curto: "Vi agora. Amanhã às 9h eu resolvo."',
        effects: { chefe: 1, energia: -2 },
        outcome: 'Roberto responde "fechado". Dois minutos de celular, uma noite inteira de sono. Ele parece ter entendido o recado.',
        reaction: 'neutro',
        practice: 'boa',
        insight: 'Uma resposta curta com prazo claro alinha expectativas sem abrir mão do descanso.',
        setFlags: ['limite-educado'],
      },
    ],
  },
  {
    id: 13,
    day: 3,
    title: 'O prazo impossível',
    format: 'reuniao',
    speaker: 'roberto',
    time: '10:15',
    subject: 'Reunião de emergência (de novo)',
    expression: 'bravo',
    context: 'A reunião de emergência é a terceira da semana. Roberto fecha a porta.',
    lines: [
      'O Marcelo ligou pro diretor.',
      'Ele quer a assinatura de pão também. Até sexta.',
      'Isso não fica pronto até sexta? Eu disse que ficava.',
    ],
    variants: [
      {
        when: { flag: 'analisou-impacto' },
        lines: [
          'O Marcelo ligou pro diretor. Ele leu a sua análise de impacto…',
          '…e agora quer a assinatura numa versão "mini". Até sexta.',
          'Dá pra fazer algo assim?',
        ],
        expression: 'preocupado',
      },
    ],
    concept: {
      name: 'Negociação de escopo e prazo',
      explanation:
        'Prazo, escopo e qualidade estão ligados: se um aumenta, algo precisa ceder. Negociar é mostrar essas trocas e deixar a escolha explícita.',
    },
    choices: [
      {
        id: 'a',
        label: 'Negociar: se a assinatura entra, o que sai?',
        effects: { chefe: 2, cliente: 2, qualidade: 6, energia: -4 },
        outcome: 'Você coloca as duas listas lado a lado. O ranking e a tela "sobre nós" saem. Roberto liga pro Marcelo, que aceita. "Por que ninguém faz assim?", pergunta o Roberto.',
        reaction: 'feliz',
        practice: 'boa',
        insight: 'Trocar escopo por escopo mantém o prazo sem sacrificar qualidade nem pessoas.',
        setFlags: ['negociou'],
        variants: [{ when: { flag: 'priorizou' }, effects: { chefe: 4 } }],
      },
      {
        id: 'b',
        label: 'Aceitar e fazer hora extra todos os dias.',
        effects: { chefe: 9, qualidade: -6, energia: -18 },
        outcome: 'Roberto sai aliviado. Você cancela o futebol de quinta e a janta de sexta. A semana fica mais longa.',
        reaction: 'feliz',
        practice: 'risco',
        insight: 'Hora extra como plano (e não exceção) esconde que o escopo não cabe no prazo.',
        setFlags: ['hora-extra-semana'],
        overtime: true,
        variants: [{ when: { flag: 'escopo-inflado' }, effects: { energia: -4 } }],
      },
      {
        id: 'c',
        label: '"É impossível." E parar por aí.',
        effects: { chefe: -10, cliente: -4, energia: 2 },
        outcome: 'Roberto te encara por longos segundos. "Impossível eu sei que é. Eu queria uma solução." A reunião acaba sem plano.',
        reaction: 'bravo',
        practice: 'atalho',
        insight: 'Dizer "não" sem alternativa deixa o problema todo para o outro lado.',
      },
    ],
  },
  {
    id: 14,
    day: 3,
    title: 'O conflito com a equipe',
    format: 'presencial',
    speaker: 'julia',
    time: '14:30',
    expression: 'bravo',
    context: 'Júlia chega na sua mesa com o notebook aberto. Ela não está sorrindo.',
    lines: [
      'Você prometeu pro Marcelo que o pagamento ficava pronto amanhã.',
      'O pagamento é a minha parte. Ninguém me perguntou.',
      'Eu descobri pelo grupo do cliente.',
    ],
    variants: [
      {
        when: { flag: 'aliada-julia' },
        lines: [
          'Ei, eu gosto de trabalhar com você. Por isso vou falar direto.',
          'Você prometeu pro Marcelo o pagamento pra amanhã. É a minha parte.',
          'Me pergunta antes, tá?',
        ],
        expression: 'preocupado',
      },
    ],
    concept: {
      name: 'Responsabilidades e rastreabilidade',
      explanation:
        'Saber quem é responsável por cada requisito evita promessas cruzadas. Comunicação interna também é parte da engenharia de requisitos.',
    },
    choices: [
      {
        id: 'a',
        label: 'Pedir desculpas e replanejar junto com ela.',
        effects: { qualidade: 6, energia: -4 },
        outcome: 'Vocês ajustam o plano: o pagamento fica para sexta de manhã, e você avisa o Marcelo. Júlia relaxa os ombros. "Valeu por não se fazer de desentendido."',
        reaction: 'feliz',
        practice: 'boa',
        insight: 'Assumir o erro e replanejar junto fortalece a equipe e o plano.',
        setFlags: ['paz-julia'],
      },
      {
        id: 'b',
        label: 'Explicar que o Roberto pressionou e seguir em frente.',
        effects: { chefe: 2, qualidade: -4, energia: -1 },
        outcome: 'Júlia respira fundo. "Entendi." Ela volta pra mesa e coloca os fones. Pelo resto do dia, os fones não saem.',
        reaction: 'bravo',
        practice: 'atalho',
        insight: 'Explicar a pressão não resolve o problema de quem ficou de fora da decisão.',
        setFlags: ['atrito-julia'],
      },
      {
        id: 'c',
        label: 'Levar o assunto ao Roberto para ele decidir.',
        effects: { chefe: -4, qualidade: -2, energia: -4 },
        outcome: 'Roberto escuta os dois por um minuto e diz: "Vocês são adultos, resolvam." Agora o clima está estranho e o problema continua lá.',
        reaction: 'bravo',
        practice: 'atalho',
        insight: 'Escalar um conflito que dava para resolver diretamente cansa a liderança e a relação.',
        setFlags: ['atrito-julia'],
      },
    ],
  },
  {
    id: 15,
    day: 3,
    title: 'As consequências de uma promessa',
    format: 'presencial',
    speaker: 'roberto',
    time: '17:20',
    expression: 'neutro',
    context: 'Fim da quarta. Roberto puxa uma cadeira e senta do seu lado, o que nunca é bom sinal.',
    lines: [
      'Lembra da segunda-feira?',
      'Você me disse uma coisa sobre sexta.',
      'Quero saber se ainda está de pé.',
    ],
    variants: [
      {
        when: { flag: 'promessa-sexta' },
        lines: [
          'Lembra da segunda? "Fica sim, pode contar comigo."',
          'Eu contei. Pro diretor. Pro Marcelo. Pra minha mãe.',
          'Tá tudo pronto pra sexta, né? TUDO?',
        ],
        expression: 'bravo',
      },
      {
        when: { any: [{ flag: 'promessa-realista' }, { flag: 'estimou' }] },
        lines: [
          'Lembra da segunda? Você foi realista comigo.',
          'Na hora eu não gostei. Hoje eu agradeço.',
          'Como estamos?',
        ],
        expression: 'feliz',
      },
    ],
    concept: {
      name: 'Análise de impacto',
      explanation:
        'Decisões passadas criam compromissos. Rever o que foi prometido diante das mudanças da semana é o que permite ajustar o plano antes que ele quebre.',
    },
    choices: [
      {
        id: 'a',
        label: 'Mostrar o status real: o que está pronto, o que falta e os riscos.',
        effects: { chefe: 2, qualidade: 4, energia: -3 },
        outcome: 'Roberto lê a lista em silêncio. "Tá. Isso eu consigo explicar pro diretor." Ele sai com um plano em vez de uma surpresa.',
        reaction: 'neutro',
        practice: 'boa',
        insight: 'Transparência sobre riscos dá tempo para todos reagirem.',
        setFlags: ['transparente'],
        variants: [
          {
            when: { flag: 'promessa-sexta' },
            effects: { chefe: -12 },
            outcome: 'Roberto fica vermelho. "Você me disse TUDO na segunda!" Ele sai bufando… mas leva sua lista para ajustar as expectativas do diretor.',
            reaction: 'bravo',
          },
          {
            when: { any: [{ flag: 'promessa-realista' }, { flag: 'estimou' }] },
            effects: { chefe: 6 },
            outcome: 'Roberto confere a lista com o que você prometeu na segunda. Bate. "Sabe quantos novatos acertam a estimativa? Nenhum."',
            reaction: 'feliz',
          },
        ],
      },
      {
        id: 'b',
        label: 'Garantir que sim, custe o que custar.',
        effects: { chefe: 6, qualidade: -6, energia: -16 },
        outcome: 'Roberto sorri. Você janta na mesa do escritório, olhando o código. A conta da promessa chegou, e quem pagou foi seu sono.',
        reaction: 'feliz',
        practice: 'risco',
        insight: 'Sustentar uma promessa irreal com esforço extremo troca um problema visível por um invisível.',
        overtime: true,
        variants: [{ when: { flag: 'promessa-sexta' }, effects: { chefe: 4 } }],
      },
      {
        id: 'c',
        label: 'Explicar que o cliente mudou tudo no meio do caminho.',
        effects: { chefe: -2, cliente: -6, energia: -1 },
        outcome: 'Roberto cruza os braços. "Cliente sempre muda. A pergunta é o que você fez quando ele mudou." Sem registro, fica a sua palavra contra a do Marcelo.',
        reaction: 'bravo',
        practice: 'atalho',
        insight: 'Sem registro das mudanças, justificar atrasos vira opinião.',
        variants: [
          {
            when: { any: [{ flag: 'documentou' }, { flag: 'analisou-impacto' }] },
            effects: { chefe: 7, cliente: 3 },
            outcome: 'Você mostra o documento aprovado e a análise de cada mudança. Roberto assobia. "Com isso aqui eu converso com qualquer diretor."',
            reaction: 'feliz',
          },
        ],
      },
    ],
  },
]
