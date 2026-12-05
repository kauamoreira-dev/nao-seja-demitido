# Roteiro completo — NÃO SEJA DEMITIDO!

> Gerado automaticamente a partir de `src/content` por `scripts/export-roteiro.ts`. Para editar o jogo, edite os arquivos de conteúdo e rode `npm run docs:roteiro`.

Três profissões, 10 decisões cada, em dois turnos de 5 com um intervalo no meio. Efeitos listados são os valores **base**; variações por escolhas anteriores aparecem em "Memória". Regras em [REGRAS.md](REGRAS.md).


## Programador — Sinergia Digital S.A.

Seu projeto: o PãoJá, app de delivery da padaria do Marcelo. O Roberto quer pronto até sexta. O Marcelo ainda não sabe o que quer.

**Elenco:** Roberto (Chefe), Marcelo (Cliente), Júlia (Colega). **Intervalo:** Fim de semana.

### Turno 1: Começo do projeto

#### 1. Seu primeiro projeto

- **Personagem:** Roberto · **Formato:** Conversa presencial · **Horário:** 09:04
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

- **A → reação:** Roberto bufa, mas responde: o Marcelo decide, a sócia dele, Dona Cida, opina em tudo, os entregadores usam o app o dia inteiro e os clientes só querem pão quente. Você anota tudo. *(marca `mapeou-stakeholders`)*
  - Dica: Mapear stakeholders logo no início evita descobrir no fim que alguém importante foi esquecido.
- **B → reação:** Roberto sorri: "Gostei da atitude!" Em uma hora você tem uma tela de login linda. Só não sabe ainda para que serve o resto do app. *(marca `comecou-sem-entender`)*
  - Dica: Começar a construir sem entender o problema agrada no começo, mas costuma gerar retrabalho.
- **C → reação:** Júlia gira a cadeira: "Pergunta boa. O Marcelo já trocou de ideia três vezes só no contrato." Ela te passa as anotações da venda. Vocês começam bem. *(marca `aliada-julia`)*
  - Dica: Colegas experientes são fontes de informação valiosas — e também são stakeholders.

#### 2. O pedido confuso

- **Personagem:** Marcelo · **Formato:** E-mail · **Horário:** 10:31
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

- **A → reação:** Marcelo responde em 4 minutos. Descobre-se que "a coisa que pisca" é um aviso de "fornada saindo", e que "sem internet" na verdade era "rápido". *(marca `perguntas-claras`)*
  - Dica: Perguntas objetivas transformam pedidos vagos em requisitos verificáveis.
- **B → reação:** Você decide que "pisca" significa uma animação de neon no app inteiro. O Roberto acha moderno. Ninguém perguntou ao Marcelo. *(marca `suposicoes`)*
  - Memória — se `comecou-sem-entender`: Qualidade -3. “Você tenta encaixar o e-mail no código que já escreveu. O "Uber de pão" vira um formulário de login com uma animação de neon. Nada combina com nada.”
  - Dica: Suposições não confirmadas são requisitos inventados — e o cliente vai notar.
- **C → reação:** A ligação dura 47 minutos. Você ouve a história da padaria desde 1987, mas sai com uma lista clara do que importa. O Roberto pergunta por que você estava "no telefone de novo". *(marca `ligacao`)*
  - Dica: Conversa ao vivo esclarece rápido, mas consome tempo — vale para dúvidas grandes.

#### 3. O orçamento limitado

- **Personagem:** Roberto · **Formato:** Mensagem · **Horário:** 16:12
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

- **A → reação:** Você lista o mínimo que resolve o problema: pedir pão, pagar e receber. Marcelo resmunga que queria "o pacote completo", mas aceita. *(marca `mvp`)*
  - Dica: Um produto mínimo viável entrega valor cedo e cabe no orçamento.
- **B → reação:** Roberto manda um polegar para cima. Marcelo manda um áudio de 3 minutos agradecendo. Ninguém pergunta como você vai fazer o dobro com a metade. *(marca `escopo-inflado`)*
  - Consequência futura na decisão 7: Energia -8, Qualidade -4. “Lembra que você ia "dar um jeito" no orçamento? O jeito chegou: tudo atrasou de uma vez.”
  - Dica: Aceitar escopo maior que o orçamento só adia o problema para o fim do projeto.
- **C → reação:** Marcelo adora poder escolher e fica com a opção menor. Roberto só pergunta: "Desde quando você fala direto com o cliente sobre preço?" *(marca `opcoes-transparentes`)*
  - Dica: Mostrar alternativas com custo claro deixa a decisão com quem tem o poder de decidir.

#### 4. A funcionalidade desnecessária

- **Personagem:** Marcelo · **Formato:** Mensagem · **Horário:** 11:05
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

- **A → reação:** Marcelo demora a responder. "…Nenhum. Mas é bonito." Ele manda um emoji triste e aceita deixar de lado. *(marca `questionou-valor`)*
  - Dica: Perguntar "que problema isso resolve?" corta funcionalidades sem valor com educação.
- **B → reação:** Você passa a tarde modelando um pão francês em 3D. Ele ficou parecendo uma batata. Marcelo amou. *(marca `pao-3d`)*
  - Consequência futura na decisão 9: Qualidade -8, Chefe -3. “O módulo do pão em 3D consome tanta memória que derruba o app em celulares mais simples.”
  - Dica: Funcionalidades "legais" sem propósito aumentam o risco de erros e atrasos.
- **C → reação:** Marcelo fica feliz de ver a ideia "na lista oficial". A lista se chama "Versão 2". Ninguém sabe quando ela chega. *(marca `backlog`)*
  - Dica: Um backlog de ideias futuras acolhe o cliente sem comprometer a entrega atual.

#### 5. A promessa ao chefe

- **Personagem:** Roberto · **Formato:** Conversa presencial · **Horário:** 17:46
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

- **A → reação:** Roberto dá dois tapinhas no seu ombro e anuncia no corredor: "Sexta tá entregue!" Agora todo mundo sabe. *(marca `promessa-sexta`)*
  - Consequência futura na decisão 10: Chefe -8. “Lembra do "fica sim, pode contar comigo"? O Roberto contou pro diretor que vinha TUDO. Não veio tudo.”
  - Dica: Promessas sem estimativa agradam hoje e cobram juros depois.
- **B → reação:** Roberto franze a testa: "Segunda entrega…" Mas anota. Você vai embora com um compromisso que consegue cumprir. *(marca `promessa-realista`)*
  - Consequência futura na decisão 10: Chefe +8. “Você prometeu o essencial, e o essencial está pronto. O Roberto mostra a entrega pro diretor sem suar frio pela primeira vez no ano.”
  - Dica: Dividir a entrega em partes torna o compromisso realista e negociável.
- **C → reação:** Roberto solta um "tá bom…" que claramente significa "não tá bom". Mas amanhã você terá números de verdade. *(marca `estimou`)*
  - Consequência futura na decisão 7: Chefe +7. “Aquela estimativa que você fez com a Júlia? Tá batendo certinho. O Roberto mostrou pro diretor.”
  - Dica: Pedir tempo para estimar irrita no momento, mas gera confiança quando o número se confirma.

### Turno 2: Semana da entrega

#### 6. A documentação

- **Personagem:** Júlia · **Formato:** Mensagem · **Horário:** 17:30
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

- **A → reação:** Duas páginas, linguagem simples, cada item com "como saber que está pronto". Marcelo responde: "Aprovado! Nunca ninguém me mandou isso." *(marca `documentou`)*
  - Dica: Um documento curto, aprovado pelo cliente, vira a régua para mudanças e para a entrega.
- **B → reação:** Marcelo responde com um "show" e um áudio de 2 minutos sobre outra coisa. Pelo menos ficou registrado em algum lugar. *(marca `resumo-mensagem`)*
  - Dica: Um resumo já ajuda, mas sem critérios claros fica difícil saber quando algo está pronto.
- **C → reação:** Você sai no horário, leve. Júlia visualiza a mensagem e não responde. Isso é pior do que se ela tivesse respondido. *(marca `sem-doc`)*
  - Dica: O código mostra o que o sistema faz, não o que o cliente pediu.

#### 7. O cliente mudou de ideia

- **Personagem:** Marcelo · **Formato:** E-mail · **Horário:** 08:55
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

- **A → reação:** Você mostra que "trocar o botão" muda pagamento, cadastro e entregas. Marcelo fica surpreso: "Tudo isso?" Ele decide que a assinatura vem na versão 2. *(marca `analisou-impacto`)*
  - Memória — se `documentou`: Cliente +5. “Você abre o documento que ele aprovou ontem e mostra o que muda. Marcelo ri sem graça: "É, eu aprovei isso mesmo…" A assinatura vai para a versão 2, sem briga.”
  - Dica: Análise de impacto transforma "é só um botão" em uma decisão informada.
- **B → reação:** Marcelo manda "VOCÊ É O MELHOR!!!". Você começa a reescrever pagamento, cadastro e entregas. Não era só o botão. *(marca `mudanca-sem-analise`)*
  - Dica: Aceitar mudanças sem análise faz o projeto mudar de rumo sem ninguém perceber o custo.
- **C → reação:** Marcelo responde só com "ok." — com ponto final. Quem conhece o Marcelo sabe que isso é grave.
  - Memória — se `documentou`: Cliente +6. “Você recusa educadamente, citando o documento aprovado. Marcelo fica chateado, mas reconhece: "Combinado é combinado."”
  - Dica: Recusar sem conversar protege o escopo, mas desgasta a relação.

#### 8. A mensagem fora do expediente

- **Personagem:** Roberto · **Formato:** Notificação no celular · **Horário:** 22:47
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
| B | Abrir o notebook e trabalhar até resolver. | Chefe +8, Qualidade -4, Energia -18 · invade o descanso | arriscado |
| C | Responder curto: "Vi agora. Amanhã às 9h eu resolvo." | Chefe +1, Energia -2 | boa prática |

- **A → reação:** Você dorme. Às 9h em ponto a tela está no ar. Roberto comenta: "Achei que você ia ver ontem." O diretor só abriu o link às 11h. *(marca `respeitou-limite`)*
  - Dica: Respeitar o próprio descanso e entregar cedo no dia seguinte costuma atender a necessidade real.
- **B → reação:** Às 2h14 a tela está no ar, com dois erros que você só vai ver de manhã. Roberto manda um "top" às 6h. Agora ele sabe que você responde de madrugada. *(marca `madrugada`)*
  - Consequência futura na decisão 9: Energia -7. “Desde a madrugada de quarta, o Roberto manda mensagem toda noite. "Já que você tá acordado…"”
  - Dica: Trabalho na madrugada costuma sair com mais erros e ensina a todos que isso é normal.
- **C → reação:** Roberto responde "fechado". Dois minutos de celular, uma noite inteira de sono. Ele parece ter entendido o recado. *(marca `limite-educado`)*
  - Dica: Uma resposta curta com prazo claro alinha expectativas sem abrir mão do descanso.

#### 9. O sistema apresentou erros

- **Personagem:** Júlia · **Formato:** Notificação no celular · **Horário:** 08:41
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

- **A → reação:** O teste revela mais dois preços errados que ninguém tinha visto. Corrigidos os três, o teste agora vigia isso para sempre. *(marca `testou`)*
  - Dica: Um teste que reproduz o erro garante que ele não volte.
- **B → reação:** Pão de queijo volta a custar R$ 0,90. O sonho de creme, que ninguém olhou, continua custando R$ 0,00.
  - Dica: Corrigir só o sintoma deixa a causa escondida.
- **C → reação:** Em dupla, vocês acham a causa: um sinal de menos no cálculo do desconto. Júlia: "Clássico." *(marca `par`)*
  - Memória — se `aliada-julia`: Qualidade +4
  - Dica: Revisão em par encontra erros que quem escreveu o código não enxerga.

#### 10. A demonstração do projeto

- **Personagem:** Roberto · **Formato:** Reunião · **Horário:** 10:00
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

- **A → reação:** Você faz um pedido de verdade. Dois minutos depois, a notificação "Fornada saindo!" pisca na tela. O diretor ri. Marcelo aplaude de pé.
  - Memória — se `documentou`: Cliente +5, Chefe +3. “Você segue os critérios do documento que o Marcelo aprovou, item por item. Cada "check" arranca um aceno dele. O diretor pergunta quem organizou a demo.”
  - Dica: Demonstrar o fluxo principal prova que o sistema resolve o problema central.
- **B → reação:** Impressiona por uns quinze minutos, até o ranking mostrar "undefined" em primeiro lugar. O diretor pergunta quem é Undefined.
  - Memória — se `pao-3d`: Cliente +3
  - Dica: Mostrar funções incompletas cria expectativas e evidencia falhas na frente de quem decide.
- **C → reação:** Roberto clica no botão errado, abre a tela de login e passa 6 minutos elogiando a tela de login. Marcelo boceja.
  - Dica: Quem construiu e conversou com o cliente costuma ser quem melhor demonstra o valor.

### Finais — Programador

| Final | Mensagem |
|---|---|
| **Promovido** | Na sexta às 17h58, o Roberto aparece com um crachá novo: "Analista de Requisitos". Ele diz que é "pra ninguém mais começar projeto sem perguntar nada". Você é a pessoa que pergunta. E isso agora é um cargo. |
| **Sobreviveu** | O PãoJá está no ar, com uns remendos. O Roberto resmunga "dá pro gasto" e te entrega o próximo projeto: um app de oficina mecânica. O cliente se chama Marcelo. Outro Marcelo. |
| **Demitido** | A Patrícia, do RH, sorri como sempre. Ao lado dela, uma caixa de papelão com o seu nome escrito à mão. Ela já tinha separado o grampeador. "Foi uma conversinha rápida, né?" |
| **Esgotado** | Você dormiu em cima do teclado e acordou com a marca do "Enter" na bochecha. O médico receitou duas semanas de descanso. O PãoJá pode esperar. Você não deveria ter esperado tanto. |

## Garçom — Cantina da Dona Lurdes

Primeiro sábado na cantina mais tradicional do bairro. Almoço cheio, jantar lotado e a Dona Lurdes de olho em cada mesa.

**Elenco:** Dona Lurdes (Dona do restaurante), Seu Arnaldo (Cliente), Tião (Cozinheiro). **Intervalo:** Intervalo entre turnos.

### Turno 1: Almoço de sábado

#### 1. O de sempre

- **Personagem:** Seu Arnaldo · **Formato:** Conversa presencial · **Horário:** 11:40
- **Conceito:** Confirmar o pedido — Repetir o pedido em voz alta é conferir se você entendeu o que o cliente quer antes de executar. Um engano descoberto na cozinha custa muito mais que uma pergunta na mesa.

**Contexto:** Primeira mesa do seu primeiro dia. Seu Arnaldo, cliente da mesa 7 há 12 anos, nem abre o cardápio.

> Me vê o de sempre.
>
> Mas sem aquilo que eu não gosto.
>
> Você sabe o que é, né?

| | Alternativa | Efeitos | Leitura |
|---|---|---|---|
| A | Perguntar com educação o que é "o de sempre" e repetir o pedido em voz alta. | Cliente +4, Qualidade +8, Energia -3 | boa prática |
| B | Sorrir, anotar "o de sempre" e torcer para a cozinha saber. | Chefe +4, Qualidade -7, Energia -1 | arriscado |
| C | Ir até a cozinha perguntar ao Tião o que o Seu Arnaldo costuma pedir. | Cliente -2, Qualidade +5, Energia -3 | boa prática |

- **A → reação:** Seu Arnaldo explica, desconfiado: filé à parmegiana, arroz, fritas e NADA de cebola. Você repete tudo. Ele ergue a sobrancelha: "Hm. Esse anota direito." *(marca `confirmou-pedido`)*
  - Dica: Confirmar o pedido custa dez segundos e evita um prato inteiro voltando da mesa.
- **B → reação:** Pedido anotado em tempo recorde. Dona Lurdes elogia sua agilidade. Na comanda está escrito, literalmente, "o de sempre".
  - Consequência futura na decisão 4: Cliente -7. “O "de sempre" chegou cheio de cebola. Seu Arnaldo odeia cebola desde 1998, e todo o salão ficou sabendo.”
  - Dica: Pedido mal definido vira prato errado. A pressa de agora vira retrabalho depois.
- **C → reação:** Tião responde sem tirar os olhos da panela: "Parmegiana sem cebola. Sempre. Há doze anos." A mesa esperou um pouco, mas o pedido sai certo. *(marca `confirmou-pedido`, `aliado-tiao`)*
  - Dica: Quem tem experiência na casa é uma fonte de informação preciosa.

#### 2. A cozinha atrasou

- **Personagem:** Tião · **Formato:** Conversa presencial · **Horário:** 12:25
- **Conceito:** Comunicar atrasos — Quando algo vai atrasar, avisar cedo e com uma previsão honesta mantém a confiança. O silêncio deixa o cliente imaginando o pior.

**Contexto:** Você entra na cozinha. Tem fumaça, barulho de panela e um rádio tocando pagode no volume máximo.

> Catorze comandas, um forno só.
>
> Se alguém me perguntar "falta muito?" de novo, eu peço as contas.
>
> Suas mesas vão esperar uns 30 minutos.

| | Alternativa | Efeitos | Leitura |
|---|---|---|---|
| A | Avisar as mesas da espera e levar um pãozinho de cortesia. | Chefe -3, Cliente +6, Energia -4 | boa prática |
| B | Pedir ao Tião para passar as suas comandas na frente. | Cliente +4, Qualidade -5, Energia -1 | arriscado |
| C | Arregaçar as mangas e ajudar a montar os pratos. | Chefe -3, Qualidade +7, Energia -11 | atalho |

- **A → reação:** As mesas agradecem o aviso e atacam o pão. Dona Lurdes vê a cesta saindo e faz a conta de cabeça: "Pão não nasce em árvore, viu?" *(marca `avisou-atraso`)*
  - Dica: Um aviso honesto mais um pequeno gesto transformam espera em paciência.
- **B → reação:** Tião olha para você por um longo segundo. Depois, sem dizer nada, move suas comandas para o topo. O silêncio dele dizia muita coisa. *(marca `atrito-tiao`)*
  - Consequência futura na decisão 6: Qualidade -6. “O Tião não esqueceu a fila furada: suas comandas do jantar foram "parar no fim da pilha" por meia hora.”
  - Dica: Furar a fila resolve o seu problema e cria outro na cozinha.
- **C → reação:** Com você montando os pratos, a cozinha ganha ritmo. Tião aumenta o pagode, o que é um elogio. Enquanto isso, o salão ficou sem garçom por 15 minutos. *(marca `aliado-tiao`)*
  - Dica: Ajudar a equipe é ótimo, mas abandonar a sua função também tem custo.

#### 3. Excursão sem reserva

- **Personagem:** Dona Lurdes · **Formato:** Mensagem · **Horário:** 12:50
- **Conceito:** Capacidade e escopo — Aceitar mais trabalho do que cabe sem ajustar nada derruba a qualidade de tudo. Ajustar o que será entregue, como um cardápio reduzido, mantém a promessa possível.

**Contexto:** O celular vibra no bolso do avental. É o grupo da equipe.

> Chegou um ônibus de excursão.
>
> 22 pessoas, sem reserva, todo mundo com fome.
>
> Cabe, né? Mesa parada é dinheiro parado!

| | Alternativa | Efeitos | Leitura |
|---|---|---|---|
| A | Juntar as mesas e combinar com a cozinha um cardápio reduzido para o grupo. | Chefe +6, Qualidade +4, Energia -6 | boa prática |
| B | Encaixar todo mundo com o cardápio completo. | Chefe +8, Cliente +2, Qualidade -8, Energia -10 | arriscado |
| C | Responder que hoje não cabe. | Chefe -9, Cliente -2, Energia +2 | atalho |

- **A → reação:** Três opções de prato, tudo saindo junto. O guia da excursão promete voltar ano que vem. Dona Lurdes faz um "jóia" com as duas mãos. *(marca `cardapio-grupo`)*
  - Dica: Ajustar o que será servido para caber na capacidade da cozinha é planejamento.
- **B → reação:** Vinte e dois pedidos diferentes de uma vez. A cozinha entra em colapso, metade dos pratos sai fria e o Tião começa a falar sozinho.
  - Dica: Dizer sim para tudo, do jeito que vier, costuma quebrar a qualidade do serviço inteiro.
- **C → reação:** Dona Lurdes manda um áudio de 40 segundos. Você não ouve, mas dá para ver a onda sonora tremendo.
  - Dica: Recusar sem propor alternativa deixa todo mundo sem saída.

#### 4. Bem passado. Bem. Passado.

- **Personagem:** Seu Arnaldo · **Formato:** Conversa presencial · **Horário:** 13:30
- **Conceito:** Tratar reclamações — Uma reclamação é uma informação valiosa: mostra onde o resultado não bateu com o esperado. Ouvir, corrigir e avisar quem precisa saber evita que o erro se repita.

**Contexto:** Seu Arnaldo levanta a mão como quem chama um táxi em dia de chuva.

> Eu pedi bem passado.
>
> Bem. Passado.
>
> Isso aqui ainda está mugindo.

*Variação se `confirmou-pedido`:*  “O pedido veio certinho, parabéns.” “Mas a carne… eu pedi bem passada.” “Bem. Passada.”

| | Alternativa | Efeitos | Leitura |
|---|---|---|---|
| A | Pedir desculpas, levar de volta e explicar o ponto certo para o Tião. | Cliente +6, Qualidade +4, Energia -4 | boa prática |
| B | "Senhor, isso É bem passado." | Chefe -4, Cliente -10 | atalho |
| C | Oferecer uma sobremesa grátis e deixar a carne como está. | Chefe -5, Cliente +4, Qualidade -3 | atalho |

- **A → reação:** A carne volta torrada do jeitinho que ele gosta. Seu Arnaldo dá uma mordida e solta um "aí sim" quase inaudível. Para ele, é uma declaração de amor.
  - Memória — se `atrito-tiao`: Qualidade -4, Energia -3. “Tião refaz a carne resmungando sobre "garçom que fura fila". Demora o dobro. Seu Arnaldo come de cara fechada.”
  - Dica: Corrigir e passar a informação para a cozinha resolve a mesa e os próximos pedidos.
- **B → reação:** Seu Arnaldo pede para falar com a Dona Lurdes. Os dois se conhecem há 12 anos. Adivinha de que lado ela ficou.
  - Dica: Discutir com o cliente sobre o que ele sente raramente termina bem.
- **C → reação:** Seu Arnaldo aceita o pudim e come a carne fazendo careta. A cozinha nunca fica sabendo que errou o ponto.
  - Dica: Compensar sem corrigir agrada hoje, mas o mesmo erro volta amanhã.

#### 5. Vira essa mesa!

- **Personagem:** Dona Lurdes · **Formato:** Conversa presencial · **Horário:** 14:15
- **Conceito:** Equilibrar pressões — Chefe e cliente querem coisas diferentes ao mesmo tempo. A saída costuma ser uma proposta que atenda o objetivo dos dois, e não escolher um lado.

**Contexto:** Dona Lurdes aparece do seu lado com o caderno de reservas debaixo do braço.

> Tem fila na porta e a mesa 4 está tomando café há meia hora.
>
> Leva a conta antes de eles pedirem.
>
> Mesa parada é dinheiro parado!

| | Alternativa | Efeitos | Leitura |
|---|---|---|---|
| A | Propor: oferecer mais algo à mesa 4 e já perguntar se querem a conta. | Chefe +2, Cliente +4, Qualidade +3, Energia -3 | boa prática |
| B | Levar a conta na hora, sem ninguém pedir. | Chefe +7, Cliente -8 | arriscado |
| C | Correr dobrado entre todas as mesas para acelerar o salão inteiro. | Chefe +5, Cliente +2, Energia -15 | atalho |

- **A → reação:** "Mais um cafezinho ou já posso trazer a conta?" A mesa pede a conta sorrindo e ainda deixa gorjeta. Dona Lurdes anota a frase no caderno.
  - Dica: Uma pergunta bem feita atende o restaurante e o cliente ao mesmo tempo.
- **B → reação:** A mesa 4 entende o recado, paga e sai. Na avaliação da internet, à noite: "Fomos praticamente expulsos. Uma estrela."
  - Dica: Agradar o chefe às custas do cliente costuma voltar como reclamação.
- **C → reação:** Você vira um borrão de avental entre as mesas. O salão gira mais rápido. Suas pernas pedem demissão antes de você.
  - Dica: Compensar tudo com esforço físico funciona por pouco tempo.

### Turno 2: Jantar lotado

#### 6. A comanda ilegível

- **Personagem:** Tião · **Formato:** Conversa presencial · **Horário:** 19:40
- **Conceito:** Registro claro — Um pedido mal registrado passa de mão em mão até virar erro. Anotar de forma legível, e conferir na dúvida, é o que garante que todos entendam a mesma coisa.

**Contexto:** Começou o jantar. Tião segura uma comanda contra a luz como quem confere uma nota falsa.

> Mesa 12.
>
> Isso aqui é um 4 ou um 9?
>
> Porque 9 lasanhas é muita lasanha.

| | Alternativa | Efeitos | Leitura |
|---|---|---|---|
| A | Voltar à mesa e confirmar. | Cliente -2, Qualidade +7, Energia -4 | boa prática |
| B | "Deve ser 4." E voltar para o salão. | Chefe +3, Qualidade -7 | arriscado |
| C | Propor anotar os pedidos no tablet da casa daqui pra frente. | Chefe +3, Qualidade +5, Energia -5 | boa prática |

- **A → reação:** Eram 4 lasanhas e 5 sucos. Você corrige a comanda com letra de forma. Tião assente, satisfeito.
  - Dica: Na dúvida, conferir com quem pediu é mais rápido do que adivinhar.
- **B → reação:** Tião dá de ombros e faz 4. Você volta correndo para as outras mesas.
  - Consequência futura na decisão 8: Cliente -6, Chefe -3. “Eram 9 lasanhas, afinal: era uma família inteira. Cinco pessoas esperaram mais 40 minutos.”
  - Dica: Chutar um pedido é apostar com o jantar dos outros.
- **C → reação:** Dona Lurdes desconfia de "tecnologia", mas deixa testar. Na terceira comanda digital, o Tião admite: "Pelo menos agora eu consigo ler." *(marca `comanda-digital`)*
  - Dica: Melhorar o processo resolve o problema de hoje e os próximos.

#### 7. O aniversário surpresa

- **Personagem:** Seu Arnaldo · **Formato:** Conversa presencial · **Horário:** 20:20
- **Conceito:** Combinar antes de prometer — Antes de prometer algo especial, combine com quem vai fazer acontecer. Uma promessa que depende de outras pessoas só vale se elas souberem dela.

**Contexto:** Seu Arnaldo voltou para jantar, desta vez de camisa social e com a esposa. Ele te chama baixinho.

> Hoje é aniversário da Dirce. 40 anos de casados.
>
> Dá pra trazer um bolinho com vela e cantar parabéns?
>
> Mas é surpresa, hein.

| | Alternativa | Efeitos | Leitura |
|---|---|---|---|
| A | Combinar o horário com a cozinha e puxar o parabéns na hora certa. | Chefe +2, Cliente +8, Energia -5 | boa prática |
| B | Explicar que hoje, lotado do jeito que está, não dá. | Cliente -6, Energia +2 | atalho |
| C | Largar as outras mesas e preparar tudo agora mesmo, sozinho. | Chefe -5, Cliente +5, Qualidade -4, Energia -8 | atalho |

- **A → reação:** Às 21h, o salão inteiro canta parabéns. Dona Dirce chora. Seu Arnaldo, pela primeira vez em 12 anos, deixa 15% de gorjeta.
  - Memória — se `aliado-tiao`: Cliente +2, Qualidade +3
  - Dica: Combinar antes com a cozinha garante que a promessa feita à mesa seja cumprida.
- **B → reação:** Seu Arnaldo entende, mas fica murcho. Dona Dirce pergunta por que ele está tão quieto.
  - Dica: Recusar um pedido simples e importante para o cliente custa caro na relação.
- **C → reação:** O parabéns acontece, mas as mesas 9, 10 e 11 ficam 20 minutos sem atendimento. Uma delas vai embora sem pagar a sobremesa.
  - Dica: Atender um pedido especial sem planejar deixa todo o resto descoberto.

#### 8. A maquininha caiu

- **Personagem:** Dona Lurdes · **Formato:** Notificação no celular · **Horário:** 21:15
- **Conceito:** Plano B — Sistemas falham. Ter uma alternativa combinada, como Pix ou anotar para pagar depois com controle, mantém o serviço funcionando sem improvisos perigosos.

**Contexto:** Hora de todo mundo pagar. E então, a tela da maquininha mostra uma mensagem que ninguém quer ver.

> SEM CONEXÃO COM O SERVIDOR
>
> Tente novamente mais tarde.
>
> (Dona Lurdes, do caixa: "FAZ ALGUMA COISA!")

| | Alternativa | Efeitos | Leitura |
|---|---|---|---|
| A | Oferecer o Pix da casa e anotar cada pagamento com o número da mesa. | Cliente +5, Qualidade +5, Energia -5 | boa prática |
| B | Pedir para todo mundo esperar a maquininha voltar. | Chefe -2, Cliente -8 | atalho |
| C | "Pode pagar amanhã, a gente confia!" | Chefe -10, Cliente +8 | arriscado |

- **A → reação:** Fila andando, cada pagamento anotado. Quando a maquininha volta, o caixa fecha sem um centavo de diferença.
  - Memória — se `comanda-digital`: Qualidade +3
  - Dica: Uma alternativa com registro resolve a crise sem criar outra.
- **B → reação:** Quinze pessoas em pé ao lado do caixa. Alguém começa a cantar a música do "Show do Milhão". Ninguém ri.
  - Dica: Esperar o sistema voltar, sem alternativa, joga o problema para o cliente.
- **C → reação:** Os clientes adoram. Dona Lurdes faz as contas: 11 mesas "pagam amanhã". Ela sabe, por experiência, que amanhã nunca chega.
  - Dica: Gentileza sem controle vira prejuízo, e quem paga é a empresa.

#### 9. Quem fecha o salão?

- **Personagem:** Dona Lurdes · **Formato:** Conversa presencial · **Horário:** 23:05
- **Conceito:** Dividir responsabilidades — Tarefas que sobram sempre para a mesma pessoa viram sobrecarga. Combinar quem faz o quê, de forma clara, é mais justo e mais confiável.

**Contexto:** Último cliente saiu. Cadeiras em cima das mesas, chão grudento, inventário por fazer.

> Alguém tem que limpar o salão e contar o estoque.
>
> O pessoal já foi embora.
>
> Você fica, né? É só um pouquinho.

| | Alternativa | Efeitos | Leitura |
|---|---|---|---|
| A | Propor uma escala: hoje você limpa, amanhã outra pessoa faz o inventário. | Chefe +3, Qualidade +4, Energia -5 | boa prática |
| B | Ficar até de madrugada e fazer tudo sozinho. | Chefe +8, Energia -22 · invade o descanso | arriscado |
| C | Dizer que o seu turno acabou e ir para casa. | Chefe -7, Energia +5 | atalho |

- **A → reação:** Dona Lurdes pensa, pega o caderno e desenha uma escala ali mesmo. "Por que ninguém pensou nisso antes?" Pensaram, só não falaram.
  - Dica: Propor uma divisão justa resolve hoje e evita a mesma conversa toda noite.
- **B → reação:** À 1h20 o salão brilha e o estoque está contado. Dona Lurdes agradece muito. Amanhã ela vai pedir de novo.
  - Dica: Assumir tudo sozinho agrada na hora e ensina que isso é normal.
- **C → reação:** Você vai embora no horário certo. Dona Lurdes fica sozinha, varrendo devagar. Você sente uma pontinha de culpa no ônibus.
  - Dica: Seu horário importa; sair sem propor nada, porém, deixa o problema na mão de alguém.

#### 10. A conversa com a Dona Lurdes

- **Personagem:** Dona Lurdes · **Formato:** Conversa presencial · **Horário:** 23:40
- **Conceito:** Avaliar e melhorar — Fechar o dia olhando o que funcionou, o que deu errado e o que melhorar é o que transforma experiência em aprendizado.

**Contexto:** Dona Lurdes serve dois cafés e puxa uma cadeira. É a primeira vez que você a vê sentada o dia inteiro.

> Senta aí.
>
> Primeiro dia é sempre pauleira.
>
> Me fala: como você acha que foi?

*Variação se Chefe ≥ 75:*  “Senta aí. Pega um pudim, você merece.” “Primeiro dia e já pegou o ritmo da casa.” “Me fala: como você acha que foi?”

*Variação se Chefe < 45:*  “Senta.” “Vou ser sincera: hoje foi difícil.” “Me convence a te chamar amanhã.”

| | Alternativa | Efeitos | Leitura |
|---|---|---|---|
| A | Contar o que deu certo, o que deu errado e uma ideia para a cozinha atrasar menos. | Chefe +6, Energia -2 | boa prática |
| B | Aproveitar o clima e pedir um aumento. | Chefe -6 | atalho |
| C | Agradecer e ouvir as críticas sem se justificar. | Chefe +4, Energia +2 | boa prática |

- **A → reação:** Dona Lurdes escuta tudo, mexendo o café. "Você não é só rápido. Você pensa." Ela anota sua ideia no caderno.
  - Memória — se `aliado-tiao`: Chefe +3
  - Dica: Um balanço honesto, com uma proposta, mostra que você se importa com o resultado.
- **B → reação:** Dona Lurdes quase engasga com o café. "Primeiro dia, meu amor. Primeiro. Dia."
  - Memória — se Chefe ≥ 80: Chefe +9. “Dona Lurdes ri e pensa. "Quer saber? Com esse dia que você fez, eu converso sobre isso semana que vem."”
  - Dica: Saber a hora de negociar faz parte de ler o ambiente.
- **C → reação:** Ela lista duas críticas e um elogio. Você só agradece. Ela parece surpresa: "Nossa, nem discutiu."
  - Dica: Ouvir sem se defender é a forma mais rápida de entender o que esperam de você.

### Finais — Garçom

| Final | Mensagem |
|---|---|
| **Promovido** | Dona Lurdes tira o avental, dobra com cuidado e te entrega: "A partir de semana que vem, o salão é seu." O Tião aumenta o pagode em sua homenagem. |
| **Sobreviveu** | Teve prato errado, teve correria, mas o salão fechou de pé. Dona Lurdes te entrega o pagamento do dia e um potinho de lasanha. "Sábado que vem, mesma hora." |
| **Demitido** | Dona Lurdes pega seu avental de volta, com carinho e firmeza. "Não é pessoal, é que mesa parada é dinheiro parado." O Seu Arnaldo acena da mesa 7, sem saber de nada. |
| **Esgotado** | Você sentou "só um minutinho" numa cadeira da cozinha e acordou com o Tião te cobrindo com um pano de prato. Suas pernas entraram de férias sem avisar. |

## Operador de caixa — Supermercado Preço Bom

Primeiro dia no caixa 4 do maior mercado do bairro. O Wesley cronometra, a Dona Neide aparece três vezes e a fila não para nunca.

**Elenco:** Wesley (Supervisor), Dona Neide (Cliente), Bia (Caixa veterana). **Intervalo:** Intervalo do café.

### Turno 1: Manhã "tranquila"

#### 1. Abrindo o caixa

- **Personagem:** Wesley · **Formato:** Conversa presencial · **Horário:** 07:55
- **Conceito:** Conferir antes de assinar — Assinar é dizer "está certo". Conferir antes protege você e deixa claro, desde o início, qual é o ponto de partida.

**Contexto:** Caixa 4, seu primeiro dia. Wesley entrega uma gaveta de dinheiro e uma prancheta, falando ao mesmo tempo no fone.

> Seu fundo de troco: cem reais.
>
> Assina aqui que recebeu.
>
> Rapidinho, que a loja abre em cinco minutos.

| | Alternativa | Efeitos | Leitura |
|---|---|---|---|
| A | Contar o fundo de troco nota por nota antes de assinar. | Chefe -2, Qualidade +8, Energia -2 | boa prática |
| B | Assinar logo, ele está com pressa. | Chefe +4, Qualidade -6 | arriscado |
| C | Pedir à Bia, do caixa ao lado, para conferir junto com você. | Qualidade +6, Energia -2 | boa prática |

- **A → reação:** Faltam R$ 20. Wesley confere, fica vermelho e completa a gaveta. "Boa. Ninguém nunca conta." *(marca `conferiu-fundo`)*
  - Dica: Conferir no começo evita que o erro de outra pessoa vire o seu problema no fim do dia.
- **B → reação:** Assinado em dois segundos. Wesley já está longe, falando no rádio sobre um derramamento de iogurte no corredor 3.
  - Consequência futura na decisão 9 (se sem `conferiu-fundo`): Chefe -9, Qualidade -4. “Os R$ 20 que faltavam no caixa já faltavam de manhã. Mas você assinou que estava tudo certo.”
  - Dica: Assinar sem conferir é aceitar como certo algo que você não viu.
- **C → reação:** Bia conta em 15 segundos com um movimento de dedo hipnotizante. "Faltam vinte. Chama o Wesley." Começou uma amizade. *(marca `conferiu-fundo`, `aliada-bia`)*
  - Dica: Pedir ajuda a quem tem experiência acelera e ensina ao mesmo tempo.

#### 2. A melancia sem código

- **Personagem:** Dona Neide · **Formato:** Conversa presencial · **Horário:** 09:20
- **Conceito:** Confirmar a informação na fonte — Quando um dado é incerto, como o preço de um produto, o certo é confirmar na fonte oficial, e não aceitar a versão de quem tem interesse no resultado.

**Contexto:** Dona Neide coloca na esteira uma melancia do tamanho de uma criança. Não tem etiqueta.

> Ontem tava R$ 2,99 o quilo.
>
> Eu sei porque eu venho todo dia.
>
> Pode passar esse preço aí.

| | Alternativa | Efeitos | Leitura |
|---|---|---|---|
| A | Chamar a conferência de preço pelo interfone e pedir um minutinho. | Cliente -3, Qualidade +7, Energia -2 | boa prática |
| B | Confiar na Dona Neide e digitar R$ 2,99. | Cliente +6, Qualidade -7 | arriscado |
| C | Perguntar à Bia, que sabe os preços de cabeça. | Cliente +2, Qualidade +5, Energia -1 | boa prática |

- **A → reação:** A conferência confirma: R$ 4,99 o quilo, promoção de ontem acabou. Dona Neide resmunga, mas leva. A fila atrás dela também resmunga.
  - Dica: Confirmar na fonte leva um minuto e evita um prejuízo que ninguém vai notar até o fechamento.
- **B → reação:** Dona Neide sai feliz da vida com a melancia mais barata do bairro.
  - Consequência futura na decisão 6: Chefe -6. “O Wesley revisou os cupons da manhã: a melancia saiu pela metade do preço. "Quem te passou esse valor?"”
  - Dica: Aceitar o dado que convém a alguém, sem conferir, costuma sair caro depois.
- **C → reação:** Bia nem olha: "4,99, acabou a promoção." Rápido e certo. Dona Neide olha para a Bia como quem olha para uma traidora.
  - Memória — se `aliada-bia`: Qualidade +2, Energia +1
  - Dica: Saber quem sabe é tão útil quanto saber.

#### 3. Fila até o açougue

- **Personagem:** Wesley · **Formato:** Mensagem · **Horário:** 10:30
- **Conceito:** Rapidez com qualidade — Fazer mais rápido sem perder a conferência é o equilíbrio de qualquer trabalho. Pedir reforço quando a demanda passa da capacidade é parte da solução.

**Contexto:** O rádio do caixa chia. É o Wesley, na central.

> Caixa 4, sua fila tá chegando no açougue.
>
> Acelera aí.
>
> Câmbio.

| | Alternativa | Efeitos | Leitura |
|---|---|---|---|
| A | Responder pedindo para abrirem mais um caixa. | Chefe -2, Cliente +6, Energia -2 | boa prática |
| B | Passar tudo correndo, sem conferir quantidades. | Chefe +6, Cliente +2, Qualidade -8, Energia -4 | arriscado |
| C | Manter o ritmo, cumprimentando e conferindo cada cliente. | Chefe -4, Cliente +4, Qualidade +4, Energia -3 | atalho |

- **A → reação:** Dez minutos depois, o caixa 5 abre. A fila se divide e o clima melhora. Wesley responde só: "Anotado. Câmbio."
  - Dica: Avisar que a demanda passou da capacidade é informação, não reclamação.
- **B → reação:** A fila anda como nunca. No meio da correria, um pacote de 12 iogurtes passou como 1. Ninguém reclamou, principalmente o cliente.
  - Dica: Velocidade sem conferência gera erros que aparecem no fechamento.
- **C → reação:** Os clientes saem satisfeitos, um de cada vez. A fila não diminui. O rádio chia de novo, mas você finge que não ouviu.
  - Dica: Qualidade é ótima, mas ignorar o chefe sem conversar gera desgaste.

#### 4. O sistema travou

- **Personagem:** Wesley · **Formato:** Notificação no celular · **Horário:** 11:05
- **Conceito:** Agir quando o sistema falha — Quando a ferramenta trava, a pior saída é um atalho que apaga o que já foi feito. Comunicar e registrar o que está pendente mantém tudo sob controle.

**Contexto:** No meio de uma compra de 47 itens, a tela congela. A cliente olha para você. A fila olha para você.

> Aguarde… sincronizando com o servidor.
>
> (Rádio, Wesley:) "NÃO REINICIA. NÃO REINICIA!"
>
> Tempo estimado: indefinido.

| | Alternativa | Efeitos | Leitura |
|---|---|---|---|
| A | Avisar a fila do problema e anotar a compra em andamento no papel. | Cliente +5, Qualidade +3, Energia -5 | boa prática |
| B | Reiniciar o computador. Sempre funciona. | Chefe -6, Qualidade -8 | arriscado |
| C | Esperar em silêncio, olhando fixo para a tela. | Cliente -7, Energia +2 | atalho |

- **A → reação:** A fila entende e duas pessoas mudam de caixa. Quando o sistema volta, você confere a lista e a compra fecha certinha.
  - Dica: Comunicar e registrar transforma uma pane em um contratempo.
- **B → reação:** Funciona. Só que os 47 itens passados somem e precisam ser passados de novo. A cliente suspira tão alto que o açougue escuta.
  - Dica: O "jeitinho" rápido às vezes destrói o trabalho que já foi feito.
- **C → reação:** Três minutos de silêncio absoluto. A cliente começa a contar as moedas da bolsa só para ter o que fazer.
  - Dica: Ficar parado sem explicar deixa todo mundo ansioso.

#### 5. A notinha de cem

- **Personagem:** Dona Neide · **Formato:** Conversa presencial · **Horário:** 11:50
- **Conceito:** Pedir apoio sem travar a fila — Quando falta um recurso, como troco, o caminho é acionar quem pode resolver e avisar quem está esperando, sem fazer gambiarras.

**Contexto:** Dona Neide volta. Compra: um pão de forma, R$ 6,50. Ela abre a carteira com toda a calma do mundo.

> Eu só tenho essa notinha de cem, meu filho.
>
> Tem troco, né?
>
> Ontem a outra menina tinha.

| | Alternativa | Efeitos | Leitura |
|---|---|---|---|
| A | Pedir troco ao Wesley pelo rádio e avisar a fila da espera. | Chefe -2, Cliente +3, Qualidade +5, Energia -2 | boa prática |
| B | Recusar a nota: "Sem troco, só cartão." | Chefe +2, Cliente -8, Energia +1 | atalho |
| C | Trocar a nota com a Bia, no caixa ao lado. | Cliente +4, Qualidade +3, Energia -3 | atalho |

- **A → reação:** Wesley chega com o troco em dois minutos. A fila espera sem reclamar porque sabe o motivo. Dona Neide guarda as notas uma a uma.
  - Dica: Acionar quem pode resolver e avisar quem espera mantém todos do seu lado.
- **B → reação:** Dona Neide deixa o pão no caixa e vai embora dizendo que "no tempo dela não era assim". A fila ouve tudo.
  - Dica: Recusar sem tentar resolver afasta o cliente por um problema que tinha solução.
- **C → reação:** Bia troca a nota sem parar de passar as compras dela. Dona Neide sai satisfeita. Wesley, no rádio: "Quem autorizou troca entre caixas?"
  - Memória — se `aliada-bia`: Qualidade +2
  - Dica: Resolver com o colega funciona, mas fora do procedimento pode gerar diferença no caixa.

### Turno 2: Hora do rush

#### 6. O supervisor de olho

- **Personagem:** Wesley · **Formato:** Conversa presencial · **Horário:** 15:10
- **Conceito:** Aprender com quem faz melhor — Comparações podem desanimar ou ensinar. Perguntar a quem faz melhor como ela faz é o caminho mais rápido para evoluir sem sacrificar a qualidade.

**Contexto:** Wesley para atrás de você com um cronômetro no celular. Ele não disfarça.

> Sua média: 12 itens por minuto.
>
> A Bia faz 20.
>
> Só tô comentando.

| | Alternativa | Efeitos | Leitura |
|---|---|---|---|
| A | Pedir à Bia as dicas dela no intervalo. | Chefe +3, Qualidade +5, Energia -3 | boa prática |
| B | Entrar numa competição silenciosa com a Bia. | Chefe +6, Qualidade -6, Energia -12 | arriscado |
| C | Explicar que prefere errar menos a ser rápido. | Chefe -4, Qualidade +4 | atalho |

- **A → reação:** Bia ensina: códigos de hortifrúti de cabeça, produto pesado primeiro, sacola já aberta. Em uma hora sua média vai para 16. *(marca `aliada-bia`)*
  - Dica: Aprender com quem domina o processo é mais rápido do que tentar sozinho.
- **B → reação:** Você chega a 19 itens por minuto e passa um abacaxi como "mamão". A Bia nem sabia que estava competindo.
  - Dica: Correr atrás de um número sem método aumenta os erros.
- **C → reação:** Wesley ouve, anota algo e vai embora. Você não sabe se ele concordou ou se anotou seu nome numa lista.
  - Dica: Defender a qualidade é válido, mas sem proposta de melhoria soa como resistência.

#### 7. O preço da gôndola

- **Personagem:** Dona Neide · **Formato:** Conversa presencial · **Horário:** 17:45
- **Conceito:** Divergência de preço — Quando o preço da prateleira e o do caixa não batem, o consumidor tem direito de pagar o menor. Conferir e corrigir a etiqueta evita que o erro se repita com outras pessoas.

**Contexto:** Dona Neide volta pela terceira vez no dia, agora com um pacote de café e uma foto no celular.

> Na prateleira está R$ 14,90!
>
> Aqui deu R$ 18,49!
>
> Eu tirei foto, ó.

| | Alternativa | Efeitos | Leitura |
|---|---|---|---|
| A | Conferir a foto, cobrar o menor preço e avisar a reposição para corrigir a etiqueta. | Cliente +7, Qualidade +5, Energia -3 | boa prática |
| B | "O sistema é que manda, senhora." | Cliente -10, Chefe -2 | atalho |
| C | Dar um desconto qualquer na hora, sem verificar. | Chefe -6, Cliente +5, Qualidade -3 | atalho |

- **A → reação:** Era isso mesmo: etiqueta antiga. Dona Neide paga R$ 14,90 e sai vitoriosa. A reposição troca a etiqueta. Ninguém mais passa pelo mesmo problema hoje.
  - Dica: Resolver o caso e corrigir a causa protege o cliente de hoje e os próximos.
- **B → reação:** Dona Neide pede para falar com o gerente, com o Procon e com o bispo, nessa ordem. Wesley chega correndo.
  - Dica: Negar um direito do cliente transforma um erro pequeno em um problema grande.
- **C → reação:** Você dá R$ 5 de desconto "pra resolver". Dona Neide sai feliz. A etiqueta errada continua lá, esperando a próxima vítima.
  - Dica: Desconto sem conferência resolve a cena e mantém a causa do problema.

#### 8. A hora do rush

- **Personagem:** Wesley · **Formato:** Conversa presencial · **Horário:** 18:10
- **Conceito:** Pedir reforço — Reconhecer quando a demanda passou do limite e pedir ajuda é sinal de responsabilidade. Tentar dar conta de tudo sozinho aumenta erros e cansaço.

**Contexto:** Todo mundo saiu do trabalho e decidiu fazer compras ao mesmo tempo. Doze carrinhos na sua fila. Lotados.

> A Bia foi pro intervalo dela.
>
> Segura aí sozinho uns vinte minutos.
>
> Você consegue. Eu acho.

| | Alternativa | Efeitos | Leitura |
|---|---|---|---|
| A | Pedir um empacotador e sugerir abrir o caixa rápido para quem tem poucos itens. | Cliente +5, Qualidade +3, Energia -5 | boa prática |
| B | Passar, empacotar e cobrar tudo sozinho, na velocidade máxima. | Chefe +6, Qualidade -4, Energia -20 | arriscado |
| C | Colocar a placa de "caixa fechado" por uns minutos para respirar. | Chefe -10, Cliente -6, Energia +6 | atalho |

- **A → reação:** Wesley gosta da ideia do caixa rápido e manda um empacotador. A fila anda, e as compras chegam inteiras nas sacolas.
  - Dica: Propor uma solução junto com o pedido de ajuda facilita o "sim".
- **B → reação:** Vinte minutos de puro desespero. Você dá conta, mas os ovos de alguém viraram omelete na sacola, e você treme até as 19h.
  - Dica: Fazer tudo sozinho sob pressão funciona uma vez, e cobra caro em energia e erros.
- **C → reação:** Você respira. Doze carrinhos migram para os outros caixas, furiosos. Wesley aparece em 40 segundos.
  - Dica: Pausar sem avisar ninguém resolve o seu cansaço e cria um problema para todos.

#### 9. Fechamento do caixa

- **Personagem:** Wesley · **Formato:** Conversa presencial · **Horário:** 21:55
- **Conceito:** Fechar com registro — Fechar o dia conferindo o resultado com o registro do início mostra onde houve diferença, e ajuda a não repetir o erro amanhã.

**Contexto:** Loja fechada. Hora de contar a gaveta. Wesley chega com a calculadora e a prancheta da manhã.

> Vamos ver.
>
> Sistema diz uma coisa, gaveta diz outra.
>
> Bora conferir.

*Variação se `conferiu-fundo`:*  “Vamos ver.” “Como você conferiu o fundo de manhã, já sei de onde partimos.” “Bora conferir.”

| | Alternativa | Efeitos | Leitura |
|---|---|---|---|
| A | Recontar com o Wesley e revisar os cupons do dia. | Chefe +3, Qualidade +6, Energia -4 | boa prática |
| B | Completar a diferença do próprio bolso, para não dar problema. | Chefe +3, Qualidade -6, Energia -2 | arriscado |
| C | "Não faço ideia." Assinar e ir embora. | Chefe -8, Qualidade -3, Energia +3 | atalho |

- **A → reação:** Item por item, vocês encontram as diferenças do dia e anotam de onde vieram. Wesley fecha a prancheta: "Assim dá gosto."
  - Dica: Conferir com calma transforma diferença em aprendizado, não em suspeita.
- **B → reação:** O caixa "fecha certinho". Ninguém descobre de onde veio a diferença, e amanhã ela pode aparecer de novo.
  - Dica: Esconder a diferença tira o problema da vista, mas não da operação.
- **C → reação:** Wesley segura a caneta antes de você assinar. "Calma lá." A conversa dura mais 20 minutos do que duraria a recontagem.
  - Dica: Sair sem entender o resultado do dia deixa uma dúvida com o seu nome.

#### 10. Domingo também?

- **Personagem:** Wesley · **Formato:** Mensagem · **Horário:** 22:30
- **Conceito:** Negociar limites — Disponibilidade é algo que se combina, não que se presume. Negociar condições, como folga compensada, mostra compromisso sem abrir mão da saúde.

**Contexto:** Você está no ônibus para casa quando chega uma mensagem do Wesley.

> Tá aí?
>
> Preciso de alguém domingo, das 7h às 19h.
>
> Achei que você ia gostar da oportunidade.

*Variação se Chefe ≥ 75:*  “Mandou bem hoje, viu?” “Preciso de alguém de confiança domingo, das 7h às 19h.” “Pensei em você primeiro.”

| | Alternativa | Efeitos | Leitura |
|---|---|---|---|
| A | Topar meio período, com folga compensada na semana. | Chefe +4, Energia -2 | boa prática |
| B | Aceitar o domingo inteiro. | Chefe +8, Energia -22 · invade o descanso | arriscado |
| C | Recusar: domingo é dia de descanso. | Chefe -5, Energia +4 | atalho |

- **A → reação:** Wesley responde com um polegar e depois: "Fechado, quarta você folga." Você descobre que dava para negociar.
  - Dica: Negociar as condições mostra compromisso e protege o seu descanso.
- **B → reação:** Wesley manda três emojis de foguete. Você vai trabalhar sete dias seguidos.
  - Dica: Dizer sim a tudo agrada o chefe hoje e esgota você amanhã.
- **C → reação:** Wesley visualiza e responde só "ok". Pelo menos o domingo é seu.
  - Dica: Recusar é um direito; propor alternativa ajuda a manter a relação boa.

### Finais — Operador de caixa

| Final | Mensagem |
|---|---|
| **Promovido** | Wesley entrega um colete novo, com "FISCAL" bordado. "Você confere tudo e ainda é rápido. Quero você cuidando dos caixas." A Bia aplaude do caixa 3. |
| **Sobreviveu** | O caixa fechou quase certinho, a fila andou e a Dona Neide vai voltar amanhã. O Wesley carimba sua folha de ponto: "Amanhã, 7h55. Caixa 4." |
| **Demitido** | Wesley pede seu crachá de volta, falando baixinho no fone: "…sim, já estou resolvendo." A Bia te dá um pacote de bolacha de despedida. |
| **Esgotado** | Você passou o mesmo pacote de arroz quatro vezes, depois apoiou a cabeça na balança e dormiu. A balança marcou 4,7 kg de cansaço. |

## Critérios dos finais

| Final | Critério |
|---|---|
| **Promovido** | Desempenho de 72 ou mais, chefe com 66 ou mais de confiança e energia acima de 25. |
| **Sobreviveu** | Chegou ao fim do expediente com o emprego, mas sem impressionar o bastante para a promoção. |
| **Demitido** | Chefe abaixo de 42 ou desempenho abaixo de 52 no fim, ou algum indicador de trabalho despencou no meio do caminho. |
| **Esgotado** | A energia chegou a zero no meio do caminho ou terminou abaixo de 12. |
