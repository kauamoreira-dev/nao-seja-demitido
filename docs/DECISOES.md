# Decisões técnicas e de design

## v4 — cenários imersivos

| Decisão | Motivo |
|---|---|
| Cenas em três camadas (fundo + plano médio, personagens, primeiro plano) | Dá profundidade: os personagens ficam atrás da mesa, do balcão ou da esteira, e há figurantes no plano médio. |
| "Mundo" de 1600×900 recortado pelo centro | Cenário, objetos e personagens usam as mesmas coordenadas; no celular aparece o miolo (x≈205–1020) com leve zoom, no desktop aparece mais cenário. |
| Lugares (`place`): escritório, reunião, casa, salão, mesa, cozinha, caixa, ônibus | Deduzidos de profissão, formato e personagem (ex.: Tião → cozinha); cada cena pode sobrescrever. |
| Objetos da cena (`props`) e tela/visor (`screen`) | O cenário conta a situação antes da leitura: "R$ -3,00" no monitor, "SEM CÓDIGO" no visor, bolo com vela na mesa. |
| Luz pelo horário da cena | Manhã, dia, fim de tarde e noite mudam o céu nas janelas e o tom do ambiente. |
| Vinheta tensa quando alguém está bravo ou assustado | O clima aparece antes de ler. |
| Figurantes simplificados com traço suave | Plano médio sem competir com os personagens principais (perspectiva atmosférica). |
| Interface integrada: faixa única de status, balão sobreposto à cena, escolhas num só painel | Menos "caixas"; no desktop a decisão flutua sobre o cenário. |


## v3 — cenas ilustradas e layout de desktop

| Decisão | Motivo |
|---|---|
| Composição por cena (`SceneStage`): cenário + protagonista + quem fala + coadjuvante opcional + balão | Cada situação vira uma pequena cena sem desenhar nada novo por situação. |
| Protagonista por profissão (`heroId`), com o mesmo rosto do crachá | O jogador se vê em todas as cenas; nas remotas aparece lendo o celular. |
| Expressões cansado e confiante (total de 7) e brilho nos olhos | Mais variação emocional e personagens mais simpáticos. |
| Poses como camada de braços (`Arms` + `POSE_FOR`) | Uma peça serve a todos os 12 personagens; a pose sai da expressão e a cena pode sobrescrever. |
| Reação automática do protagonista | Reage à fala antes da escolha e ao resultado depois; cansado quando a energia está baixa. Zero autoria extra por cena. |
| Desktop ≥ 1024 px em duas colunas (cena fixa à esquerda, decisão à direita) | Aproveita a largura sem virar formulário; a cena fica sempre visível enquanto se lê as opções. |
| Hover das alternativas sem deslocamento | O deslocamento tirava o botão de baixo do ponteiro e causava tremedeira (achado pelo Playwright). |
| Selo da profissão só com ícone abaixo de 440 px | O nome longo ("Operador de caixa") empurrava o progresso sobre os botões; o nome aparece acima do título. |


## v2 — múltiplas profissões

| Decisão | Motivo |
|---|---|
| Profissão como pacote de conteúdo (`ProfessionPack`) | O motor, os testes e a interface não mudam para adicionar uma profissão. |
| 10 decisões em 2 turnos com intervalo | Partida de ~3 minutos, boa para replay; o intervalo mantém a regra de recuperação/pressão da v1. |
| Programador condensado das 25 situações da v1 | Reaproveita o texto já revisado; a versão completa fica na tag `v1.0.0`. |
| 4 finais (promovido, sobreviveu, demitido, esgotado) | Mais claros para uma partida curta; critérios mutuamente exclusivos. |
| Energia inicial 80 e intervalo +10 | Com só 10 decisões, partindo de 100 ninguém se esgotava (simulação). |
| Promoção exige cliente e qualidade ≥ 62 | Sem isso, "só atalhos" promovia o programador (simulação). |
| Gerador de personagens (`SPECS` em `Portrait.tsx`) | Seis personagens novos no mesmo traço e com as mesmas 5 expressões, sem desenhar cada um do zero. |
| Melhor resultado por profissão no `localStorage` | Gancho de replay simples, sem ranking online nem cadastro. |
| Save versão 2 | Saves da v1 são descartados com segurança (validados campo a campo). |


## Arquitetura (v1, ainda válida)

```
src/
  engine/       motor puro (sem React): tipos, regras, reducer, condições, finais
  content/      conteúdo editável: personagens, profissões (10 situações cada), finais, rótulos
  state/        persistência versionada (localStorage) e preferências
  audio/        efeitos sintetizados com Web Audio API
  share/        compartilhamento com fallbacks e card em canvas
  art/          arte SVG original: retratos, crachá, escritório, ilustrações dos finais, ícones
  components/   telas: início, introdução, jogo, palco por formato, fim do dia, finais/resultados
  styles/       CSS com tokens da identidade visual
tests/
  unit/         Vitest: conteúdo, regras, motor, persistência, compartilhamento, estratégias
  e2e/          Playwright: fluxo completo, 6 finais, save, clique duplo, teclado, áudio, share, responsividade
scripts/        balanceamento, capturas de divulgação, geração de OG/ícones, exportação do roteiro
promo/          materiais de divulgação (fora do bundle de produção)
docs/           requisitos, regras, roteiro, decisões
```

**Fluxo:** a interface só despacha ações (`start`, `setName`, `beginWork`, `choose`, `continue`, `nextDay`, `reset`) para `reduce()` em `src/engine/engine.ts`. O reducer é puro e determinístico, o que permite simular milhares de partidas nos testes e no script de balanceamento.

## Decisões

| Decisão | Motivo |
|---|---|
| React 19 + TypeScript + Vite | Pedido no briefing; Vite gera estáticos ideais para a Vercel. |
| Motor como reducer puro | Testável sem navegador; mesma lógica usada pelos testes, pela simulação e pela UI. |
| Conteúdo como dados tipados (`Scene`, `Choice`, `Condition`) | Editar a história não exige mexer no motor; o TypeScript acusa campos faltando. |
| Condições declarativas (`flag`, `notFlag`, `stat`, `all`, `any`) | Expressivas o bastante para memória de escolhas sem permitir código arbitrário no conteúdo. |
| Guarda de idempotência em dois níveis | Trava síncrona (`useRef`) na UI + reducer que ignora decisão fora de fase/situação. |
| Save versionado e validado campo a campo | Saves antigos, corrompidos ou adulterados são descartados sem quebrar a aplicação. |
| Arte 100% SVG inline | Sem imagens externas instáveis, nítida em qualquer tela, permite expressões animadas. |
| Fontes auto-hospedadas (`@fontsource`) | Sem dependência do Google Fonts em tempo de execução; funciona em navegadores internos. |
| Motion (`motion/react`) com `MotionConfig reducedMotion="user"` | Animações de reação com propósito; movimento reduzido respeitado globalmente. |
| Áudio sintetizado (Web Audio) | Zero arquivos de som; contexto criado só após interação. |
| Card em canvas no cliente | Sem servidor; gera PNG 1080×1350 compartilhável e salvável. |
| oxlint | Já vinha no template oficial do Vite; rápido e sem configuração extra. |
| Sem roteador | Uma única página; estados de tela vêm do estado da partida. |

## Direção de arte

- **Conceito:** papelada de escritório impressa em risografia — tinta preta, amarelo marca-texto, creme de papel e coral de carimbo, com sombras duras deslocadas e um "fora de registro" amarelo atrás de cada personagem.
- **Elemento memorável:** o **carimbo**. Ele marca cada decisão ("Decidido"), o cartão de ponto ("18:00") e o crachá no final ("DEMITIDO", "PROMOVIDO"...).
- **Tipografia:** Bricolage Grotesque (títulos expressivos, eixo de largura usado no logo) + Atkinson Hyperlegible (texto, escolhida por legibilidade).
- **Personagens:** caricaturas originais com cinco expressões cada; detalhes de personalidade (veia saltando no Roberto, touca de padeiro do Marcelo, fone da Júlia, sorriso permanente da Patrícia — ela sorri até brava).
- **Formatos:** cada tipo de situação tem um "objeto" próprio: sala com relógio que marca a hora real da cena, janela de chat, e-mail, tela de bloqueio do celular às 22:47, memorando do RH.
- **Evitado:** gradientes roxos, cards genéricos, emojis no lugar de personagens, imagens externas.

## Problemas encontrados e corrigidos durante o desenvolvimento

1. **Jogo fácil demais** — simulação mostrou 43% de "Funcionário do mês" jogando ao acaso. Corrigido com retorno decrescente e pressão diária.
2. **Situação 25 sem dilema** — teste de conteúdo detectou que todas as alternativas só davam ganho. Reescrita com custos e variação por qualidade real.
3. **Demissão "atrasada"** — E2E revelou que a pressão noturna podia levar a qualidade abaixo do limite e o jogo só demitia na manhã seguinte, mostrando "Qualidade 9" no resumo do dia. O motor agora verifica o fim antecipado também no fechamento do dia.
4. **Bug no auxiliar de testes** — o replay de caminhos avançava o índice a cada alternativa comparada; corrigido.
5. **Painel de indicadores** — rótulos truncados em 390 px e selo de variação cobrindo o número; reorganizado em grade.
6. **Carimbo do crachá cortado** — animação CSS conflitava com a rotação SVG; separado em dois grupos e `overflow="visible"`.
7. **Card compartilhável** — "Desempenho" ficava sob a faixa do rodapé; layout refeito.
8. **Cordão do crachá invisível** — amarelo sobre fundo amarelo na tela inicial e na imagem OG; trocado para coral.
9. **Consequência positiva em vermelho** — chegadas positivas agora usam amarelo.

## Limitações conhecidas

- O progresso fica no `localStorage` do navegador: trocar de aparelho, usar janela anônima ou limpar dados apaga a partida. Navegadores internos (Instagram/TikTok) podem ter armazenamento separado do navegador padrão.
- Em navegadores internos, download de arquivo e Web Share com imagem costumam ser bloqueados; o jogo detecta e orienta a pressionar e segurar a imagem do card para salvá-la, e o botão Compartilhar cai para a cópia do link.
- Não há trilha sonora, só efeitos curtos.
- O card usa a URL de onde o jogo está sendo acessado.
