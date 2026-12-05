import type { Scene } from '../../engine/types'

// PROGRAMADOR — Sinergia Digital S.A.
// 10 situações escolhidas da versão de 25 (tag v1.0.0). Turno 1: o pedido. Turno 2: a entrega.

export const PROGRAMADOR_SCENES: Scene[] = [
  {
    id: 1,
    part: 1,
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
    part: 1,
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
    part: 1,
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
            atScene: 7,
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
    id: 4,
    part: 1,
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
            atScene: 9,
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
    id: 5,
    part: 1,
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
        delayed: [
          {
            atScene: 10,
            effects: { chefe: -8 },
            speaker: 'roberto',
            text: 'Lembra do "fica sim, pode contar comigo"? O Roberto contou pro diretor que vinha TUDO. Não veio tudo.',
          },
        ],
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
        delayed: [
          {
            atScene: 10,
            effects: { chefe: 8 },
            speaker: 'roberto',
            text: 'Você prometeu o essencial, e o essencial está pronto. O Roberto mostra a entrega pro diretor sem suar frio pela primeira vez no ano.',
          },
        ],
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
            atScene: 7,
            effects: { chefe: 7 },
            speaker: 'roberto',
            text: 'Aquela estimativa que você fez com a Júlia? Tá batendo certinho. O Roberto mostrou pro diretor.',
          },
        ],
      },
    ],
  },
  {
    id: 6,
    part: 2,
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
  {
    id: 7,
    part: 2,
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
    id: 8,
    part: 2,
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
            atScene: 9,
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
    id: 9,
    part: 2,
    title: 'O sistema apresentou erros',
    format: 'notificacao',
    speaker: 'julia',
    time: '08:41',
    subject: 'Monitor PãoJá — 3 alertas',
    expression: 'chocado',
    context: 'Você ainda está tirando o casaco quando o alerta toca. A Júlia manda um print logo em seguida.',
    lines: [
      'O app está vendendo pão de queijo por R$ -3,00.',
      'Sim, negativo. A padaria está pagando para as pessoas levarem pão.',
      'Já tem fila na porta.',
    ],
    concept: {
      name: 'Verificação',
      explanation:
        'Verificar é conferir se o sistema foi construído do jeito certo: faz o que a especificação diz, sem erros. Testes encontram problemas antes do cliente.',
    },
    choices: [
      {
        id: 'a',
        label: 'Escrever um teste que reproduz o erro e corrigir com calma.',
        effects: { chefe: -2, qualidade: 10, energia: -7 },
        outcome: 'O teste revela mais dois preços errados que ninguém tinha visto. Corrigidos os três, o teste agora vigia isso para sempre.',
        reaction: 'feliz',
        practice: 'boa',
        insight: 'Um teste que reproduz o erro garante que ele não volte.',
        setFlags: ['testou'],
      },
      {
        id: 'b',
        label: 'Corrigir só o preço errado, rapidinho.',
        effects: { chefe: 4, qualidade: -4, energia: -2 },
        outcome: 'Pão de queijo volta a custar R$ 0,90. O sonho de creme, que ninguém olhou, continua custando R$ 0,00.',
        reaction: 'neutro',
        practice: 'atalho',
        insight: 'Corrigir só o sintoma deixa a causa escondida.',
      },
      {
        id: 'c',
        label: 'Pedir à Júlia para revisar o código junto com você.',
        effects: { qualidade: 7, energia: -4 },
        outcome: 'Em dupla, vocês acham a causa: um sinal de menos no cálculo do desconto. Júlia: "Clássico."',
        reaction: 'feliz',
        practice: 'boa',
        insight: 'Revisão em par encontra erros que quem escreveu o código não enxerga.',
        setFlags: ['par'],
        variants: [
          { when: { flag: 'aliada-julia' }, effects: { qualidade: 4 } },
        ],
      },
    ],
  },
  {
    id: 10,
    part: 2,
    title: 'A demonstração do projeto',
    format: 'reuniao',
    speaker: 'roberto',
    time: '10:00',
    subject: 'DEMO PãoJá — Diretoria + Cliente',
    expression: 'preocupado',
    context: 'Sala cheia: Roberto, o diretor, Marcelo e uma bandeja de sonhos. O projetor demora três tentativas para ligar.',
    lines: [
      'Pessoal, vamos ver o PãoJá funcionando.',
      '(baixinho, pra você:) Não me faz passar vergonha.',
      'Pode começar.',
    ],
    concept: {
      name: 'Demonstração e validação',
      explanation:
        'Uma boa demonstração segue os cenários que o cliente combinou. Mostrar o que ele precisa — e não tudo o que existe — é o que gera confiança.',
    },
    choices: [
      {
        id: 'a',
        label: 'Demonstrar o caminho principal: pedir, pagar e receber o pão.',
        effects: { cliente: 6, qualidade: 4, energia: -4 },
        outcome: 'Você faz um pedido de verdade. Dois minutos depois, a notificação "Fornada saindo!" pisca na tela. O diretor ri. Marcelo aplaude de pé.',
        reaction: 'feliz',
        practice: 'boa',
        insight: 'Demonstrar o fluxo principal prova que o sistema resolve o problema central.',
        variants: [
          {
            when: { flag: 'documentou' },
            effects: { cliente: 5, chefe: 3 },
            outcome: 'Você segue os critérios do documento que o Marcelo aprovou, item por item. Cada "check" arranca um aceno dele. O diretor pergunta quem organizou a demo.',
          },
        ],
      },
      {
        id: 'b',
        label: 'Mostrar tudo, inclusive o que ainda está pela metade.',
        effects: { chefe: 4, cliente: 2, qualidade: -6, energia: -4 },
        outcome: 'Impressiona por uns quinze minutos, até o ranking mostrar "undefined" em primeiro lugar. O diretor pergunta quem é Undefined.',
        reaction: 'chocado',
        practice: 'risco',
        insight: 'Mostrar funções incompletas cria expectativas e evidencia falhas na frente de quem decide.',
        variants: [{ when: { flag: 'pao-3d' }, effects: { cliente: 3 } }],
      },
      {
        id: 'c',
        label: 'Deixar o Roberto apresentar. Ele é o chefe.',
        effects: { chefe: 4, cliente: -4, energia: 2 },
        outcome: 'Roberto clica no botão errado, abre a tela de login e passa 6 minutos elogiando a tela de login. Marcelo boceja.',
        reaction: 'preocupado',
        practice: 'atalho',
        insight: 'Quem construiu e conversou com o cliente costuma ser quem melhor demonstra o valor.',
      },
    ],
  },
]
