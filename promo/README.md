# Materiais de divulgação

Capturas **reais** do jogo, geradas com Playwright (`npm run promo:capturas`) em resolução de iPhone (1170×2532). Ficam fora do bundle de produção.

| Arquivo | Tela | Sugestão de uso no vídeo |
|---|---|---|
| `capturas/01-tela-inicial.png` | Tela inicial | Abertura: "Qual profissão você aguenta?" |
| `capturas/02-escolha-de-profissao.png` | Escolha de profissão | Mostrar as 3 opções |
| `capturas/02-personagens-*.png` | Elenco de cada profissão | Apresentar os personagens |
| `capturas/03-decisao-dificil-garcom.png` | "O de sempre" do Seu Arnaldo | Uma decisão difícil |
| `capturas/04-consequencia-inesperada.png` | O prato errado volta | Uma consequência inesperada |
| `capturas/05-perda-de-confianca.png` | "Isso É bem passado." | Perda de confiança do chefe |
| `capturas/06a-...` + `06-tela-de-demissao.png` | Caixa demitido | Tela de demissão |
| `capturas/07-tela-de-promocao.png` | Programador promovido | Tela de promoção |
| `capturas/08-resultado-compartilhavel.png`, `08b-card-1080x1350.png` | Card de resultado | Resultado compartilhável |
| `capturas/extra-*.png` | Outros finais | Material extra |

Dica de gravação: as animações (carimbo, confete, personagens reagindo) ficam melhores gravando a tela do celular com o jogo aberto. As capturas servem de referência e de fallback.

`og.html`/`og.tsx` são uma página auxiliar usada só em desenvolvimento para gerar `public/og.png` e os ícones.
