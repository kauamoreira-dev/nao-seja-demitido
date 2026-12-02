import type { Scene } from '../../engine/types'

// TERÇA-FEIRA — O cliente complicado
// Conceitos: análise, especificação, priorização e documentação.

export const DAY2: Scene[] = [
  {
    id: 6,
    day: 2,
    title: 'Dois clientes com opiniões diferentes',
    format: 'reuniao',
    speaker: 'marcelo',
    time: '09:20',
    subject: 'Call: PãoJá + Dona Cida (no viva-voz)',
    expression: 'preocupado',
    context: 'Marcelo liga com a sócia, Dona Cida, no viva-voz. Ela é mãe dele, fundadora da padaria, e não confia em aplicativo.',
    lines: [
      'Eu quero o app roxo, com pontos, ranking de quem mais compra pão…',
      '(Dona Cida, ao fundo:) "Ninguém quer ranking de pão, Marcelo! O povo quer pedir pelo celular com letra grande!"',
      'Então… é exatamente isso que a gente quer. Mas diferente.',
    ],
    variants: [
      {
        when: { flag: 'mapeou-stakeholders' },
        context:
          'Marcelo liga com a Dona Cida no viva-voz. Ainda bem que ela já estava na sua lista de stakeholders — você sabia que ela teria voz nessa história.',
      },
    ],
    concept: {
      name: 'Conflito entre stakeholders',
      explanation:
        'Quando duas pessoas importantes querem coisas opostas, a saída é voltar ao objetivo comum do negócio e negociar a partir dele — não escolher o lado de quem fala mais alto.',
    },
    choices: [
      {
        id: 'a',
        label: 'Perguntar aos dois qual é o objetivo: vender mais pão? Atender melhor?',
        effects: { cliente: 6, qualidade: 6, energia: -7 },
        outcome:
          'Silêncio. Depois, os dois concordam: querem que o cliente antigo continue comprando. Letra grande entra. Ranking vira "talvez depois". Dona Cida diz que você "tem juízo".',
        reaction: 'feliz',
        practice: 'boa',
        insight: 'Voltar ao objetivo do negócio dá um critério neutro para resolver conflitos.',
        setFlags: ['conflito-mediado'],
        variants: [{ when: { flag: 'mapeou-stakeholders' }, effects: { cliente: 2, energia: 2 } }],
      },
      {
        id: 'b',
        label: 'Seguir o Marcelo — é ele quem assina o contrato.',
        effects: { cliente: 4, qualidade: -4, energia: -2 },
        outcome: 'Marcelo comemora. Do outro lado da linha, um suspiro longo de Dona Cida. Depois, o barulho de uma porta batendo.',
        reaction: 'feliz',
        practice: 'risco',
        insight: 'Ignorar um stakeholder não o faz desaparecer — ele volta, geralmente na hora da entrega.',
        setFlags: ['ignorou-cida'],
        delayed: [
          {
            atScene: 17,
            effects: { cliente: -9 },
            speaker: 'marcelo',
            text: 'Dona Cida testou o app e não conseguiu ler nada. Ela ligou para metade da cidade reclamando.',
          },
        ],
      },
      {
        id: 'c',
        label: 'Prometer as duas coisas: roxo, ranking e letra grande.',
        effects: { cliente: 8, qualidade: -7, energia: -9 },
        outcome: 'Todo mundo feliz! O app agora é roxo, tem ranking e letras gigantes. O ranking não cabe na tela.',
        reaction: 'feliz',
        practice: 'atalho',
        insight: 'Atender todos os pedidos sem análise gera requisitos contraditórios.',
        setFlags: ['escopo-inflado'],
      },
    ],
  },
  {
    id: 7,
    day: 2,
    title: 'A funcionalidade desnecessária',
    format: 'chat',
    speaker: 'marcelo',
    time: '11:05',
    expression: 'feliz',
    context: 'Marcelo mandou um vídeo de 9 minutos sobre realidade aumentada. E depois, isto:',
    lines: [
      'IDEIA!!!',
      'E se o cliente pudesse ver o pão em 3D em cima da mesa dele antes de comprar???',
      'Tipo Pokémon, mas de pão francês',
    ],
    concept: {
      name: 'Valor do requisito',
      explanation:
        'Nem toda ideia vira requisito. Cada funcionalidade deve resolver um problema real de alguém — senão é só custo, risco e manutenção.',
    },
    choices: [
      {
        id: 'a',
        label: 'Perguntar qual problema do cliente isso resolve.',
        effects: { chefe: 2, cliente: -2, qualidade: 6, energia: -2 },
        outcome: 'Marcelo demora a responder. "…Nenhum. Mas é bonito." Ele manda um emoji triste e aceita deixar de lado.',
        reaction: 'preocupado',
        practice: 'boa',
        insight: 'Perguntar "que problema isso resolve?" corta funcionalidades sem valor com educação.',
        setFlags: ['questionou-valor'],
      },
      {
        id: 'b',
        label: 'Topar. Cliente feliz é cliente que paga.',
        effects: { cliente: 8, qualidade: -5, energia: -8 },
        outcome: 'Você passa a tarde modelando um pão francês em 3D. Ele ficou parecendo uma batata. Marcelo amou.',
        reaction: 'feliz',
        practice: 'risco',
        insight: 'Funcionalidades "legais" sem propósito aumentam o risco de erros e atrasos.',
        setFlags: ['pao-3d'],
        delayed: [
          {
            atScene: 16,
            effects: { qualidade: -8, chefe: -3 },
            speaker: 'julia',
            text: 'O módulo do pão em 3D consome tanta memória que derruba o app em celulares mais simples.',
          },
        ],
      },
      {
        id: 'c',
        label: 'Anotar como ideia futura e seguir com o combinado.',
        effects: { cliente: 3, qualidade: 3, energia: -1 },
        outcome: 'Marcelo fica feliz de ver a ideia "na lista oficial". A lista se chama "Versão 2". Ninguém sabe quando ela chega.',
        reaction: 'feliz',
        practice: 'boa',
        insight: 'Um backlog de ideias futuras acolhe o cliente sem comprometer a entrega atual.',
        setFlags: ['backlog'],
      },
    ],
  },
  {
    id: 8,
    day: 2,
    title: 'O requisito esquecido',
    format: 'presencial',
    speaker: 'julia',
    time: '14:40',
    expression: 'preocupado',
    context: 'Júlia para atrás do seu monitor com uma xícara na mão e a sobrancelha levantada.',
    lines: [
      'Pergunta rápida.',
      'Como o entregador sabe o endereço do cliente? E se o cliente mora num prédio sem número?',
      'Porque ninguém escreveu nada sobre isso.',
    ],
    variants: [
      {
        when: { flag: 'mapeou-stakeholders' },
        lines: [
          'Vi que você listou os entregadores como usuários. Boa.',
          'Então já sabe a pergunta: como eles acham o endereço do cliente?',
          'Ainda dá tempo de incluir isso sem dor.',
        ],
        expression: 'neutro',
      },
    ],
    concept: {
      name: 'Completude dos requisitos',
      explanation:
        'Requisitos esquecidos são dos erros mais caros: quanto mais tarde aparecem, mais coisa precisa ser refeita. Usuários esquecidos geram requisitos esquecidos.',
    },
    choices: [
      {
        id: 'a',
        label: 'Incluir o requisito agora e avisar o impacto no prazo.',
        effects: { chefe: -3, qualidade: 8, energia: -6 },
        outcome: 'Você adiciona endereço com complemento e ponto de referência. O Roberto reclama do meio dia a mais, mas o app agora funciona no mundo real.',
        reaction: 'neutro',
        practice: 'boa',
        insight: 'Incluir um requisito cedo, avisando o impacto, sai muito mais barato do que corrigir depois.',
        setFlags: ['requisito-incluido'],
        variants: [
          {
            when: { flag: 'mapeou-stakeholders' },
            effects: { chefe: 3, energia: 3 },
            outcome: 'Como os entregadores já estavam no mapa, o ajuste é pequeno. Roberto nem percebe a mudança no cronograma.',
          },
          {
            when: { flag: 'comecou-sem-entender' },
            effects: { energia: -5 },
            outcome: 'Incluir o endereço obriga você a refazer três telas que escreveu na segunda sem entender o projeto. Funciona, mas dói.',
          },
        ],
      },
      {
        id: 'b',
        label: 'Improvisar: o entregador liga pro cliente na hora.',
        effects: { chefe: 2, cliente: -2, qualidade: -6, energia: -1 },
        outcome: 'Resolve por enquanto. Júlia só diz: "Os entregadores vão adorar fazer 80 ligações por dia." Ela não parece estar falando sério.',
        reaction: 'preocupado',
        practice: 'atalho',
        insight: 'Gambiarras transferem o problema para o usuário — e ele percebe.',
        setFlags: ['gambiarra-entrega'],
        delayed: [
          {
            atScene: 16,
            effects: { cliente: -6 },
            speaker: 'marcelo',
            text: 'Os entregadores se recusam a ligar para cada cliente. Dois pedidos chegaram no prédio errado.',
          },
        ],
      },
      {
        id: 'c',
        label: 'Deixar para depois da entrega de sexta.',
        effects: { chefe: 4, qualidade: -9 },
        outcome: 'Você cria um lembrete: "endereço — depois". Júlia olha o lembrete, olha pra você e volta pra mesa dela sem dizer nada.',
        reaction: 'bravo',
        practice: 'risco',
        insight: 'Adiar um requisito essencial não o torna menos essencial.',
        setFlags: ['requisito-adiado'],
        delayed: [
          {
            atScene: 17,
            effects: { cliente: -9 },
            speaker: 'marcelo',
            text: 'Marcelo tentou fazer um pedido de teste para a casa da mãe. O app não deixa digitar o endereço.',
          },
        ],
      },
    ],
  },
  {
    id: 9,
    day: 2,
    title: 'A prioridade do projeto',
    format: 'presencial',
    speaker: 'roberto',
    time: '16:00',
    expression: 'bravo',
    context: 'Roberto aponta para o quadro branco, onde alguém listou todas as funcionalidades pedidas até agora.',
    lines: [
      'Catorze funcionalidades. Três dias.',
      'Eu não sou bom de matemática, mas isso aí não fecha.',
      'O que vai primeiro?',
    ],
    variants: [
      {
        when: { flag: 'mvp' },
        lines: [
          'Ainda bem que você cortou o escopo ontem. Mesmo assim, são oito funcionalidades.',
          'Três dias.',
          'O que vai primeiro?',
        ],
        expression: 'neutro',
      },
    ],
    concept: {
      name: 'Priorização',
      explanation:
        'Quando não dá para fazer tudo, separar o essencial do importante e do desejável — junto com o cliente — garante que o que for entregue tenha valor.',
    },
    choices: [
      {
        id: 'a',
        label: 'Priorizar com o Marcelo: essencial, importante e desejável.',
        effects: { cliente: 4, qualidade: 8, energia: -6 },
        outcome:
          'Marcelo coloca "pedir pão" em essencial e, depois de muita conversa, o ranking em desejável. Roberto tira foto do quadro: "Isso aqui eu entendo."',
        reaction: 'feliz',
        practice: 'boa',
        insight: 'Priorizar com o cliente transforma uma lista impossível em um plano possível.',
        setFlags: ['priorizou'],
      },
      {
        id: 'b',
        label: 'Fazer as mais fáceis primeiro para mostrar progresso.',
        effects: { chefe: 7, qualidade: -6, energia: -2 },
        outcome: 'Em duas horas, seis funcionalidades "prontas": cor do botão, tela sobre, rodapé… Roberto vibra com o gráfico. O pedido de pão ainda não funciona.',
        reaction: 'feliz',
        practice: 'atalho',
        insight: 'Progresso visível não é o mesmo que valor entregue.',
        setFlags: ['facil-primeiro'],
      },
      {
        id: 'c',
        label: '"Você decide, Roberto. Você conhece o cliente."',
        effects: { chefe: 3, cliente: -4, qualidade: -2, energia: 2 },
        outcome: 'Roberto escolhe a tela de login como prioridade número um. "Primeira impressão é tudo." O Marcelo vai ver uma tela de login muito bonita.',
        reaction: 'feliz',
        practice: 'atalho',
        insight: 'Prioridade definida sem o cliente reflete a opinião de quem decidiu, não o valor do produto.',
      },
    ],
  },
  {
    id: 10,
    day: 2,
    title: 'A documentação',
    format: 'chat',
    speaker: 'julia',
    time: '17:30',
    expression: 'neutro',
    context: 'O dia está acabando. Júlia manda uma mensagem curta.',
    lines: [
      'Vai documentar o que combinaram hoje?',
      'Ou vai confiar na memória do Marcelo?',
      'Só perguntando :)',
    ],
    concept: {
      name: 'Especificação de requisitos',
      explanation:
        'Registrar o que foi combinado — com critérios de aceitação claros — cria uma referência que protege a equipe e o cliente quando a memória falhar.',
    },
    choices: [
      {
        id: 'a',
        label: 'Escrever um documento curto com requisitos e critérios, e pedir o "ok" do Marcelo.',
        effects: { cliente: 2, qualidade: 10, energia: -8 },
        outcome: 'Duas páginas, linguagem simples, cada item com "como saber que está pronto". Marcelo responde: "Aprovado! Nunca ninguém me mandou isso."',
        reaction: 'feliz',
        practice: 'boa',
        insight: 'Um documento curto, aprovado pelo cliente, vira a régua para mudanças e para a entrega.',
        setFlags: ['documentou'],
      },
      {
        id: 'b',
        label: 'Mandar um resumo rápido por mensagem.',
        effects: { qualidade: 4, energia: -2 },
        outcome: 'Marcelo responde com um "show" e um áudio de 2 minutos sobre outra coisa. Pelo menos ficou registrado em algum lugar.',
        reaction: 'neutro',
        practice: 'atalho',
        insight: 'Um resumo já ajuda, mas sem critérios claros fica difícil saber quando algo está pronto.',
        setFlags: ['resumo-mensagem'],
      },
      {
        id: 'c',
        label: 'Pular. Código bem feito se explica sozinho.',
        effects: { chefe: 3, qualidade: -6, energia: 4 },
        outcome: 'Você sai no horário, leve. Júlia visualiza a mensagem e não responde. Isso é pior do que se ela tivesse respondido.',
        reaction: 'bravo',
        practice: 'risco',
        insight: 'O código mostra o que o sistema faz, não o que o cliente pediu.',
        setFlags: ['sem-doc'],
      },
    ],
  },
]
