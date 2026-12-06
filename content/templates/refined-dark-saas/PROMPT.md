# PROMPT.md — Refined Dark SaaS

> Gerado de `tokens.json` e `guide.json` pelo DesignVault (versão 1.0.0). Edite as fontes, não este arquivo.

## Prompt resumido
Use o estilo "Refined Dark SaaS": Escritório à noite com a luz da tela. Cores: fundo #0B0C0E, painel #141518, hover e inputs #1B1D21, bordas #26282D, texto #EDEEF0, texto secundário #9A9CA3. Fontes: Inter em tudo. Raio principal 8px, espaçamento em múltiplos de 4px. Regras: Profundidade por superfície (bg → surface → surface-2) e borda, não por sombra; Azul só para ação, seleção e foco; Números em tabular-nums, alinhados à direita. Evite: Preto puro #000 no fundo; Gradientes coloridos.

## Prompt completo
### 1. Contexto visual
Escritório à noite com a luz da tela. Quase preto em camadas, texto claro levemente frio, um azul que só aparece no que é clicável ou selecionado. Densidade de ferramenta de trabalho.

### 2. Objetivo do design
Passar confiança e precisão para quem usa o produto o dia todo: muita informação, pouco ruído.

### 3. Princípios de composição
- Profundidade por superfície (bg → surface → surface-2) e borda, não por sombra
- Azul só para ação, seleção e foco
- Números em tabular-nums, alinhados à direita
- Ícones de 16 px com traço de 1,5 px

### 4. Paleta de cores
| Token | Papel | Valor |
|---|---|---|
| `--color-bg` | Fundo | #0B0C0E |
| `--color-surface` | Painel | #141518 |
| `--color-surface-2` | Hover e inputs | #1B1D21 |
| `--color-border` | Bordas | #26282D |
| `--color-text` | Texto | #EDEEF0 |
| `--color-text-2` | Texto secundário | #9A9CA3 |
| `--color-accent` | Ação e seleção | #5E9EFF |
| `--color-success` | Positivo | #3DD68C |
| `--color-danger` | Negativo | #FF6369 |

### 5. Tipografia e tamanhos
- Display: **Inter**
- Texto: **Inter**
- Mono: **JetBrains Mono**
- Carregar de: https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=JetBrains+Mono&display=swap

| Nível | Tamanho | Altura de linha | Peso | Tracking |
|---|---|---|---|---|
| display | 64px | 1.02 | 600 | -0.035em |
| h1 | 36px | 1.1 | 600 | -0.025em |
| h2 | 22px | 1.25 | 600 | -0.01em |
| body | 15px | 1.55 | 400 | 0 |
| small | 13px | 1.4 | 400 | 0 |

### 6. Hierarquia visual
- Título de página em h1, subtítulo em text-2
- Rótulos de KPI em small text-2, valor em h1
- Tabelas com cabeçalho em small 500

### 7. Espaçamentos
Base de 4px. Escala: 4px, 8px, 12px, 16px, 24px, 32px, 48px, 64px.

### 8. Sistema de grid
12 colunas, gutter de 24px, largura máxima de 1200px.
- Dashboard: sidebar de 232 px + conteúdo com cards em grid de 12
- Landing: hero centralizado com screenshot do produto em moldura de 1 px
- Espaçamento interno de cards 20 px

### 9. Componentes
- **Botão**: Primário com fundo accent e texto bg; secundário surface-2 com borda; altura 36 px; raio control. Estados: hover clareia 6%; foco com anel de 2 px accent.
- **Card KPI**: Surface, borda, raio card; rótulo, valor grande e variação com seta em success ou danger.
- **Tabela**: Linhas de 44 px, fio border entre linhas, hover surface-2, números à direita.
- **Sidebar**: Fundo bg, itens de 32 px, item ativo com surface-2 e ícone accent.
- **Gráfico de área**: Linha de 2 px accent com área em accent a 12%, meta tracejada sem preenchimento, grade horizontal em border; crosshair, tooltip com todas as séries, legenda que liga e desliga séries e seletor de período 7/30/90 dias. Estados: troca de período com skeleton curto e transição dos pontos.
- **Heatmap de atividade**: Células dia × hora em accent com opacidade proporcional; cada célula é botão com tooltip e foco.
- **Paleta de comandos**: Diálogo ⌘K com campo, lista filtrável e atalhos em mono. Estados: setas navegam, Enter executa, Esc fecha e devolve o foco.
- **Menu de linha**: Dropdown em surface-2 com borda e sombra pop, itens de 32 px. Estados: setas, Esc e foco de volta ao gatilho.
- **Estado vazio e toast**: Busca sem resultado mostra mensagem e botão de limpar; ações confirmam com toast em aria-live.

### 10. Bordas e sombras
Raios: `control` 8px, `card` 12px, `panel` 16px.
Sombras:
- `pop`: `0 12px 32px -12px #000000cc`
- `ring`: `0 0 0 1px #26282D`

### 11. Animações
Durações: `fast` 120ms, `base` 200ms. Curva: `cubic-bezier(.2,.7,.2,1)`.
- Painéis abrem com fade + 4 px de deslocamento em 200 ms
- KPIs contam até o valor em 600 ms
- Borda iluminada segue o cursor em cards (só com mouse)
- Feixe de luz girando na borda só no plano em destaque
- Sem animação com prefers-reduced-motion
- Com `prefers-reduced-motion: reduce`, troque animações por mudanças instantâneas.

### 12. Responsividade
- Abaixo de 1024 px a sidebar vira drawer
- KPIs de 4 para 2 colunas, e 1 abaixo de 560 px
- Tabelas largas rolam na horizontal dentro do card

### 13. Acessibilidade
- text-2 sobre surface com 6,6:1
- Variação positiva/negativa sempre com seta e sinal, não só cor
- Foco visível em todo controle

### 14. Restrições visuais
- Preto puro #000 no fundo
- Gradientes coloridos
- Sombras grandes em cards
- Mais de uma cor de ação

### 15. Instruções de implementação
- Defina font-variant-numeric: tabular-nums em tabelas e KPIs
- Crie os três níveis de superfície como variáveis e nunca invente um quarto
- Gráficos e efeitos do preview usam public/previews/_lib (DVCharts e DVFx, código próprio sem dependências); em produção, troque por uma biblioteca de gráficos acessível mantendo os mesmos estados
- Declare os tokens como variáveis CSS (`--color-*`, `--font-*`, `--text-*`, `--space-*`, `--radius-*`, `--shadow-*`) e use só elas.

## Build from scratch
Crie uma aplicação nova usando o estilo visual "Refined Dark SaaS" descrito abaixo.

Aplicação: [descreva o que ela faz, para quem e as funcionalidades principais]
Stack: [ex.: Next.js + Tailwind CSS, ou deixe o agente recomendar]

Antes de escrever telas, crie um theme.css com os tokens abaixo e um DESIGN.md com este conteúdo na raiz do projeto. Depois construa as páginas usando só esses tokens.

### 1. Contexto visual
Escritório à noite com a luz da tela. Quase preto em camadas, texto claro levemente frio, um azul que só aparece no que é clicável ou selecionado. Densidade de ferramenta de trabalho.

### 2. Objetivo do design
Passar confiança e precisão para quem usa o produto o dia todo: muita informação, pouco ruído.

### 3. Princípios de composição
- Profundidade por superfície (bg → surface → surface-2) e borda, não por sombra
- Azul só para ação, seleção e foco
- Números em tabular-nums, alinhados à direita
- Ícones de 16 px com traço de 1,5 px

### 4. Paleta de cores
| Token | Papel | Valor |
|---|---|---|
| `--color-bg` | Fundo | #0B0C0E |
| `--color-surface` | Painel | #141518 |
| `--color-surface-2` | Hover e inputs | #1B1D21 |
| `--color-border` | Bordas | #26282D |
| `--color-text` | Texto | #EDEEF0 |
| `--color-text-2` | Texto secundário | #9A9CA3 |
| `--color-accent` | Ação e seleção | #5E9EFF |
| `--color-success` | Positivo | #3DD68C |
| `--color-danger` | Negativo | #FF6369 |

### 5. Tipografia e tamanhos
- Display: **Inter**
- Texto: **Inter**
- Mono: **JetBrains Mono**
- Carregar de: https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=JetBrains+Mono&display=swap

| Nível | Tamanho | Altura de linha | Peso | Tracking |
|---|---|---|---|---|
| display | 64px | 1.02 | 600 | -0.035em |
| h1 | 36px | 1.1 | 600 | -0.025em |
| h2 | 22px | 1.25 | 600 | -0.01em |
| body | 15px | 1.55 | 400 | 0 |
| small | 13px | 1.4 | 400 | 0 |

### 6. Hierarquia visual
- Título de página em h1, subtítulo em text-2
- Rótulos de KPI em small text-2, valor em h1
- Tabelas com cabeçalho em small 500

### 7. Espaçamentos
Base de 4px. Escala: 4px, 8px, 12px, 16px, 24px, 32px, 48px, 64px.

### 8. Sistema de grid
12 colunas, gutter de 24px, largura máxima de 1200px.
- Dashboard: sidebar de 232 px + conteúdo com cards em grid de 12
- Landing: hero centralizado com screenshot do produto em moldura de 1 px
- Espaçamento interno de cards 20 px

### 9. Componentes
- **Botão**: Primário com fundo accent e texto bg; secundário surface-2 com borda; altura 36 px; raio control. Estados: hover clareia 6%; foco com anel de 2 px accent.
- **Card KPI**: Surface, borda, raio card; rótulo, valor grande e variação com seta em success ou danger.
- **Tabela**: Linhas de 44 px, fio border entre linhas, hover surface-2, números à direita.
- **Sidebar**: Fundo bg, itens de 32 px, item ativo com surface-2 e ícone accent.
- **Gráfico de área**: Linha de 2 px accent com área em accent a 12%, meta tracejada sem preenchimento, grade horizontal em border; crosshair, tooltip com todas as séries, legenda que liga e desliga séries e seletor de período 7/30/90 dias. Estados: troca de período com skeleton curto e transição dos pontos.
- **Heatmap de atividade**: Células dia × hora em accent com opacidade proporcional; cada célula é botão com tooltip e foco.
- **Paleta de comandos**: Diálogo ⌘K com campo, lista filtrável e atalhos em mono. Estados: setas navegam, Enter executa, Esc fecha e devolve o foco.
- **Menu de linha**: Dropdown em surface-2 com borda e sombra pop, itens de 32 px. Estados: setas, Esc e foco de volta ao gatilho.
- **Estado vazio e toast**: Busca sem resultado mostra mensagem e botão de limpar; ações confirmam com toast em aria-live.

### 10. Bordas e sombras
Raios: `control` 8px, `card` 12px, `panel` 16px.
Sombras:
- `pop`: `0 12px 32px -12px #000000cc`
- `ring`: `0 0 0 1px #26282D`

### 11. Animações
Durações: `fast` 120ms, `base` 200ms. Curva: `cubic-bezier(.2,.7,.2,1)`.
- Painéis abrem com fade + 4 px de deslocamento em 200 ms
- KPIs contam até o valor em 600 ms
- Borda iluminada segue o cursor em cards (só com mouse)
- Feixe de luz girando na borda só no plano em destaque
- Sem animação com prefers-reduced-motion
- Com `prefers-reduced-motion: reduce`, troque animações por mudanças instantâneas.

### 12. Responsividade
- Abaixo de 1024 px a sidebar vira drawer
- KPIs de 4 para 2 colunas, e 1 abaixo de 560 px
- Tabelas largas rolam na horizontal dentro do card

### 13. Acessibilidade
- text-2 sobre surface com 6,6:1
- Variação positiva/negativa sempre com seta e sinal, não só cor
- Foco visível em todo controle

### 14. Restrições visuais
- Preto puro #000 no fundo
- Gradientes coloridos
- Sombras grandes em cards
- Mais de uma cor de ação

### 15. Instruções de implementação
- Defina font-variant-numeric: tabular-nums em tabelas e KPIs
- Crie os três níveis de superfície como variáveis e nunca invente um quarto
- Gráficos e efeitos do preview usam public/previews/_lib (DVCharts e DVFx, código próprio sem dependências); em produção, troque por uma biblioteca de gráficos acessível mantendo os mesmos estados
- Declare os tokens como variáveis CSS (`--color-*`, `--font-*`, `--text-*`, `--space-*`, `--radius-*`, `--shadow-*`) e use só elas.

## Restyle existing project
Aplique o estilo visual "Refined Dark SaaS" a este projeto existente **sem alterar funcionalidades, rotas, dados, textos ou regras de negócio**.

Passos:
1. Leia a estrutura atual (componentes, estilos globais, tema) antes de mudar qualquer coisa.
2. Crie um theme.css com os tokens abaixo e troque cores, fontes, raios e sombras avulsos por essas variáveis.
3. Ajuste os componentes existentes para seguir as regras da seção 9, sem renomear props nem mudar comportamento.
4. Confira desktop e mobile (390 px), navegação por teclado e contraste.
5. Liste no fim o que foi alterado e o que ficou fora por depender de mudança funcional.

### 1. Contexto visual
Escritório à noite com a luz da tela. Quase preto em camadas, texto claro levemente frio, um azul que só aparece no que é clicável ou selecionado. Densidade de ferramenta de trabalho.

### 2. Objetivo do design
Passar confiança e precisão para quem usa o produto o dia todo: muita informação, pouco ruído.

### 3. Princípios de composição
- Profundidade por superfície (bg → surface → surface-2) e borda, não por sombra
- Azul só para ação, seleção e foco
- Números em tabular-nums, alinhados à direita
- Ícones de 16 px com traço de 1,5 px

### 4. Paleta de cores
| Token | Papel | Valor |
|---|---|---|
| `--color-bg` | Fundo | #0B0C0E |
| `--color-surface` | Painel | #141518 |
| `--color-surface-2` | Hover e inputs | #1B1D21 |
| `--color-border` | Bordas | #26282D |
| `--color-text` | Texto | #EDEEF0 |
| `--color-text-2` | Texto secundário | #9A9CA3 |
| `--color-accent` | Ação e seleção | #5E9EFF |
| `--color-success` | Positivo | #3DD68C |
| `--color-danger` | Negativo | #FF6369 |

### 5. Tipografia e tamanhos
- Display: **Inter**
- Texto: **Inter**
- Mono: **JetBrains Mono**
- Carregar de: https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=JetBrains+Mono&display=swap

| Nível | Tamanho | Altura de linha | Peso | Tracking |
|---|---|---|---|---|
| display | 64px | 1.02 | 600 | -0.035em |
| h1 | 36px | 1.1 | 600 | -0.025em |
| h2 | 22px | 1.25 | 600 | -0.01em |
| body | 15px | 1.55 | 400 | 0 |
| small | 13px | 1.4 | 400 | 0 |

### 6. Hierarquia visual
- Título de página em h1, subtítulo em text-2
- Rótulos de KPI em small text-2, valor em h1
- Tabelas com cabeçalho em small 500

### 7. Espaçamentos
Base de 4px. Escala: 4px, 8px, 12px, 16px, 24px, 32px, 48px, 64px.

### 8. Sistema de grid
12 colunas, gutter de 24px, largura máxima de 1200px.
- Dashboard: sidebar de 232 px + conteúdo com cards em grid de 12
- Landing: hero centralizado com screenshot do produto em moldura de 1 px
- Espaçamento interno de cards 20 px

### 9. Componentes
- **Botão**: Primário com fundo accent e texto bg; secundário surface-2 com borda; altura 36 px; raio control. Estados: hover clareia 6%; foco com anel de 2 px accent.
- **Card KPI**: Surface, borda, raio card; rótulo, valor grande e variação com seta em success ou danger.
- **Tabela**: Linhas de 44 px, fio border entre linhas, hover surface-2, números à direita.
- **Sidebar**: Fundo bg, itens de 32 px, item ativo com surface-2 e ícone accent.
- **Gráfico de área**: Linha de 2 px accent com área em accent a 12%, meta tracejada sem preenchimento, grade horizontal em border; crosshair, tooltip com todas as séries, legenda que liga e desliga séries e seletor de período 7/30/90 dias. Estados: troca de período com skeleton curto e transição dos pontos.
- **Heatmap de atividade**: Células dia × hora em accent com opacidade proporcional; cada célula é botão com tooltip e foco.
- **Paleta de comandos**: Diálogo ⌘K com campo, lista filtrável e atalhos em mono. Estados: setas navegam, Enter executa, Esc fecha e devolve o foco.
- **Menu de linha**: Dropdown em surface-2 com borda e sombra pop, itens de 32 px. Estados: setas, Esc e foco de volta ao gatilho.
- **Estado vazio e toast**: Busca sem resultado mostra mensagem e botão de limpar; ações confirmam com toast em aria-live.

### 10. Bordas e sombras
Raios: `control` 8px, `card` 12px, `panel` 16px.
Sombras:
- `pop`: `0 12px 32px -12px #000000cc`
- `ring`: `0 0 0 1px #26282D`

### 11. Animações
Durações: `fast` 120ms, `base` 200ms. Curva: `cubic-bezier(.2,.7,.2,1)`.
- Painéis abrem com fade + 4 px de deslocamento em 200 ms
- KPIs contam até o valor em 600 ms
- Borda iluminada segue o cursor em cards (só com mouse)
- Feixe de luz girando na borda só no plano em destaque
- Sem animação com prefers-reduced-motion
- Com `prefers-reduced-motion: reduce`, troque animações por mudanças instantâneas.

### 12. Responsividade
- Abaixo de 1024 px a sidebar vira drawer
- KPIs de 4 para 2 colunas, e 1 abaixo de 560 px
- Tabelas largas rolam na horizontal dentro do card

### 13. Acessibilidade
- text-2 sobre surface com 6,6:1
- Variação positiva/negativa sempre com seta e sinal, não só cor
- Foco visível em todo controle

### 14. Restrições visuais
- Preto puro #000 no fundo
- Gradientes coloridos
- Sombras grandes em cards
- Mais de uma cor de ação

### 15. Instruções de implementação
- Defina font-variant-numeric: tabular-nums em tabelas e KPIs
- Crie os três níveis de superfície como variáveis e nunca invente um quarto
- Gráficos e efeitos do preview usam public/previews/_lib (DVCharts e DVFx, código próprio sem dependências); em produção, troque por uma biblioteca de gráficos acessível mantendo os mesmos estados
- Declare os tokens como variáveis CSS (`--color-*`, `--font-*`, `--text-*`, `--space-*`, `--radius-*`, `--shadow-*`) e use só elas.
