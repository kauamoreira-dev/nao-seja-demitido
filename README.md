# NÃO SEJA DEMITIDO!

**3 profissões. 10 decisões. 1 emprego.**

**Jogue:** https://nao-seja-demitido.vercel.app

Escolha um emprego e tente sobreviver ao primeiro expediente:

- **Programador** — um cliente que muda de ideia, um chefe com pressa e um app de padaria para entregar.
- **Garçom** — sábado lotado, cozinha atrasada e um cliente que pede "o de sempre".
- **Operador de caixa** — fila até o açougue, sistema travando e uma melancia sem código de barras.

Cada profissão tem 10 decisões com 3 alternativas, um intervalo no meio, consequências que voltam mais tarde e 4 finais: **Promovido**, **Sobreviveu**, **Demitido** ou **Esgotado**. A tela de escolha guarda o seu melhor resultado em cada profissão, para dar vontade de tentar a próxima.

Cada situação é uma cena ilustrada em camadas, com cenário, figurantes e objetos que contam a história (o monitor com o erro, o bolo na mesa, o visor do caixa), luz conforme o horário, e você (o protagonista da profissão) junto de quem fala com você. No celular a cena fica no topo e as escolhas embaixo; no computador, a cena grande fica à esquerda e a decisão à direita.

Sem cadastro, sem anúncios, sem coleta de dados. O progresso fica salvo no aparelho.

> A versão 1 (semana completa do programador, 25 decisões) está preservada na tag `v1.0.0`.

## Rodando localmente

Requisitos: Node 20+ (testado com Node 24).

```bash
npm install
npm run dev          # http://localhost:5173
```

## Scripts

| Comando | O que faz |
|---|---|
| `npm run dev` | Servidor de desenvolvimento |
| `npm run build` | Typecheck + build de produção em `dist/` |
| `npm run preview` | Serve o build de produção localmente |
| `npm run lint` | oxlint |
| `npm run typecheck` | TypeScript do app, testes e scripts |
| `npm test` | Testes unitários (Vitest) |
| `npm run test:e2e` | Testes E2E (Playwright, Chromium + WebKit). Na primeira vez: `npx playwright install chromium webkit` |
| `npm run check` | Tudo acima em sequência |
| `npm run balance` | Simula milhares de partidas e mostra a distribuição de finais |
| `npm run docs:roteiro` | Regenera `docs/ROTEIRO.md` a partir do conteúdo |
| `npm run promo:capturas` | Gera capturas para o vídeo em `promo/capturas/` (precisa do `npm run dev` rodando na porta 5179: `npx vite --port 5179`) |
| `npm run promo:assets` | Regenera `public/og.png` e ícones PNG (mesmo requisito) |

## Editando a história

Todo o texto está em `src/content/`:

- `professions/*.scenes.ts`: as 10 situações de cada profissão
- `professions/index.ts`: empresa, elenco, turnos e textos dos finais de cada profissão
- `characters.ts`: personagens
- `endings.ts`: título, carimbo e critério dos 4 finais

Para criar uma profissão nova: um arquivo de cenas + um pacote em `professions/index.ts` + o visual dos personagens em `src/art/Portrait.tsx` (o gerador `SPECS` monta um personagem a partir de cabelo, roupa e acessórios). Em cada situação, `pose`, `cameo`, `place`, `props` e `screen` são opcionais. Os cenários ficam em `src/art/scenery/`. Para revisar todos os personagens, abra `promo/sheet.html` com o servidor de desenvolvimento rodando.

Cada alternativa declara `effects` (mudança nos indicadores), `setFlags` (memória), `variants` (ajustes quando uma condição é verdadeira) e `delayed` (consequências em situações futuras). As regras numéricas ficam em `src/engine/rules.ts`. Depois de editar, rode `npm test` e `npm run balance`.

## Publicação na Vercel

O projeto é um site estático (Vite). `vercel.json` já define build, pasta de saída e cabeçalhos de cache.

### Fluxo de publicação

O workflow `.github/workflows/ci.yml` roda a cada push e pull request: lint, typecheck, testes unitários, build e E2E (Chromium + WebKit). **Na `main`, o deploy em produção só acontece se todos os testes passarem.** Pull requests e outras branches só rodam os testes; a Vercel continua gerando URLs de prévia para elas.

O deploy automático nativo da Vercel está desligado para a `main` (`git.deploymentEnabled.main: false` no `vercel.json`): quem publica em produção é o GitHub Actions, com o secret `VERCEL_TOKEN` do repositório. Para trocar o token, gere um novo em https://vercel.com/account/tokens e rode `gh secret set VERCEL_TOKEN --repo kauamoreira-dev/nao-seja-demitido` num terminal interativo.

Deploy manual, se necessário:

```bash
npx vercel           # prévia
npx vercel --prod    # produção
```

Para que as tags Open Graph tenham URL absoluta (exigido por WhatsApp, Facebook e outros), defina a variável `VITE_SITE_URL` com o domínio final (sem barra no fim), no arquivo `.env` ou nas variáveis do projeto na Vercel, e faça um novo deploy.

**Plano Hobby (gratuito) da Vercel:** suficiente para este jogo (apenas arquivos estáticos, sem funções). Limites relevantes: uso não comercial, 100 GB de banda por mês e cotas de build. Se o vídeo viralizar além disso, a Vercel pausa o projeto até o mês seguinte ou exige upgrade — acompanhe em *Usage* no painel e confira os valores atuais em vercel.com/pricing.

## Documentação

- [docs/REQUISITOS.md](docs/REQUISITOS.md) — análise de requisitos, funcionais e não funcionais
- [docs/REGRAS.md](docs/REGRAS.md) — regras de pontuação, dias, finais e balanceamento
- [docs/ROTEIRO.md](docs/ROTEIRO.md) — as 30 situações (10 por profissão), geradas do código
- [docs/DECISOES.md](docs/DECISOES.md) — arquitetura, direção de arte, decisões e problemas corrigidos
- [promo/README.md](promo/README.md) — materiais para o vídeo

## Privacidade

O jogo não faz requisições a serviços externos. O nome do crachá (opcional) e o progresso ficam apenas no `localStorage` do seu navegador.
