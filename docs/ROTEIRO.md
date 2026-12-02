# Roteiro completo — NÃO SEJA DEMITIDO!

> Gerado automaticamente a partir de `src/content` por `scripts/export-roteiro.ts`. Para editar o jogo, edite os arquivos de conteúdo e rode o script de novo.

Efeitos listados são os valores **base**; variações por escolhas anteriores aparecem em "Memória".
Ganhos acima de 80 valem metade (exceto energia). Veja as regras em [REGRAS.md](REGRAS.md).


## Segunda-feira — O primeiro dia

### 1. Seu primeiro projeto

- **Personagem:** Roberto (Chefe) · **Formato:** Conversa presencial · **Horário:** 09:04
- **Conceito:** Identificação de stakeholders — Antes de construir qualquer coisa, é preciso saber quem usa, quem paga e quem decide. Essas pessoas são os stakeholders — e cada uma quer uma coisa diferente.

**Contexto:** Você mal achou a sua mesa e o Roberto já está de pé ao lado dela, segurando um café e uma pasta.

> Bem-vindo à Sinergia! Sem tempo pra integração, a gente aprende fazendo.
>
> Seu projeto: o PãoJá, um app de delivery pra padaria do Marcelo. Ele é… criativo.
>
> Isso não fica pronto até sexta?

| | Alternativa | Efeitos | Leitura |
|---|---|---|---|
| A | Perguntar quem vai usar o app, quem decide e quem paga. | Chefe -3, Qualidade +8, Energia -4 | boa prática |
| B | Abrir o editor e começar a programar agora mesmo. | Chefe +8, Qualidade -8, Energia -6 | atalho |
| C | Pedir à Júlia um resumo do projeto antes de qualquer coisa. | Qualidade +5, Energia -2 | boa prática |

- **A → consequência:** Roberto bufa, mas responde: o Marcelo decide, a sócia dele, Dona Cida, opina em tudo, os entregadores usam o app o dia inteiro e os clientes só querem pão quente. Você anota tudo. *(marca `mapeou-stakeholders`)*
  - Post-it da Júlia: Mapear stakeholders logo no início evita descobrir no fim que alguém importante foi esquecido.
- **B → consequência:** Roberto sorri: "Gostei da atitude!" Em uma hora você tem uma tela de login linda. Só não sabe ainda para que serve o resto do app. *(marca `comecou-sem-entender`)*
  - Post-it da Júlia: Começar a construir sem entender o problema agrada no começo, mas costuma gerar retrabalho.
- **C → consequência:** Júlia gira a cadeira: "Pergunta boa. O Marcelo já trocou de ideia três vezes só no contrato." Ela te passa as anotações da venda. Vocês começam bem. *(marca `aliada-julia`)*
  - Post-it da Júlia: Colegas experientes são fontes de informação valiosas — e também são stakeholders.

### 2. O pedido confuso

- **Personagem:** Marcelo (Cliente) · **Formato:** E-mail · **Horário:** 10:31
- **Conceito:** Elicitação de requisitos — Clientes raramente sabem explicar o que precisam. Elicitar é fazer as perguntas certas para transformar "uma coisa que pisca" em algo que dá pra construir.

**Contexto:** Chega o primeiro e-mail do cliente. Tem três pontos de exclamação no assunto e nenhum ponto final no corpo.

> Bom dia!!! Então, o app é tipo um Uber, mas de pão
>
> Simples, sabe? Mas completo. Com aquela coisa que pisca quando o pão sai do forno
>
> Ah e tem que funcionar sem internet também. Abraço, Marcelo

*Variação se `comecou-sem-entender`:* Você já escreveu 200 linhas de código. Aí chega o primeiro e-mail do cliente. Ele não parece descrever o app que você começou. 

| | Alternativa | Efeitos | Leitura |
|---|---|---|---|
| A | Responder com três perguntas objetivas sobre o que ele precisa. | Cliente +4, Qualidade +7, Energia -4 | boa prática |
| B | Interpretar sozinho e fazer o que parecer melhor. | Chefe +3, Cliente -3, Qualidade -6, Energia -3 | arriscado |
| C | Marcar uma ligação de 15 minutos com ele. | Chefe -2, Cliente +6, Qualidade +5, Energia -6 | boa prática |

- **A → consequência:** Marcelo responde em 4 minutos. Descobre-se que "a coisa que pisca" é um aviso de "fornada saindo", e que "sem internet" na verdade era "rápido". *(marca `perguntas-claras`)*
  - Post-it da Júlia: Perguntas objetivas transformam pedidos vagos em requisitos verificáveis.
- **B → consequência:** Você decide que "pisca" significa uma animação de neon no app inteiro. O Roberto acha moderno. Ninguém perguntou ao Marcelo. *(marca `suposicoes`)*
  - Memória — se `comecou-sem-entender`: Qualidade -3. “Você tenta encaixar o e-mail no código que já escreveu. O "Uber de pão" vira um formulário de login com uma animação de neon. Nada combina com nada.”
  - Post-it da Júlia: Suposições não confirmadas são requisitos inventados — e o cliente vai notar.
- **C → consequência:** A ligação dura 47 minutos. Você ouve a história da padaria desde 1987, mas sai com uma lista clara do que importa. O Roberto pergunta por que você estava "no telefone de novo". *(marca `ligacao`)*
  - Post-it da Júlia: Conversa ao vivo esclarece rápido, mas consome tempo — vale para dúvidas grandes.

### 3. A reunião com o cliente

- **Personagem:** Marcelo (Cliente) · **Formato:** Reunião · **Horário:** 14:00
- **Conceito:** Técnicas de elicitação — Entrevista com roteiro, escuta ativa e protótipos são formas diferentes de descobrir requisitos. Cada técnica revela coisas que as outras não mostram.

**Contexto:** Marcelo chega com farinha na camisa e um pão de queijo para cada pessoa. A reunião está marcada para durar 30 minutos.

> Olha, eu sei exatamente o que eu quero.
>
> É exatamente isso que vocês mostraram na proposta… mas diferente.
>
> Mais moderno. Mais "padaria". Vocês entendem.

*Variação se `perguntas-claras`:*  “Gostei das suas perguntas no e-mail, viu? Me fizeram pensar.” “É exatamente isso que eu quero… mas diferente.” “Vamos resolver o resto aqui mesmo?”

| | Alternativa | Efeitos | Leitura |
|---|---|---|---|
| A | Conduzir com roteiro: o que o cliente da padaria precisa fazer no app? | Cliente +4, Qualidade +8, Energia -6 | boa prática |
| B | Deixar ele falar tudo e anotar cada detalhe. | Cliente +8, Qualidade +2, Energia -10 | atalho |
| C | Desenhar um rascunho das telas no papel e mostrar pra ele. | Chefe +2, Cliente +6, Qualidade +6, Energia -8 | boa prática |

- **A → consequência:** Você guia a conversa por tarefas: escolher pão, pagar, acompanhar entrega. Em 30 minutos você tem o fluxo principal. Marcelo: "Nossa, é bem isso". *(marca `entrevista-estruturada`)*
  - Post-it da Júlia: Pensar em tarefas do usuário (casos de uso) organiza a conversa e o sistema.
- **B → consequência:** Duas horas depois, você tem 11 páginas de anotações, incluindo a receita do sonho de creme. Marcelo sai encantado. Você sai exausto. *(marca `ouviu-tudo`)*
  - Post-it da Júlia: Ouvir constrói confiança, mas sem foco a quantidade de informação não vira clareza.
- **C → consequência:** Marcelo pega a caneta e risca metade do desenho. "AH! Agora eu sei o que eu quero!" Pela primeira vez, ele aponta em vez de explicar. *(marca `prototipo`)*
  - Post-it da Júlia: Protótipos simples fazem o cliente reagir a algo concreto — muito mais fácil que imaginar.

### 4. O orçamento limitado

- **Personagem:** Roberto (Chefe) · **Formato:** Mensagem instantânea · **Horário:** 16:12
- **Conceito:** Restrições e escopo — Orçamento, prazo e equipe limitam o que pode ser construído. Requisitos precisam caber dentro dessas restrições — ou alguém precisa decidir o que fica de fora.

**Contexto:** Uma mensagem aparece no Papo Interno, o chat da empresa.

> Notícia: o Marcelo só pode pagar metade do orçamento.
>
> Mas o escopo continua o mesmo, né?
>
> Me fala até as 17h.

| | Alternativa | Efeitos | Leitura |
|---|---|---|---|
| A | Propor uma primeira versão só com o essencial. | Chefe +2, Cliente -3, Qualidade +6, Energia -2 | boa prática |
| B | Aceitar o mesmo escopo e "dar um jeito". | Chefe +8, Cliente +5, Qualidade -5, Energia -6 | arriscado |
| C | Montar duas opções de preço e prazo para o cliente escolher. | Chefe -2, Cliente +5, Qualidade +4, Energia -4 | boa prática |

- **A → consequência:** Você lista o mínimo que resolve o problema: pedir pão, pagar e receber. Marcelo resmunga que queria "o pacote completo", mas aceita. *(marca `mvp`)*
  - Post-it da Júlia: Um produto mínimo viável entrega valor cedo e cabe no orçamento.
- **B → consequência:** Roberto manda um polegar para cima. Marcelo manda um áudio de 3 minutos agradecendo. Ninguém pergunta como você vai fazer o dobro com a metade. *(marca `escopo-inflado`)*
  - Consequência futura na situação 13: Energia -8, Qualidade -4. “Lembra que você ia "dar um jeito" no orçamento? O jeito chegou: tudo atrasou de uma vez.”
  - Post-it da Júlia: Aceitar escopo maior que o orçamento só adia o problema para o fim do projeto.
- **C → consequência:** Marcelo adora poder escolher e fica com a opção menor. Roberto só pergunta: "Desde quando você fala direto com o cliente sobre preço?" *(marca `opcoes-transparentes`)*
  - Post-it da Júlia: Mostrar alternativas com custo claro deixa a decisão com quem tem o poder de decidir.

### 5. A promessa ao chefe

- **Personagem:** Roberto (Chefe) · **Formato:** Conversa presencial · **Horário:** 17:46
- **Conceito:** Estimativa e compromisso — Prometer prazo sem estimar é apostar. Uma boa estimativa considera o que se sabe — e o que ainda não se sabe — antes de virar compromisso.

**Contexto:** Você está desligando o computador quando sente a presença do Roberto atrás da sua cadeira.

> Primeiro dia, hein? Gostei.
>
> Só uma coisinha antes de você ir.
>
> Isso não fica pronto até sexta?

*Variação se `comecou-sem-entender`:*  “Vi a tela de login. Bonita! Já tá quase, né?” “Isso não fica pronto até sexta?”

| | Alternativa | Efeitos | Leitura |
|---|---|---|---|
| A | "Fica sim! Pode contar comigo." | Chefe +12, Energia -2 | arriscado |
| B | "O essencial fica. O resto entra numa segunda entrega." | Chefe -4, Qualidade +6, Energia -2 | boa prática |
| C | "Te respondo amanhã cedo, depois de estimar com a Júlia." | Chefe -6, Qualidade +4, Energia -3 | boa prática |

- **A → consequência:** Roberto dá dois tapinhas no seu ombro e anuncia no corredor: "Sexta tá entregue!" Agora todo mundo sabe. *(marca `promessa-sexta`)*
  - Post-it da Júlia: Promessas sem estimativa agradam hoje e cobram juros depois.
- **B → consequência:** Roberto franze a testa: "Segunda entrega…" Mas anota. Você vai embora com um compromisso que consegue cumprir. *(marca `promessa-realista`)*
  - Post-it da Júlia: Dividir a entrega em partes torna o compromisso realista e negociável.
- **C → consequência:** Roberto solta um "tá bom…" que claramente significa "não tá bom". Mas amanhã você terá números de verdade. *(marca `estimou`)*
  - Consequência futura na situação 9: Chefe +7. “Aquela estimativa que você fez com a Júlia? Tá batendo certinho. O Roberto mostrou pro diretor.”
  - Post-it da Júlia: Pedir tempo para estimar irrita no momento, mas gera confiança quando o número se confirma.

## Terça-feira — O cliente complicado

### 6. Dois clientes com opiniões diferentes

- **Personagem:** Marcelo (Cliente) · **Formato:** Reunião · **Horário:** 09:20
- **Conceito:** Conflito entre stakeholders — Quando duas pessoas importantes querem coisas opostas, a saída é voltar ao objetivo comum do negócio e negociar a partir dele — não escolher o lado de quem fala mais alto.

**Contexto:** Marcelo liga com a sócia, Dona Cida, no viva-voz. Ela é mãe dele, fundadora da padaria, e não confia em aplicativo.

> Eu quero o app roxo, com pontos, ranking de quem mais compra pão…
>
> (Dona Cida, ao fundo:) "Ninguém quer ranking de pão, Marcelo! O povo quer pedir pelo celular com letra grande!"
>
> Então… é exatamente isso que a gente quer. Mas diferente.

*Variação se `mapeou-stakeholders`:* Marcelo liga com a Dona Cida no viva-voz. Ainda bem que ela já estava na sua lista de stakeholders — você sabia que ela teria voz nessa história. 

| | Alternativa | Efeitos | Leitura |
|---|---|---|---|
| A | Perguntar aos dois qual é o objetivo: vender mais pão? Atender melhor? | Cliente +6, Qualidade +6, Energia -7 | boa prática |
| B | Seguir o Marcelo — é ele quem assina o contrato. | Cliente +4, Qualidade -4, Energia -2 | arriscado |
| C | Prometer as duas coisas: roxo, ranking e letra grande. | Cliente +8, Qualidade -7, Energia -9 | atalho |

- **A → consequência:** Silêncio. Depois, os dois concordam: querem que o cliente antigo continue comprando. Letra grande entra. Ranking vira "talvez depois". Dona Cida diz que você "tem juízo". *(marca `conflito-mediado`)*
  - Memória — se `mapeou-stakeholders`: Cliente +2, Energia +2
  - Post-it da Júlia: Voltar ao objetivo do negócio dá um critério neutro para resolver conflitos.
- **B → consequência:** Marcelo comemora. Do outro lado da linha, um suspiro longo de Dona Cida. Depois, o barulho de uma porta batendo. *(marca `ignorou-cida`)*
  - Consequência futura na situação 17: Cliente -9. “Dona Cida testou o app e não conseguiu ler nada. Ela ligou para metade da cidade reclamando.”
  - Post-it da Júlia: Ignorar um stakeholder não o faz desaparecer — ele volta, geralmente na hora da entrega.
- **C → consequência:** Todo mundo feliz! O app agora é roxo, tem ranking e letras gigantes. O ranking não cabe na tela. *(marca `escopo-inflado`)*
  - Post-it da Júlia: Atender todos os pedidos sem análise gera requisitos contraditórios.

### 7. A funcionalidade desnecessária

- **Personagem:** Marcelo (Cliente) · **Formato:** Mensagem instantânea · **Horário:** 11:05
- **Conceito:** Valor do requisito — Nem toda ideia vira requisito. Cada funcionalidade deve resolver um problema real de alguém — senão é só custo, risco e manutenção.

**Contexto:** Marcelo mandou um vídeo de 9 minutos sobre realidade aumentada. E depois, isto:

> IDEIA!!!
>
> E se o cliente pudesse ver o pão em 3D em cima da mesa dele antes de comprar???
>
> Tipo Pokémon, mas de pão francês

| | Alternativa | Efeitos | Leitura |
|---|---|---|---|
| A | Perguntar qual problema do cliente isso resolve. | Chefe +2, Cliente -2, Qualidade +6, Energia -2 | boa prática |
| B | Topar. Cliente feliz é cliente que paga. | Cliente +8, Qualidade -5, Energia -8 | arriscado |
| C | Anotar como ideia futura e seguir com o combinado. | Cliente +3, Qualidade +3, Energia -1 | boa prática |

- **A → consequência:** Marcelo demora a responder. "…Nenhum. Mas é bonito." Ele manda um emoji triste e aceita deixar de lado. *(marca `questionou-valor`)*
  - Post-it da Júlia: Perguntar "que problema isso resolve?" corta funcionalidades sem valor com educação.
- **B → consequência:** Você passa a tarde modelando um pão francês em 3D. Ele ficou parecendo uma batata. Marcelo amou. *(marca `pao-3d`)*
  - Consequência futura na situação 16: Qualidade -8, Chefe -3. “O módulo do pão em 3D consome tanta memória que derruba o app em celulares mais simples.”
  - Post-it da Júlia: Funcionalidades "legais" sem propósito aumentam o risco de erros e atrasos.
- **C → consequência:** Marcelo fica feliz de ver a ideia "na lista oficial". A lista se chama "Versão 2". Ninguém sabe quando ela chega. *(marca `backlog`)*
  - Post-it da Júlia: Um backlog de ideias futuras acolhe o cliente sem comprometer a entrega atual.

### 8. O requisito esquecido

- **Personagem:** Júlia (Colega experiente) · **Formato:** Conversa presencial · **Horário:** 14:40
- **Conceito:** Completude dos requisitos — Requisitos esquecidos são dos erros mais caros: quanto mais tarde aparecem, mais coisa precisa ser refeita. Usuários esquecidos geram requisitos esquecidos.

**Contexto:** Júlia para atrás do seu monitor com uma xícara na mão e a sobrancelha levantada.

> Pergunta rápida.
>
> Como o entregador sabe o endereço do cliente? E se o cliente mora num prédio sem número?
>
> Porque ninguém escreveu nada sobre isso.

*Variação se `mapeou-stakeholders`:*  “Vi que você listou os entregadores como usuários. Boa.” “Então já sabe a pergunta: como eles acham o endereço do cliente?” “Ainda dá tempo de incluir isso sem dor.”

| | Alternativa | Efeitos | Leitura |
|---|---|---|---|
| A | Incluir o requisito agora e avisar o impacto no prazo. | Chefe -3, Qualidade +8, Energia -6 | boa prática |
| B | Improvisar: o entregador liga pro cliente na hora. | Chefe +2, Cliente -2, Qualidade -6, Energia -1 | atalho |
| C | Deixar para depois da entrega de sexta. | Chefe +4, Qualidade -9 | arriscado |

- **A → consequência:** Você adiciona endereço com complemento e ponto de referência. O Roberto reclama do meio dia a mais, mas o app agora funciona no mundo real. *(marca `requisito-incluido`)*
  - Memória — se `mapeou-stakeholders`: Chefe +3, Energia +3. “Como os entregadores já estavam no mapa, o ajuste é pequeno. Roberto nem percebe a mudança no cronograma.”
  - Memória — se `comecou-sem-entender`: Energia -5. “Incluir o endereço obriga você a refazer três telas que escreveu na segunda sem entender o projeto. Funciona, mas dói.”
  - Post-it da Júlia: Incluir um requisito cedo, avisando o impacto, sai muito mais barato do que corrigir depois.
- **B → consequência:** Resolve por enquanto. Júlia só diz: "Os entregadores vão adorar fazer 80 ligações por dia." Ela não parece estar falando sério. *(marca `gambiarra-entrega`)*
  - Consequência futura na situação 16: Cliente -6. “Os entregadores se recusam a ligar para cada cliente. Dois pedidos chegaram no prédio errado.”
  - Post-it da Júlia: Gambiarras transferem o problema para o usuário — e ele percebe.
- **C → consequência:** Você cria um lembrete: "endereço — depois". Júlia olha o lembrete, olha pra você e volta pra mesa dela sem dizer nada. *(marca `requisito-adiado`)*
  - Consequência futura na situação 17: Cliente -9. “Marcelo tentou fazer um pedido de teste para a casa da mãe. O app não deixa digitar o endereço.”
  - Post-it da Júlia: Adiar um requisito essencial não o torna menos essencial.

### 9. A prioridade do projeto

- **Personagem:** Roberto (Chefe) · **Formato:** Conversa presencial · **Horário:** 16:00
- **Conceito:** Priorização — Quando não dá para fazer tudo, separar o essencial do importante e do desejável — junto com o cliente — garante que o que for entregue tenha valor.

**Contexto:** Roberto aponta para o quadro branco, onde alguém listou todas as funcionalidades pedidas até agora.

> Catorze funcionalidades. Três dias.
>
> Eu não sou bom de matemática, mas isso aí não fecha.
>
> O que vai primeiro?

*Variação se `mvp`:*  “Ainda bem que você cortou o escopo ontem. Mesmo assim, são oito funcionalidades.” “Três dias.” “O que vai primeiro?”

| | Alternativa | Efeitos | Leitura |
|---|---|---|---|
| A | Priorizar com o Marcelo: essencial, importante e desejável. | Cliente +4, Qualidade +8, Energia -6 | boa prática |
| B | Fazer as mais fáceis primeiro para mostrar progresso. | Chefe +7, Qualidade -6, Energia -2 | atalho |
| C | "Você decide, Roberto. Você conhece o cliente." | Chefe +3, Cliente -4, Qualidade -2, Energia +2 | atalho |

- **A → consequência:** Marcelo coloca "pedir pão" em essencial e, depois de muita conversa, o ranking em desejável. Roberto tira foto do quadro: "Isso aqui eu entendo." *(marca `priorizou`)*
  - Post-it da Júlia: Priorizar com o cliente transforma uma lista impossível em um plano possível.
- **B → consequência:** Em duas horas, seis funcionalidades "prontas": cor do botão, tela sobre, rodapé… Roberto vibra com o gráfico. O pedido de pão ainda não funciona. *(marca `facil-primeiro`)*
  - Post-it da Júlia: Progresso visível não é o mesmo que valor entregue.
- **C → consequência:** Roberto escolhe a tela de login como prioridade número um. "Primeira impressão é tudo." O Marcelo vai ver uma tela de login muito bonita.
  - Post-it da Júlia: Prioridade definida sem o cliente reflete a opinião de quem decidiu, não o valor do produto.

### 10. A documentação

- **Personagem:** Júlia (Colega experiente) · **Formato:** Mensagem instantânea · **Horário:** 17:30
- **Conceito:** Especificação de requisitos — Registrar o que foi combinado — com critérios de aceitação claros — cria uma referência que protege a equipe e o cliente quando a memória falhar.

**Contexto:** O dia está acabando. Júlia manda uma mensagem curta.

> Vai documentar o que combinaram hoje?
>
> Ou vai confiar na memória do Marcelo?
>
> Só perguntando :)

| | Alternativa | Efeitos | Leitura |
|---|---|---|---|
| A | Escrever um documento curto com requisitos e critérios, e pedir o "ok" do Marcelo. | Cliente +2, Qualidade +10, Energia -8 | boa prática |
| B | Mandar um resumo rápido por mensagem. | Qualidade +4, Energia -2 | atalho |
| C | Pular. Código bem feito se explica sozinho. | Chefe +3, Qualidade -6, Energia +4 | arriscado |

- **A → consequência:** Duas páginas, linguagem simples, cada item com "como saber que está pronto". Marcelo responde: "Aprovado! Nunca ninguém me mandou isso." *(marca `documentou`)*
  - Post-it da Júlia: Um documento curto, aprovado pelo cliente, vira a régua para mudanças e para a entrega.
- **B → consequência:** Marcelo responde com um "show" e um áudio de 2 minutos sobre outra coisa. Pelo menos ficou registrado em algum lugar. *(marca `resumo-mensagem`)*
  - Post-it da Júlia: Um resumo já ajuda, mas sem critérios claros fica difícil saber quando algo está pronto.
- **C → consequência:** Você sai no horário, leve. Júlia visualiza a mensagem e não responde. Isso é pior do que se ela tivesse respondido. *(marca `sem-doc`)*
  - Post-it da Júlia: O código mostra o que o sistema faz, não o que o cliente pediu.

## Quarta-feira — Tudo mudou

### 11. O cliente mudou de ideia

- **Personagem:** Marcelo (Cliente) · **Formato:** E-mail · **Horário:** 08:55
- **Conceito:** Gerenciamento de mudanças — Mudanças são normais — o problema é aceitá-las sem entender o impacto. Toda mudança tem custo em prazo, dinheiro ou qualidade, e alguém precisa decidir conscientemente.

**Contexto:** O e-mail chegou às 6h da manhã. O Marcelo acorda junto com os pães.

> Pensei melhor essa noite
>
> Em vez de delivery, que tal ASSINATURA de pão? O cliente paga por mês e recebe todo dia
>
> É uma mudança pequena né? É só trocar o botão

| | Alternativa | Efeitos | Leitura |
|---|---|---|---|
| A | Analisar o impacto e mostrar o custo e o prazo da mudança. | Cliente -2, Qualidade +6, Energia -6 | boa prática |
| B | Aceitar na hora. O cliente sempre tem razão. | Cliente +8, Qualidade -8, Energia -8 | arriscado |
| C | Recusar: o combinado foi delivery. | Chefe +2, Cliente -10, Energia +2 | atalho |

- **A → consequência:** Você mostra que "trocar o botão" muda pagamento, cadastro e entregas. Marcelo fica surpreso: "Tudo isso?" Ele decide que a assinatura vem na versão 2. *(marca `analisou-impacto`)*
  - Memória — se `documentou`: Cliente +5. “Você abre o documento que ele aprovou ontem e mostra o que muda. Marcelo ri sem graça: "É, eu aprovei isso mesmo…" A assinatura vai para a versão 2, sem briga.”
  - Post-it da Júlia: Análise de impacto transforma "é só um botão" em uma decisão informada.
- **B → consequência:** Marcelo manda "VOCÊ É O MELHOR!!!". Você começa a reescrever pagamento, cadastro e entregas. Não era só o botão. *(marca `mudanca-sem-analise`)*
  - Post-it da Júlia: Aceitar mudanças sem análise faz o projeto mudar de rumo sem ninguém perceber o custo.
- **C → consequência:** Marcelo responde só com "ok." — com ponto final. Quem conhece o Marcelo sabe que isso é grave.
  - Memória — se `documentou`: Cliente +6. “Você recusa educadamente, citando o documento aprovado. Marcelo fica chateado, mas reconhece: "Combinado é combinado."”
  - Post-it da Júlia: Recusar sem conversar protege o escopo, mas desgasta a relação.

### 12. A mensagem fora do expediente

- **Personagem:** Roberto (Chefe) · **Formato:** Notificação no celular · **Horário:** 22:47
- **Conceito:** Acordos de comunicação — Projetos saudáveis definem canais e horários de comunicação. Urgência real é rara; quando tudo é urgente, nada é planejado.

**Contexto:** Quarta, quase onze da noite. Você está de pijama, no sofá. O celular vibra.

> Tá acordado?
>
> Rapidinho: dá pra subir aquela tela hoje ainda?
>
> Seria ótimo pro diretor ver amanhã cedo.

| | Alternativa | Efeitos | Leitura |
|---|---|---|---|
| A | Não responder agora. Amanhã cedo, resolver primeiro isso. | Chefe -4, Energia +6 | boa prática |
| B | Abrir o notebook e trabalhar até resolver. | Chefe +8, Qualidade -4, Energia -18 · hora extra | arriscado |
| C | Responder curto: "Vi agora. Amanhã às 9h eu resolvo." | Chefe +1, Energia -2 | boa prática |

- **A → consequência:** Você dorme. Às 9h em ponto a tela está no ar. Roberto comenta: "Achei que você ia ver ontem." O diretor só abriu o link às 11h. *(marca `respeitou-limite`)*
  - Post-it da Júlia: Respeitar o próprio descanso e entregar cedo no dia seguinte costuma atender a necessidade real.
- **B → consequência:** Às 2h14 a tela está no ar, com dois erros que você só vai ver de manhã. Roberto manda um "top" às 6h. Agora ele sabe que você responde de madrugada. *(marca `madrugada`)*
  - Consequência futura na situação 14: Energia -7. “Desde a madrugada de quarta, o Roberto manda mensagem toda noite. "Já que você tá acordado…"”
  - Post-it da Júlia: Trabalho na madrugada costuma sair com mais erros e ensina a todos que isso é normal.
- **C → consequência:** Roberto responde "fechado". Dois minutos de celular, uma noite inteira de sono. Ele parece ter entendido o recado. *(marca `limite-educado`)*
  - Post-it da Júlia: Uma resposta curta com prazo claro alinha expectativas sem abrir mão do descanso.

### 13. O prazo impossível

- **Personagem:** Roberto (Chefe) · **Formato:** Reunião · **Horário:** 10:15
- **Conceito:** Negociação de escopo e prazo — Prazo, escopo e qualidade estão ligados: se um aumenta, algo precisa ceder. Negociar é mostrar essas trocas e deixar a escolha explícita.

**Contexto:** A reunião de emergência é a terceira da semana. Roberto fecha a porta.

> O Marcelo ligou pro diretor.
>
> Ele quer a assinatura de pão também. Até sexta.
>
> Isso não fica pronto até sexta? Eu disse que ficava.

*Variação se `analisou-impacto`:*  “O Marcelo ligou pro diretor. Ele leu a sua análise de impacto…” “…e agora quer a assinatura numa versão "mini". Até sexta.” “Dá pra fazer algo assim?”

| | Alternativa | Efeitos | Leitura |
|---|---|---|---|
| A | Negociar: se a assinatura entra, o que sai? | Chefe +2, Cliente +2, Qualidade +6, Energia -4 | boa prática |
| B | Aceitar e fazer hora extra todos os dias. | Chefe +9, Qualidade -6, Energia -18 · hora extra | arriscado |
| C | "É impossível." E parar por aí. | Chefe -10, Cliente -4, Energia +2 | atalho |

- **A → consequência:** Você coloca as duas listas lado a lado. O ranking e a tela "sobre nós" saem. Roberto liga pro Marcelo, que aceita. "Por que ninguém faz assim?", pergunta o Roberto. *(marca `negociou`)*
  - Memória — se `priorizou`: Chefe +4
  - Post-it da Júlia: Trocar escopo por escopo mantém o prazo sem sacrificar qualidade nem pessoas.
- **B → consequência:** Roberto sai aliviado. Você cancela o futebol de quinta e a janta de sexta. A semana fica mais longa. *(marca `hora-extra-semana`)*
  - Memória — se `escopo-inflado`: Energia -4
  - Post-it da Júlia: Hora extra como plano (e não exceção) esconde que o escopo não cabe no prazo.
- **C → consequência:** Roberto te encara por longos segundos. "Impossível eu sei que é. Eu queria uma solução." A reunião acaba sem plano.
  - Post-it da Júlia: Dizer "não" sem alternativa deixa o problema todo para o outro lado.

### 14. O conflito com a equipe

- **Personagem:** Júlia (Colega experiente) · **Formato:** Conversa presencial · **Horário:** 14:30
- **Conceito:** Responsabilidades e rastreabilidade — Saber quem é responsável por cada requisito evita promessas cruzadas. Comunicação interna também é parte da engenharia de requisitos.

**Contexto:** Júlia chega na sua mesa com o notebook aberto. Ela não está sorrindo.

> Você prometeu pro Marcelo que o pagamento ficava pronto amanhã.
>
> O pagamento é a minha parte. Ninguém me perguntou.
>
> Eu descobri pelo grupo do cliente.

*Variação se `aliada-julia`:*  “Ei, eu gosto de trabalhar com você. Por isso vou falar direto.” “Você prometeu pro Marcelo o pagamento pra amanhã. É a minha parte.” “Me pergunta antes, tá?”

| | Alternativa | Efeitos | Leitura |
|---|---|---|---|
| A | Pedir desculpas e replanejar junto com ela. | Qualidade +6, Energia -4 | boa prática |
| B | Explicar que o Roberto pressionou e seguir em frente. | Chefe +2, Qualidade -4, Energia -1 | atalho |
| C | Levar o assunto ao Roberto para ele decidir. | Chefe -4, Qualidade -2, Energia -4 | atalho |

- **A → consequência:** Vocês ajustam o plano: o pagamento fica para sexta de manhã, e você avisa o Marcelo. Júlia relaxa os ombros. "Valeu por não se fazer de desentendido." *(marca `paz-julia`)*
  - Post-it da Júlia: Assumir o erro e replanejar junto fortalece a equipe e o plano.
- **B → consequência:** Júlia respira fundo. "Entendi." Ela volta pra mesa e coloca os fones. Pelo resto do dia, os fones não saem. *(marca `atrito-julia`)*
  - Post-it da Júlia: Explicar a pressão não resolve o problema de quem ficou de fora da decisão.
- **C → consequência:** Roberto escuta os dois por um minuto e diz: "Vocês são adultos, resolvam." Agora o clima está estranho e o problema continua lá. *(marca `atrito-julia`)*
  - Post-it da Júlia: Escalar um conflito que dava para resolver diretamente cansa a liderança e a relação.

### 15. As consequências de uma promessa

- **Personagem:** Roberto (Chefe) · **Formato:** Conversa presencial · **Horário:** 17:20
- **Conceito:** Análise de impacto — Decisões passadas criam compromissos. Rever o que foi prometido diante das mudanças da semana é o que permite ajustar o plano antes que ele quebre.

**Contexto:** Fim da quarta. Roberto puxa uma cadeira e senta do seu lado, o que nunca é bom sinal.

> Lembra da segunda-feira?
>
> Você me disse uma coisa sobre sexta.
>
> Quero saber se ainda está de pé.

*Variação se `promessa-sexta`:*  “Lembra da segunda? "Fica sim, pode contar comigo."” “Eu contei. Pro diretor. Pro Marcelo. Pra minha mãe.” “Tá tudo pronto pra sexta, né? TUDO?”

*Variação se `promessa-realista` OU `estimou`:*  “Lembra da segunda? Você foi realista comigo.” “Na hora eu não gostei. Hoje eu agradeço.” “Como estamos?”

| | Alternativa | Efeitos | Leitura |
|---|---|---|---|
| A | Mostrar o status real: o que está pronto, o que falta e os riscos. | Chefe +2, Qualidade +4, Energia -3 | boa prática |
| B | Garantir que sim, custe o que custar. | Chefe +6, Qualidade -6, Energia -16 · hora extra | arriscado |
| C | Explicar que o cliente mudou tudo no meio do caminho. | Chefe -2, Cliente -6, Energia -1 | atalho |

- **A → consequência:** Roberto lê a lista em silêncio. "Tá. Isso eu consigo explicar pro diretor." Ele sai com um plano em vez de uma surpresa. *(marca `transparente`)*
  - Memória — se `promessa-sexta`: Chefe -12. “Roberto fica vermelho. "Você me disse TUDO na segunda!" Ele sai bufando… mas leva sua lista para ajustar as expectativas do diretor.”
  - Memória — se `promessa-realista` OU `estimou`: Chefe +6. “Roberto confere a lista com o que você prometeu na segunda. Bate. "Sabe quantos novatos acertam a estimativa? Nenhum."”
  - Post-it da Júlia: Transparência sobre riscos dá tempo para todos reagirem.
- **B → consequência:** Roberto sorri. Você janta na mesa do escritório, olhando o código. A conta da promessa chegou, e quem pagou foi seu sono.
  - Memória — se `promessa-sexta`: Chefe +4
  - Post-it da Júlia: Sustentar uma promessa irreal com esforço extremo troca um problema visível por um invisível.
- **C → consequência:** Roberto cruza os braços. "Cliente sempre muda. A pergunta é o que você fez quando ele mudou." Sem registro, fica a sua palavra contra a do Marcelo.
  - Memória — se `documentou` OU `analisou-impacto`: Chefe +7, Cliente +3. “Você mostra o documento aprovado e a análise de cada mudança. Roberto assobia. "Com isso aqui eu converso com qualquer diretor."”
  - Post-it da Júlia: Sem registro das mudanças, justificar atrasos vira opinião.

## Quinta-feira — O projeto deu ruim

### 16. O sistema apresentou erros

- **Personagem:** Júlia (Colega experiente) · **Formato:** Notificação no celular · **Horário:** 08:41
- **Conceito:** Verificação — Verificar é conferir se o sistema foi construído do jeito certo: faz o que a especificação diz, sem erros. Testes encontram problemas antes do cliente.

**Contexto:** Você ainda está tirando o casaco quando o alerta toca. A Júlia manda um print logo em seguida.

> O app está vendendo pão de queijo por R$ -3,00.
>
> Sim, negativo. A padaria está pagando para as pessoas levarem pão.
>
> Já tem fila na porta.

| | Alternativa | Efeitos | Leitura |
|---|---|---|---|
| A | Escrever um teste que reproduz o erro e corrigir com calma. | Chefe -2, Qualidade +10, Energia -7 | boa prática |
| B | Corrigir só o preço errado, rapidinho. | Chefe +4, Qualidade -4, Energia -2 | atalho |
| C | Pedir à Júlia para revisar o código junto com você. | Qualidade +7, Energia -4 | boa prática |

- **A → consequência:** O teste revela mais dois preços errados que ninguém tinha visto. Corrigidos os três, o teste agora vigia isso para sempre. *(marca `testou`)*
  - Post-it da Júlia: Um teste que reproduz o erro garante que ele não volte.
- **B → consequência:** Pão de queijo volta a custar R$ 0,90. O sonho de creme, que ninguém olhou, continua custando R$ 0,00.
  - Post-it da Júlia: Corrigir só o sintoma deixa a causa escondida.
- **C → consequência:** Em dupla, vocês acham a causa: um sinal de menos no cálculo do desconto. Júlia: "Clássico." *(marca `par`)*
  - Memória — se `paz-julia` OU `aliada-julia`: Qualidade +4
  - Memória — se `atrito-julia`: Qualidade -5. “Júlia tira um fone só: "Tô ocupada agora." Você acha o erro sozinho, duas horas depois.”
  - Post-it da Júlia: Revisão em par encontra erros que quem escreveu o código não enxerga.

### 17. O cliente não gostou do resultado

- **Personagem:** Marcelo (Cliente) · **Formato:** Reunião · **Horário:** 11:00
- **Conceito:** Validação — Validar é conferir se construímos a coisa certa: o que resolve o problema real do cliente. Um sistema sem erros ainda pode não servir para nada.

**Contexto:** Marcelo testa o app no próprio celular, com a tela a dez centímetros do rosto. Ele fica quieto por muito tempo.

> Ficou ótimo.
>
> Só que não.
>
> Não sei explicar. Não tem cara de padaria.

*Variação se `prototipo`:*  “Ficou parecido com o desenho que a gente fez, gostei.” “Mas… agora que tô usando, faltou alguma coisa.” “Não sei explicar. Não tem cara de padaria.”

| | Alternativa | Efeitos | Leitura |
|---|---|---|---|
| A | Perguntar o que, especificamente, não atende ao que foi combinado. | Cliente +4, Qualidade +6, Energia -4 | boa prática |
| B | Refazer tudo do jeito que ele descrever agora. | Cliente +6, Qualidade -8, Energia -14 · hora extra | arriscado |
| C | Defender o trabalho: está tecnicamente correto. | Chefe +2, Cliente -9, Energia -1 | atalho |

- **A → consequência:** Item por item, aparece o problema: as fotos são de banco de imagem. "Esse pão não é o meu pão!" Fotos reais da padaria resolvem. Ufa. *(marca `validou`)*
  - Memória — se `documentou`: Cliente +5. “Com o documento aprovado na mão, vocês conferem item por item. Tudo bate — só faltam as fotos reais do pão dele. Marcelo fica aliviado.”
  - Post-it da Júlia: Transformar "não gostei" em pontos específicos torna a crítica resolvível.
- **B → consequência:** Marcelo descreve um app completamente novo. Você refaz as telas até as 21h. Na manhã seguinte, ele diz que preferia a versão antiga.
  - Post-it da Júlia: Refazer sem entender o motivo da insatisfação gera mais retrabalho, não satisfação.
- **C → consequência:** "Correto pra quem?", pergunta o Marcelo. Ele guarda o celular no bolso do avental e encerra a reunião.
  - Post-it da Júlia: Estar tecnicamente correto não basta se o produto não resolve o problema do cliente.

### 18. O colega cometeu um erro

- **Personagem:** Júlia (Colega experiente) · **Formato:** Mensagem instantânea · **Horário:** 15:12
- **Conceito:** Gestão de defeitos e qualidade — Erros acontecem. Qualidade é ter processo para detectar, registrar e corrigir — e uma equipe que fala dos problemas em vez de escondê-los.

**Contexto:** Uma mensagem privada, digitada claramente com as mãos tremendo.

> Preciso de ajuda.
>
> Rodei um comando errado e apaguei todos os pedidos de teste do Marcelo.
>
> Os que ele ia usar na demo de amanhã.

| | Alternativa | Efeitos | Leitura |
|---|---|---|---|
| A | Ajudar a corrigir e combinar com ela de contar ao Roberto juntos. | Chefe +3, Qualidade +6, Energia -6 | boa prática |
| B | Avisar o Roberto imediatamente, antes de tudo. | Chefe +4, Qualidade +2, Energia -2 | atalho |
| C | Fingir que não viu a mensagem. | Qualidade -8, Energia +2 | arriscado |

- **A → consequência:** Vocês restauram o backup em uma hora e explicam ao Roberto o que aconteceu e o que muda para não repetir. Ele só pede: "Coloca isso no checklist." *(marca `ajudou-julia`)*
  - Consequência futura na situação 20: Qualidade +5, Energia +4. “Júlia não esqueceu a ajuda: ela revisou sozinha todo o fluxo de pagamento pra você.”
  - Post-it da Júlia: Corrigir e comunicar com transparência transforma um erro em melhoria de processo.
- **B → consequência:** Roberto agradece o aviso e chama a Júlia. Os pedidos são restaurados. Ela não comenta nada, mas o almoço de amanhã você vai comer sozinho. *(marca `atrito-julia`)*
  - Post-it da Júlia: Comunicar o problema é certo; fazer isso sem a pessoa envolvida desgasta a confiança da equipe.
- **C → consequência:** Você deixa a mensagem no "visto". Júlia tenta resolver sozinha até tarde. Ninguém sabe se deu certo. *(marca `ignorou-erro`)*
  - Consequência futura na situação 21: Chefe -8, Cliente -4. “No meio da demo, a lista de pedidos aparece vazia. "Cadê meus pedidos?", pergunta o Marcelo.”
  - Post-it da Júlia: Ignorar um problema conhecido é garantir que ele vai reaparecer na pior hora.

### 19. Entregar rápido ou entregar certo

- **Personagem:** Roberto (Chefe) · **Formato:** Conversa presencial · **Horário:** 16:50
- **Conceito:** Custo do retrabalho — Corrigir um erro depois da entrega custa muito mais do que antes. Entregar em partes — só o que está testado — equilibra velocidade e qualidade.

**Contexto:** Roberto aparece com a jaqueta na mão, já de saída.

> Sobe tudo pra produção hoje.
>
> Se tiver erro, a gente corrige depois.
>
> O diretor quer ver funcionando amanhã cedo.

| | Alternativa | Efeitos | Leitura |
|---|---|---|---|
| A | Subir só o que está pronto e testado, avisando o que falta. | Chefe +2, Cliente +2, Qualidade +6, Energia -4 | boa prática |
| B | Subir tudo hoje, como ele pediu. | Chefe +8, Qualidade -10, Energia -4 | arriscado |
| C | Pedir mais um dia para testar tudo. | Chefe -8, Qualidade +8, Energia -2 | atalho |

- **A → consequência:** Pedido e pagamento sobem hoje. Ranking e assinatura ficam para a próxima. Roberto lê o aviso duas vezes e responde: "Justo." *(marca `entrega-honesta`)*
  - Post-it da Júlia: Entrega parcial honesta mostra progresso real sem colocar o cliente em risco.
- **B → consequência:** Tudo no ar às 18h. Roberto vai embora feliz. Às 18h07 chega o primeiro e-mail de cliente com o assunto "?????". *(marca `subiu-tudo`)*
  - Memória — se `testou`: Qualidade +5
  - Consequência futura na situação 21 (se sem `testou`): Chefe -6, Cliente -6. “Um dos recursos que subiu sem teste travou bem quando o diretor estava olhando.”
  - Post-it da Júlia: "Corrige depois" costuma significar "corrige na frente do cliente".
- **C → consequência:** Roberto suspira tão alto que a sala inteira escuta. "Um dia. UM." Você ganha tempo, mas gasta crédito com ele.
  - Post-it da Júlia: Pedir mais prazo pode ser necessário, mas sem proposta parcial soa como atraso.

### 20. A última oportunidade

- **Personagem:** Patrícia (RH) · **Formato:** Comunicado do RH · **Horário:** 17:55
- **Conceito:** Critérios de aceitação — Combinar antes como o resultado será avaliado — pelo chefe ou pelo cliente — evita surpresas no dia da entrega.

**Contexto:** Um comunicado do RH chega com cópia para o Roberto.

> Olá! Tudo bem?
>
> Amanhã faremos sua avaliação de experiência. É só uma conversinha rápida!
>
> Você tem esta noite para se preparar como achar melhor. Abraços, Patrícia.

*Variação se Chefe < 45:*  “Olá! Tudo bem?” “O Roberto compartilhou algumas… preocupações. Nada demais! Só uma conversinha rápida amanhã.” “Use esta noite com sabedoria. Abraços, Patrícia.”

| | Alternativa | Efeitos | Leitura |
|---|---|---|---|
| A | Pedir ao Roberto um feedback direto e o que ele espera de amanhã. | Chefe +8, Energia -4 | boa prática |
| B | Montar com o Marcelo uma lista do que precisa funcionar na demo. | Cliente +7, Qualidade +5, Energia -7 | boa prática |
| C | Desligar tudo e descansar para chegar inteiro. | Energia +16 | boa prática |

- **A → consequência:** Roberto se surpreende com a pergunta. Fala por dez minutos, quase calmo. Você descobre que ele só quer ver o pedido de pão funcionando na frente do diretor. *(marca `pediu-feedback`)*
  - Post-it da Júlia: Perguntar os critérios de avaliação é aplicar engenharia de requisitos à própria carreira.
- **B → consequência:** Marcelo lista cinco coisas. Você confere uma a uma. Quatro funcionam; a quinta você arruma em vinte minutos. Agora existe uma régua clara para amanhã. *(marca `checklist-aceite`)*
  - Post-it da Júlia: Uma lista de critérios de aceitação combinada antes da demonstração evita surpresas.
- **C → consequência:** Você janta com calma, dorme oito horas e acorda antes do despertador. O problema continua lá, mas você também. *(marca `descansou`)*
  - Post-it da Júlia: Descanso também é estratégia: decisões importantes pedem cabeça descansada.

## Sexta-feira — A reunião decisiva

### 21. A demonstração do projeto

- **Personagem:** Roberto (Chefe) · **Formato:** Reunião · **Horário:** 10:00
- **Conceito:** Demonstração e validação — Uma boa demonstração segue os cenários que o cliente combinou. Mostrar o que ele precisa — e não tudo o que existe — é o que gera confiança.

**Contexto:** Sala cheia: Roberto, o diretor, Marcelo e uma bandeja de sonhos. O projetor demora três tentativas para ligar.

> Pessoal, vamos ver o PãoJá funcionando.
>
> (baixinho, pra você:) Não me faz passar vergonha.
>
> Pode começar.

| | Alternativa | Efeitos | Leitura |
|---|---|---|---|
| A | Demonstrar o caminho principal: pedir, pagar e receber o pão. | Cliente +6, Qualidade +4, Energia -4 | boa prática |
| B | Mostrar tudo, inclusive o que ainda está pela metade. | Chefe +4, Cliente +2, Qualidade -6, Energia -4 | arriscado |
| C | Deixar o Roberto apresentar. Ele é o chefe. | Chefe +4, Cliente -4, Energia +2 | atalho |

- **A → consequência:** Você faz um pedido de verdade. Dois minutos depois, a notificação "Fornada saindo!" pisca na tela. O diretor ri. Marcelo aplaude de pé.
  - Memória — se `checklist-aceite`: Cliente +5, Chefe +3. “Você segue a lista que montou com o Marcelo, item por item. Cada "check" arranca um aceno dele. O diretor pergunta quem organizou a demo.”
  - Post-it da Júlia: Demonstrar o fluxo principal prova que o sistema resolve o problema central.
- **B → consequência:** Impressiona por uns quinze minutos, até o ranking mostrar "undefined" em primeiro lugar. O diretor pergunta quem é Undefined.
  - Memória — se `pao-3d`: Cliente +3
  - Post-it da Júlia: Mostrar funções incompletas cria expectativas e evidencia falhas na frente de quem decide.
- **C → consequência:** Roberto clica no botão errado, abre a tela de login e passa 6 minutos elogiando a tela de login. Marcelo boceja.
  - Post-it da Júlia: Quem construiu e conversou com o cliente costuma ser quem melhor demonstra o valor.

### 22. O pedido de última hora

- **Personagem:** Marcelo (Cliente) · **Formato:** Mensagem instantânea · **Horário:** 15:48
- **Conceito:** Controle de escopo — Pedidos de última hora são mudanças como qualquer outra. Registrar, estimar e planejar protege a entrega que acabou de ser aprovada.

**Contexto:** Faltando pouco para o fim do expediente, o Marcelo manda mensagem.

> Amei a demo!!!
>
> Só uma coisinha: dá pra colocar um botão de Pix com cashback hoje ainda?
>
> É só um botão

| | Alternativa | Efeitos | Leitura |
|---|---|---|---|
| A | Registrar como pedido da próxima versão, já com uma estimativa. | Chefe +2, Cliente +2, Qualidade +4, Energia -2 | boa prática |
| B | Fazer na hora. É só um botão. | Cliente +8, Qualidade -10, Energia -12 · hora extra | arriscado |
| C | Recusar: o projeto foi entregue, ponto. | Cliente -8, Energia +2 | atalho |

- **A → consequência:** Você responde em 5 minutos com uma estimativa e uma data. Marcelo: "Nossa, profissional!" O Pix com cashback vai para a próxima versão.
  - Post-it da Júlia: Registrar e estimar mudanças tardias mantém o cliente ouvido e a entrega protegida.
- **B → consequência:** Não era só um botão. Às 19h o Pix funciona; o cashback devolve 100% do valor. O Marcelo ainda não percebeu.
  - Memória — se `testou`: Qualidade +5
  - Post-it da Júlia: Mudanças feitas às pressas depois da validação quebram o que já tinha sido aprovado.
- **C → consequência:** Marcelo responde com um áudio de 4 minutos. Você não abre. Algumas coisas é melhor não saber.
  - Post-it da Júlia: Recusar sem oferecer um caminho encerra a conversa, mas não o problema.

### 23. A aprovação do cliente

- **Personagem:** Marcelo (Cliente) · **Formato:** Reunião · **Horário:** 16:30
- **Conceito:** Aceite formal — O aceite é o momento em que o cliente confirma, com base nos critérios combinados, que o sistema atende ao que foi pedido. Sem critérios, o aceite vira um palpite.

**Contexto:** Marcelo volta à sala para assinar o termo de aceite. Ele segura a caneta como quem segura uma decisão importante.

> Então é isso? Eu assino e acabou?
>
> Tô feliz, mas com medo de esquecer alguma coisa.
>
> É exatamente isso que eu quero. Eu acho.

| | Alternativa | Efeitos | Leitura |
|---|---|---|---|
| A | Revisar critério por critério com ele antes da assinatura. | Cliente +6, Qualidade +6, Energia -4 | boa prática |
| B | "Qualquer coisa, me avisa!" — e considerar aprovado. | Chefe +2, Cliente -6 | atalho |
| C | Oferecer uma semana de suporte grátis para garantir a assinatura. | Chefe -6, Cliente +10, Energia -6 | atalho |

- **A → consequência:** Item por item, Marcelo marca "ok". Ele assina com convicção e tira foto do papel para mostrar à Dona Cida.
  - Memória — se `sem-doc`: Cliente -4, Qualidade -4. “Você procura os critérios… e lembra que nunca os escreveu. Vocês improvisam uma lista na hora. Marcelo assina, mas com cara de dúvida.”
  - Post-it da Júlia: Revisar critérios no aceite transforma a assinatura em uma confirmação real.
- **B → consequência:** Marcelo assina meio sem jeito. Na porta, ele volta: "Ah, e aquele negócio do endereço…" Você sorri e acena.
  - Post-it da Júlia: Um aceite sem conferência deixa dúvidas que voltam como reclamação.
- **C → consequência:** Marcelo assina na hora, radiante. Roberto descobre a semana grátis pela assinatura do e-mail e faz um barulho que não é uma palavra.
  - Post-it da Júlia: Concessões fora do combinado agradam o cliente, mas têm custo para a empresa.

### 24. A avaliação do chefe

- **Personagem:** Roberto (Chefe) · **Formato:** Conversa presencial · **Horário:** 17:05
- **Conceito:** Lições aprendidas — Fechar um ciclo olhando o que foi entregue, o que deu errado e o que melhorar é o que transforma experiência em aprendizado — para pessoas e projetos.

**Contexto:** Roberto chama você para a sala dele. Ele fecha a porta, mas não a persiana.

> Senta aí.
>
> Foi uma semana e tanto.
>
> Me fala: como você acha que foi?

*Variação se Chefe ≥ 75:*  “Senta aí. Quer um café?” “Foi uma semana e tanto. Eu vi.” “Me fala: como você acha que foi?”

*Variação se Chefe < 45:*  “Senta.” “Eu vou ser sincero, foi uma semana difícil.” “Me convence do contrário.”

| | Alternativa | Efeitos | Leitura |
|---|---|---|---|
| A | Mostrar o que foi entregue, o que deu errado e o que aprendeu. | Chefe +6, Energia -2 | boa prática |
| B | Aproveitar para pedir um aumento. | Chefe -6 | atalho |
| C | Agradecer e ouvir as críticas sem se justificar. | Chefe +4, Energia +2 | boa prática |

- **A → consequência:** Roberto escuta sem interromper — um recorde. "Pouca gente fala do que deu errado. Gostei."
  - Memória — se `documentou` OU `priorizou`: Chefe +4
  - Post-it da Júlia: Uma retrospectiva honesta, com dados, gera confiança mesmo quando nem tudo deu certo.
- **B → consequência:** Roberto ri. Depois percebe que não era piada. "Vamos com calma, você chegou na segunda."
  - Memória — se Chefe ≥ 80: Chefe +8. “Roberto ri, depois pensa. "Sabe que eu gosto de gente que sabe o próprio valor? Vou levar isso adiante."”
  - Post-it da Júlia: Saber o momento de negociar também é ler o contexto dos stakeholders.
- **C → consequência:** Roberto lista três críticas e dois elogios. Você anota tudo. Ele parece surpreso por não ter que discutir.
  - Post-it da Júlia: Ouvir feedback sem defesa é a forma mais rápida de entender o que esperam de você.

### 25. A reunião com o RH

- **Personagem:** Patrícia (RH) · **Formato:** Comunicado do RH · **Horário:** 17:40
- **Conceito:** Encerramento e entrega — Entregar não é só publicar o sistema: é fechar o ciclo com quem avalia, registrar resultados e combinar os próximos passos.

**Contexto:** Patrícia te espera com um sorriso, uma pasta e um copo d’água já servido. O copo d’água te preocupa.

> Que bom te ver! Senta, senta.
>
> É só uma conversinha rápida sobre a sua primeira semana.
>
> Antes de eu abrir a pasta: o que você diria sobre você?

*Variação se `aviso-rh-3` OU `aviso-rh-4`:*  “Que bom te ver de novo! Senta, senta.” “A gente já conversou essa semana, né? Pois é.” “Antes de eu abrir a pasta: o que você diria sobre você?”

| | Alternativa | Efeitos | Leitura |
|---|---|---|---|
| A | Fazer um balanço honesto, com acertos e erros. | Chefe +4, Energia -3 | boa prática |
| B | Destacar só os acertos da semana. | Chefe -2 | atalho |
| C | Pedir um plano de desenvolvimento para os próximos meses. | Chefe +2, Energia +4 | boa prática |

- **A → consequência:** Falar dos próprios erros em voz alta é desconfortável. Patrícia anota tudo, sorrindo. Ela sempre sorri, mas dessa vez você tem quase certeza de que é um sorriso bom.
  - Post-it da Júlia: Autoavaliação honesta mostra maturidade — e o RH percebe.
- **B → consequência:** Patrícia escuta com atenção e anota. Depois abre a pasta e lê em voz alta os acertos… e os erros que você não mencionou.
  - Memória — se Qualidade ≥ 75: Chefe +5. “Patrícia confere a pasta enquanto você fala. Os números batem com o que você diz. "Bom, aqui não tem o que discutir."”
  - Memória — se Qualidade < 50: Chefe -4
  - Post-it da Júlia: Esconder erros não os apaga: a avaliação considera tudo o que aconteceu.
- **C → consequência:** Patrícia fecha a pasta, surpresa. "Ninguém nunca me pediu isso na primeira semana." Ela marca uma conversa mensal com você.
  - Post-it da Júlia: Olhar para frente transforma a avaliação em plano.

## Finais

| Final | Critério | Mensagem |
|---|---|---|
| **Funcionário do mês** | Desempenho geral de 80 ou mais, nenhum indicador de trabalho abaixo de 72 e energia acima de 40. | Sua foto vai para o quadro da copa, ao lado da máquina de café. O Marcelo mandou uma cesta de pães com um cartão escrito "VOCÊ ENTENDEU O QUE EU QUERIA (mesmo eu não sabendo)". O Roberto não perguntou nada sobre sexta. Ainda. |
| **Promovido** | Desempenho geral de 70 ou mais, confiança do chefe acima de 68 e energia acima de 25. | Na sexta às 17h58, o Roberto aparece com um crachá novo: "Analista de Requisitos". Ele diz que é "pra ninguém mais começar projeto sem perguntar nada". Você é a pessoa que pergunta. E isso agora é um cargo. |
| **Efetivado** | Desempenho geral de 58 ou mais e confiança do chefe acima de 52. | A Patrícia fecha a pasta e diz: "Bem-vindo de verdade!" Não teve confete, mas teve um contrato. O PãoJá funciona, o Marcelo está satisfeito e você tem uma segunda-feira garantida. |
| **Última chance** | Terminou a semana com o chefe entre 40 e 52 de confiança ou desempenho entre 48 e 58. | Você sobreviveu. Por pouco. A Patrícia sorri e anuncia: "Vamos estender seu período de experiência!" O Roberto, ao fundo, levanta um dedo: "Uma semana. UMA." |
| **Demitido** | Confiança do chefe abaixo de 40 ou desempenho abaixo de 48 no fim — ou um indicador de trabalho despencou durante a semana. | A Patrícia sorri, como sempre. Ao lado dela, uma caixa de papelão com o seu nome escrito à mão. Ela já tinha separado o grampeador. "Foi uma conversinha rápida, né?" |
| **Esgotado** | Energia chegou a zero durante a semana ou terminou abaixo de 12. | Você dormiu em cima do teclado e acordou com a marca do "Enter" na bochecha. O médico receitou duas semanas de descanso. O PãoJá pode esperar. Você não deveria ter esperado tanto. |
