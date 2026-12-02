# Regras do jogo

Fonte da verdade: `src/engine/rules.ts`. Mudou lá, atualize aqui.

## Indicadores

| Indicador | Início | Papel |
|---|---|---|
| Confiança do chefe | 70 | Peso 40% no desempenho; abaixo de 15 = demissão imediata |
| Satisfação do cliente | 70 | Peso 30%; abaixo de 10 = contrato cancelado = demissão |
| Qualidade do projeto | 70 | Peso 30%; abaixo de 10 = o app desaba = demissão |
| Energia | 100 | Saúde do jogador; em 0 = esgotamento |

- Todos ficam entre 0 e 100 (`clamp`).
- **Retorno decrescente:** acima de 80, ganhos de chefe, cliente e qualidade valem metade (arredondado para cima).
- **Desempenho** = chefe × 0,4 + cliente × 0,3 + qualidade × 0,3.

## Ciclo do dia

1. Cinco situações por dia.
2. **Cansaço:** se a energia ficar abaixo de 30 após uma decisão, a qualidade perde mais 3 ("com pouca energia, você erra mais").
3. **Fim do expediente:** recuperação noturna de +18 de energia, menos 10 por escolha de hora extra no dia (mínimo +4).
4. **Pressão diária:** a cada noite, chefe −5, cliente −4, qualidade −3 (expectativas sobem, pequenos problemas acumulam).
5. **Aviso do RH:** se a confiança do chefe terminar o dia abaixo de 35, o RH manda um comunicado e a situação 25 muda.
6. O fim antecipado é verificado após cada decisão, ao chegar uma consequência atrasada e no fechamento do dia.

## Consequências

- **Imediatas:** efeitos da alternativa + variações por memória (`variants`).
- **Futuras:** `delayed` agenda efeitos para uma situação posterior; podem ter condição (`when`) reavaliada na chegada.
- **Memória narrativa:** situações trocam texto conforme `flags` marcadas por escolhas anteriores.

## Finais (avaliados em ordem, o primeiro que bater vence)

Durante a partida:

1. **Esgotado** — energia chega a 0.
2. **Demitido** — chefe ≤ 15, cliente ≤ 10 ou qualidade ≤ 10.

Ao fim das 25 situações:

| Ordem | Final | Critério |
|---|---|---|
| 1 | Esgotado | energia < 12 |
| 2 | Demitido | chefe < 42 ou desempenho < 52 |
| 3 | Funcionário do mês | desempenho ≥ 82, os três indicadores de trabalho ≥ 74, energia ≥ 40 |
| 4 | Promovido | desempenho ≥ 72, chefe ≥ 68, energia ≥ 25 |
| 5 | Efetivado | desempenho ≥ 61, chefe ≥ 55 |
| 6 | Última chance | todos os demais casos |

A ordem garante exclusividade mútua. Os dois finais de topo exigem energia: cuidar de si faz parte de vencer.

## Equilíbrio medido (`npm run balance`)

| Perfil simulado | Resultado |
|---|---|
| Sempre a boa prática | Funcionário do mês, energia ~82 |
| Só agradar o chefe | Demitido na quarta (qualidade desaba) |
| Só poupar energia | Demitido (cliente desaba) |
| Desempenho a qualquer custo | Esgotado com desempenho 90 |
| Só atalhos | Demitido no fim |
| 3.000 partidas aleatórias | efetivado ~39%, promovido ~26%, última chance ~20%, demitido ~10%, esgotado ~3%, funcionário do mês ~3% |
