# Análise de requisitos — NÃO SEJA DEMITIDO!

## v2 — múltiplas profissões (entrega enxuta)

| ID | Requisito | Onde |
|---|---|---|
| RF-v2-01 | Tela de escolha de profissão | `components/ProfessionSelect.tsx` |
| RF-v2-02 | 3 profissões jogáveis: Programador, Garçom, Operador de caixa | `content/professions/` |
| RF-v2-03 | 10 decisões por profissão, 3 alternativas cada, com reação e consequências futuras leves | `*.scenes.ts` |
| RF-v2-04 | 4 indicadores: confiança do chefe, satisfação do cliente, qualidade do trabalho, energia | `engine/rules.ts` |
| RF-v2-05 | 4 finais: Promovido, Sobreviveu, Demitido, Esgotado | `engine/rules.ts`, `content/endings.ts` |
| RF-v2-06 | "Jogar novamente" e "Tentar outra profissão" no resultado | `components/Ending.tsx` |
| RF-v2-07 | Profissão atual e progresso visíveis durante o jogo | `components/TopBar.tsx` |
| RF-v2-08 | Compartilhar resultado (card com a profissão) e salvar progresso localmente | `share/`, `state/persistence.ts` |

Fora do escopo desta entrega, por decisão do pedido: ranking, login, banco de dados, sistema online, 25 decisões por profissão.

---

> O restante deste documento descreve a v1 (semana de 25 decisões do programador).


## Visão do produto

Jogo web narrativo de decisões, em português brasileiro, sobre a primeira semana de um funcionário recém-contratado numa empresa de tecnologia. Ensina Engenharia de Requisitos de forma indireta: o jogador vive as situações antes de saber os nomes dos conceitos.

- **Público:** público geral, qualquer idade e profissão, chegando principalmente pelo celular via Instagram e TikTok.
- **Sessão típica:** 8 a 12 minutos. Pode ser pausada e retomada.
- **Restrições:** sem cadastro, sem publicidade, sem pagamentos, sem banco de dados, sem APIs pagas, sem coleta de dados pessoais.

## Stakeholders do próprio jogo

| Stakeholder | Interesse |
|---|---|
| Criador (divulgação) | Telas marcantes para vídeo curto, compartilhamento fácil, link estável |
| Jogador casual | Diversão rápida no celular, humor, sem tela de "prova" |
| Estudante/professor | Conceitos de Engenharia de Requisitos corretos e explicados |
| Mantenedor | Conteúdo editável sem mexer no motor; testes confiáveis |

## Requisitos funcionais

| ID | Requisito |
|---|---|
| RF01 | O jogo tem 25 situações, 5 por dia, de segunda a sexta. |
| RF02 | Cada situação tem 3 alternativas; cada alternativa altera ao menos um indicador. |
| RF03 | Quatro indicadores: confiança do chefe (70), satisfação do cliente (70), qualidade do projeto (70) e energia (100), sempre entre 0 e 100. |
| RF04 | Consequências imediatas (texto + variação animada dos indicadores) após cada decisão. |
| RF05 | Consequências futuras: uma escolha pode agendar um efeito numa situação posterior. |
| RF06 | Memória de escolhas: textos e efeitos de situações futuras variam conforme escolhas anteriores. |
| RF07 | Demissão antecipada e esgotamento podem encerrar a partida antes de sexta. |
| RF08 | Tela de fim de expediente com resumo do dia, recuperação noturna e prévia do dia seguinte. |
| RF09 | Seis finais mutuamente exclusivos, com ilustração, animação, mensagem, estatísticas, análise das decisões e conceitos. |
| RF10 | Progresso salvo automaticamente no aparelho; "Continuar partida" na tela inicial. |
| RF11 | Jogar novamente a qualquer momento ao fim da partida. |
| RF12 | Compartilhar resultado: Web Share com imagem, Web Share com link, cópia de link, salvar card como imagem. |
| RF13 | Card de resultado 1080×1350 gerado no navegador. |
| RF14 | Introdução narrativa: contratação, crachá com nome opcional, apresentação da equipe, regras. |
| RF15 | Sons leves e opcionais, com controle de liga/desliga persistido. |
| RF16 | Apresentação variada: conversa presencial, mensagem instantânea, e-mail, reunião, notificação, comunicado do RH. |

## Requisitos não funcionais

| ID | Requisito | Como foi atendido |
|---|---|---|
| RNF01 | Mobile-first, uma mão | Alternativas empilhadas na parte de baixo, alvos ≥ 48 px, teclas 1/2/3 no desktop |
| RNF02 | Sem rolagem horizontal em 360–1366 px | Teste E2E em 360, 390, 430, 768 e 1366 px |
| RNF03 | Carregamento rápido | Arte 100% SVG inline, fontes auto-hospedadas, sem imagens externas |
| RNF04 | Compatível com Android, iPhone e navegadores internos | Testes em Chromium (Pixel 7) e WebKit (iPhone 13); fallbacks de share/download |
| RNF05 | Acessibilidade | Foco visível, foco gerenciado por tela, `aria-live` em diálogos, rótulos em retratos e indicadores, indicadores com número + padrão listrado + ícone "!" (não só cor), `prefers-reduced-motion` respeitado |
| RNF06 | Sem áudio antes de interação | `AudioContext` criado só no primeiro toque/tecla (teste E2E) |
| RNF07 | Robustez | Saves versionados e validados; decisões idempotentes contra clique duplo |
| RNF08 | Privacidade | Nenhuma requisição de rede além dos arquivos do jogo; nome fica só no `localStorage` |
| RNF09 | Manutenibilidade | Conteúdo em `src/content`, motor puro em `src/engine`, roteiro exportado automaticamente |

## Regras de negócio

Ver [REGRAS.md](REGRAS.md) — todas as constantes ficam em `src/engine/rules.ts`.

## Problemas de jogabilidade identificados e como foram tratados

| Risco | Tratamento |
|---|---|
| Alternativa "certa" óbvia | Toda situação tem ao menos duas alternativas com custo; boas práticas custam energia ou confiança do chefe no curto prazo. Testado em `content.test.ts`. |
| Indicadores saturando em 100 (jogo fácil demais) | Ganhos valem metade acima de 80 e há pressão diária. Na primeira simulação, 43% das partidas aleatórias davam "Funcionário do mês"; após o ajuste, 3%. |
| Premiar trabalho excessivo | Hora extra reduz a recuperação noturna e nunca é marcada como boa prática; quem maximiza desempenho a qualquer custo termina **Esgotado** (teste de estratégia). |
| Demissão sem aviso | Indicadores abaixo de 30 mostram padrão de perigo e "!"; o RH envia aviso ao fim do dia quando a confiança do chefe cai abaixo de 35. |
| Jogo virar prova escolar | Conceitos aparecem só como "post-it da Júlia" após a decisão e na tela final, com linguagem do dia a dia. |
| Final decidido no último clique | Situações 24 e 25 têm efeitos pequenos; o resultado reflete a semana inteira. |
