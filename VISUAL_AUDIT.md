# VISUAL_AUDIT.md — auditoria visual dos templates

Data: 2026-12-06. Escopo: os 17 templates publicados na V1 (previews em `public/previews/<slug>/`).
Método: leitura do código de cada preview, prints em 1440, 820 e 390 px e checagem manual de interações.

## 1. Notas por template (1 = fraco, 5 = excelente; — = não se aplica)

| Template | Identidade | Composição e tipografia | Componentes | Gráficos | Interação e movimento | Responsivo | Acessibilidade | Fidelidade ao estilo | Prioridade |
|---|---|---|---|---|---|---|---|---|---|
| Refined Dark SaaS | 3 | 3 | 2 | 2 | 1 | 3 | 4 | 3 | **Alta (POC)** |
| Fintech | 3 | 3 | 2 | 2 | 2 | 3 | 4 | 3 | **Alta (POC)** |
| Bento Grid | 3 | 3 | 2 | 1 | 1 | 4 | 4 | 3 | **Alta (POC)** |
| Gamification | 4 | 3 | 3 | 2 | 3 | 4 | 4 | 4 | Alta (onda 2) |
| Developer Dashboard | 4 | 4 | 3 | 2 | 2 | 4 | 4 | 4 | Média (onda 2) |
| Glassmorphism | 4 | 3 | 3 | — | 2 | 4 | 3 | 4 | Média (onda 2) |
| Healthcare | 3 | 3 | 3 | — | 3 | 4 | 4 | 3 | Média (onda 3) |
| Swiss International | 4 | 4 | 2 | — | 1 | 4 | 4 | 4 | Média (onda 3) |
| Claymorphism | 4 | 3 | 3 | — | 2 | 4 | 4 | 4 | Média (onda 3) |
| Editorial Magazine | 4 | 4 | 3 | — | 1 | 4 | 4 | 4 | Baixa |
| Brutalism | 4 | 4 | 3 | — | 3 | 4 | 4 | 4 | Baixa |
| Retro Futurism | 4 | 4 | 3 | — | 3 | 4 | 4 | 4 | Baixa |
| Floating Diorama | 5 | 4 | 4 | — | 5 | 4 | 4 | 5 | Baixa |
| Cinematic Flight | 5 | 4 | 3 | — | 5 | 4 | 3 | 5 | Baixa |
| Interactive Particle Object | 5 | 4 | 3 | — | 5 | 4 | 3 | 5 | Baixa |
| Depth Gallery Tunnel | 4 | 4 | 3 | — | 4 | 4 | 4 | 4 | Baixa |
| Isometric Explainer | 4 | 4 | 3 | — | 4 | 4 | 4 | 4 | Baixa |

## 2. Problemas encontrados

### Gerais
1. **Gráficos de mentira**: linhas e barras são SVG ou `div` fixos, sem eixo legível, sem tooltip, sem legenda clicável, sem troca de período. Não demonstram nada do estilo em dados reais.
2. **Componentes no mínimo**: botões, cards e inputs só com estado de hover; faltam dropdowns, tooltips, modais, calendários, estados de carregamento e vazio.
3. **Sem movimento com propósito**: entrada da página é instantânea, números não contam, nada responde ao cursor nos estilos que pedem isso (SaaS, bento, glass).
4. **Diferenciação parcial**: Refined Dark SaaS, Fintech e Bento compartilham o mesmo esqueleto (hero centralizado + 3 cards). A identidade está nas cores, não na linguagem.
5. **Cada preview reinventa tudo**: não há biblioteca comum de gráficos e efeitos, então a qualidade varia e o código não vira componente reaproveitável.

### Por template (os três escolhidos)
- **Refined Dark SaaS**: KPIs sem sparkline nem tendência; gráfico principal estático; tabela sem ordenação nem busca; sem command palette, que é a assinatura desse tipo de produto; landing sem microinterações nas superfícies.
- **Fintech**: barras em `div` sem valores; extrato sem filtro; nenhum gráfico de investimento (candlestick, alocação); cartão virtual chapado; sem seleção de período.
- **Bento Grid**: blocos estáticos; "indicadores dinâmicos" inexistentes; mockup de celular feito de retângulos cinza; sem hover que revele conteúdo; tema escuro nunca exibido.

### Onda 2 e 3 (resumo)
- Gamification: falta animação de recompensa real (subir de nível, confete com movimento reduzido respeitado) e ranking animado.
- Developer Dashboard: gráfico de erros sem tooltip; falta heatmap de latência por hora; logs sem filtro.
- Glassmorphism: luz não reage ao cursor; falta iluminação contextual nas bordas.
- Swiss: tipografia boa, mas sem nenhuma interação; grid poderia aparecer ao passar o mouse; índice numérico estático.
- Healthcare e Claymorphism: calendários e agendamento podem ganhar estados completos (carregando, sem horários, confirmado).

## 3. Licenças das referências (conferidas em 2026-12-06)

| Biblioteca | Licença | Pode reaproveitar código no DesignVault? |
|---|---|---|
| Magic UI | MIT | Sim, mantendo o aviso de licença |
| Motion Primitives | MIT | Sim, mantendo o aviso |
| Uiverse (galaxy) | MIT (crédito pedido, não exigido) | Sim, com crédito |
| React Bits | MIT + Commons Clause | Usar em produto final sim; **não** redistribuir num acervo de templates/componentes — só como referência de ideia |
| Aceternity UI (Pro) | Licença própria | **Não** redistribuir em biblioteca de templates; só referência de ideia |
| 21st.dev, Origin UI, Kokonut UI, ECharts, Nivo, Tremor, visx, ApexCharts, Recharts, D3, GSAP, anime.js, Rive | A conferir uma a uma na Fase 3, antes de qualquer cópia | Até lá, nada copiado |

Decisão desta rodada: **nenhum código de terceiros foi copiado**. Gráficos e efeitos foram escritos do zero em `public/previews/_lib/`, em JavaScript puro e SVG, com a ideia de cada efeito descrita pelo nome genérico (spotlight, contador animado, borda animada), não pela implementação de alguém.

## 4. Por que gráficos próprios, e não uma biblioteca
- Os previews rodam em iframe isolado e precisam carregar rápido; ECharts sozinho passa de 1 MB.
- Gráfico em SVG lê as variáveis do `theme.css`, então muda de cor junto com o template (inclusive claro/escuro).
- Sem dependência, sem dúvida de licença e o código vira componente do Registry direto.
- Quando um projeto real precisar de zoom com milhares de pontos ou Sankey, o prompt recomenda a biblioteca (Recharts ou ECharts) em vez da nossa.

## 5. Padrão de qualidade (vale para todos os templates daqui em diante)

Um template só é considerado pronto quando:

| # | Critério | Como verificar |
|---|---|---|
| Q1 | Linguagem visual própria: layout, componentes e movimento mudam, não só cor e fonte | Comparar prints lado a lado com os outros templates da mesma categoria |
| Q2 | Pelo menos 6 componentes com todos os estados (padrão, hover, foco, ativo, desabilitado, carregando ou vazio quando fizer sentido) | Navegar por teclado e mouse |
| Q3 | Gráficos com finalidade clara, eixo legível, tooltip, legenda clicável quando há séries, troca de período quando há tempo | Playwright: hover mostra tooltip; clique na legenda some a série |
| Q4 | Movimento com propósito: entrada em sequência, números contando, hover que revela algo; nada em loop sem motivo | Assistir à carga da página |
| Q5 | `prefers-reduced-motion` desliga animações sem quebrar o conteúdo final | Playwright com `reduced_motion="reduce"` |
| Q6 | Nada rola para o lado em 390, 820 e 1440 px | `scrollWidth` igual à largura da janela |
| Q7 | Contraste AA em texto e foco visível | Cálculo de contraste dos pares usados |
| Q8 | Console limpo e sem dependência externa além de fontes | Playwright coleta erros |
| Q9 | Só efeitos coerentes com o estilo (tabela de efeitos por template no guide.json) | Revisão do guide.json |
| Q10 | DESIGN.md e PROMPT.md descrevem os componentes e efeitos novos | `npm run content` + leitura |

## 6. Resultado da prova de conceito
Os três templates escolhidos foram reescritos sobre a base nova `public/previews/_lib` (DVCharts: área, barras agrupadas e empilhadas, sparkline, donut, medidor, heatmap, candles, cascata, bullet; DVFx: contador, entrada em sequência, spotlight, magnético, inclinação 3D, tooltip acessível, skeleton, borda animada).

| Template | Antes | Depois | O que entrou |
|---|---|---|---|
| Refined Dark SaaS (landing + dashboard) | 2 | 4,5 | Gráfico de área com meta, crosshair, tooltip, legenda e período 7/30/90 com skeleton; heatmap de atividade; donut; tabela com busca, ordenação (`aria-sort`), estado vazio e menu por linha; paleta ⌘K; toasts; landing com produto ao vivo, bento com spotlight e preços mensal/anual |
| Fintech (landing + dashboard) | 2,5 | 4,5 | Saldo com contador e ocultar; saldo 1M/6M/12M; cascata do mês; candles de um fundo fictício; extrato com filtros, busca e estado vazio; calendário de contas; cartão com inclinação 3D; metas em bullet; landing com simulador de reserva (aviso de simulação ilustrativa) |
| Bento Grid (landing) | 2 | 4,5 | Blocos que funcionam: dividir conta com stepper, medidor de meta, barras empilhadas com tooltip, switches, troca de tema no próprio bloco, malha de gradiente, spotlight e entrada em sequência |

## 7. Testes da prova de conceito (2026-12-06)
- **Largura:** `scrollWidth` igual à janela em 1440, 820 e 390 px nas 5 páginas.
- **Console:** nenhum erro em nenhuma página e tamanho.
- **Movimento reduzido:** com `prefers-reduced-motion: reduce` o conteúdo final aparece completo, sem animação.
- **Interações (Playwright):** tooltip do gráfico mostra as duas séries; legenda esconde a série; ordenação e estado vazio da tabela; menu por linha com teclado; ⌘K; toast; troca de período; dividir conta (4 pessoas → R$ 362,50 cada); switch; troca de tema; simulador (R$ 1.000 por 60 meses → R$ 76.561).
- **Temas:** Fintech e Bento conferidos no claro e no escuro (corrigido botão contornado sem texto no escuro da landing Fintech).
- **Miniaturas** refeitas para os três.

### Próximas ondas
- Onda 2: Gamification, Developer Dashboard, Glassmorphism.
- Onda 3: Healthcare, Swiss, Claymorphism.
- Depois: Component Registry e categoria Visual Effects (V2), com escolha de componentes e efeitos no Builder.
