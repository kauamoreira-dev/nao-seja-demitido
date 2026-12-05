# Regras do jogo (v2 — profissões)

Fonte da verdade: `src/engine/rules.ts`. Mudou lá, atualize aqui.

## Estrutura da partida

- Escolha uma de 3 profissões: **Programador**, **Garçom** ou **Operador de caixa**.
- 10 decisões, 3 alternativas cada, em **dois turnos de 5** com um **intervalo** no meio.
- O motor é o mesmo para todas as profissões; cada uma é um pacote de conteúdo em `src/content/professions/`.

## Indicadores

| Indicador | Início | Papel |
|---|---|---|
| Confiança do chefe | 70 | Peso 40% no desempenho; 15 ou menos = demissão imediata |
| Satisfação do cliente | 70 | Peso 30%; 10 ou menos = demissão imediata |
| Qualidade do trabalho | 70 | Peso 30%; 10 ou menos = demissão imediata |
| Energia | 80 | Saúde do jogador; em 0 = esgotamento. Começa em 80 porque no primeiro dia ninguém dorme direito |

- Todos ficam entre 0 e 100.
- **Retorno decrescente:** acima de 80, ganhos de chefe, cliente e qualidade valem metade.
- **Desempenho** = chefe × 0,4 + cliente × 0,3 + qualidade × 0,3.
- **Cansaço:** com energia abaixo de 30, cada decisão custa mais 3 de qualidade.

## Intervalo (depois da 5ª decisão)

- Recupera +10 de energia, menos 10 por escolha que invadiu o descanso no turno (mínimo +4).
- Pressão: chefe −5, cliente −4, qualidade −3 (expectativas sobem, problemas acumulam).
- Se o chefe estiver abaixo de 35, aparece um aviso.
- O fim antecipado é verificado após cada decisão, ao chegar uma consequência atrasada e no intervalo.

## Finais (avaliados em ordem; o primeiro que bater vence)

Durante a partida: **Esgotado** (energia 0) ou **Demitido** (chefe ≤ 15, cliente ≤ 10 ou qualidade ≤ 10).

Ao fim das 10 decisões:

| Ordem | Final | Critério |
|---|---|---|
| 1 | Esgotado | energia < 20 |
| 2 | Demitido | chefe < 45 ou desempenho < 56 |
| 3 | Promovido | desempenho ≥ 74, chefe ≥ 66, cliente e qualidade ≥ 62, energia ≥ 25 |
| 4 | Sobreviveu | todos os demais casos |

## Equilíbrio medido (`npm run balance`)

| Perfil simulado | Programador | Garçom | Caixa |
|---|---|---|---|
| Sempre boa prática | Promovido | Promovido | Promovido |
| Equilibrado | Promovido | Promovido | Promovido |
| Gastar energia ao máximo | Esgotado | Esgotado | Esgotado |
| Só atalhos | Sobreviveu | Demitido | Demitido |
| Só poupar energia | Sobreviveu | Demitido | Demitido |
| Ao acaso (4.000 partidas) | ~49% promovido, ~47% sobreviveu | ~72% sobreviveu, ~18% promovido, ~9% demitido | ~70% sobreviveu, ~20% demitido, ~10% promovido |

O Programador é a profissão mais "generosa" ao acaso; Garçom e Caixa punem mais a falta de critério.
