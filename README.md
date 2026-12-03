# NÃO SEJA DEMITIDO!

**25 decisões. 5 dias. 1 emprego.**

**Jogue:** https://nao-seja-demitido.vercel.app

Simulador de sobrevivência corporativa para o navegador. Você acabou de ser contratado(a) pela Sinergia Digital S.A. e precisa sobreviver à primeira semana: um cliente que muda de ideia, um chefe que pergunta se "isso não fica pronto até sexta?", uma colega que sabe das coisas e uma moça do RH que sorri o tempo todo.

Por trás do humor, cada situação é um conceito de **Engenharia de Requisitos** — stakeholders, elicitação, priorização, gestão de mudanças, verificação, validação e critérios de aceitação.

- 25 situações, 5 dias, 3 alternativas por situação
- 4 indicadores, consequências imediatas e futuras, memória de escolhas
- 6 finais: Funcionário do mês, Promovido, Efetivado, Última chance, Demitido e Esgotado
- Progresso salvo no aparelho, sem cadastro, sem anúncios, sem coleta de dados
- Card de resultado para compartilhar no Instagram e TikTok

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

- `scenes/day1.ts` … `day5.ts` — as 25 situações
- `characters.ts` — personagens
- `endings.ts` — textos dos finais

Cada alternativa declara `effects` (mudança nos indicadores), `setFlags` (memória), `variants` (ajustes quando uma condição é verdadeira) e `delayed` (consequências em situações futuras). As regras numéricas ficam em `src/engine/rules.ts`. Depois de editar, rode `npm test` e `npm run balance`.

## Publicação na Vercel

O projeto é um site estático (Vite). `vercel.json` já define build, pasta de saída e cabeçalhos de cache.

### Fluxo de publicação

O workflow `.github/workflows/ci.yml` roda a cada push e pull request: lint, typecheck, testes unitários, build e E2E (Chromium + WebKit). **Na `main`, o deploy em produção só acontece se todos os testes passarem.** Pull requests e outras branches só rodam os testes; a Vercel continua gerando URLs de prévia para elas.

Para ativar o deploy pelo GitHub Actions (feito uma vez):

1. Crie um token em https://vercel.com/account/tokens (nome sugerido: `github-actions-nao-seja-demitido`).
2. Cadastre-o como secret do repositório:
   ```bash
   gh secret set VERCEL_TOKEN --repo kauamoreira-dev/nao-seja-demitido
   ```
   (o comando pede o valor sem exibi-lo)
3. Desligue o deploy automático da Vercel na `main`, para que só o Actions publique, adicionando ao `vercel.json`:
   ```json
   "git": { "deploymentEnabled": { "main": false } }
   ```

Enquanto o token não existir, o job de deploy é pulado com um aviso e a Vercel segue publicando a `main` sozinha (sem esperar os testes).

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
- [docs/ROTEIRO.md](docs/ROTEIRO.md) — as 25 situações completas
- [docs/DECISOES.md](docs/DECISOES.md) — arquitetura, direção de arte, decisões e problemas corrigidos
- [promo/README.md](promo/README.md) — materiais para o vídeo

## Privacidade

O jogo não faz requisições a serviços externos. O nome do crachá (opcional) e o progresso ficam apenas no `localStorage` do seu navegador.
