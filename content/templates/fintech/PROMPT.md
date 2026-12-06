# PROMPT.md — Fintech

> Gerado de `tokens.json` e `guide.json` pelo DesignVault (versão 1.0.0). Edite as fontes, não este arquivo.

## Prompt resumido
Use o estilo "Fintech": Agência bancária sem fila: fundo claro arejado (ou azul-noite no escuro), cartões brancos com sombra mínima, um verde-petróleo que transmite segurança e números grandes e precisos no centro de tudo. Cores: fundo #F6F8FB, cartões e painéis #FFFFFF, texto #0B1220, texto secundário #556074, marca e ação #0E7C66, entrada #11865A. Fontes: Sora nos títulos e Inter no texto. Raio principal 10px, espaçamento em múltiplos de 4px. Regras: O saldo é o maior elemento da tela; Valores sempre com sinal, moeda e alinhamento à direita; Verde-petróleo para marca e ação; positivo e negativo têm cores próprias. Evite: Vermelho e verde sem sinal; Gradientes no fundo.

## Prompt completo
### 1. Contexto visual
Agência bancária sem fila: fundo claro arejado (ou azul-noite no escuro), cartões brancos com sombra mínima, um verde-petróleo que transmite segurança e números grandes e precisos no centro de tudo.

### 2. Objetivo do design
Fazer a pessoa entender o próprio dinheiro em segundos: saldo, entradas, saídas e próxima ação.

### 3. Princípios de composição
- O saldo é o maior elemento da tela
- Valores sempre com sinal, moeda e alinhamento à direita
- Verde-petróleo para marca e ação; positivo e negativo têm cores próprias
- Dados sensíveis com opção de ocultar

### 4. Paleta de cores
| Token | Papel | Claro | Escuro |
|---|---|---|---|
| `--color-bg` | Fundo | #F6F8FB | #0B1220 |
| `--color-surface` | Cartões e painéis | #FFFFFF | #111A2E |
| `--color-ink` | Texto | #0B1220 | #E7ECF5 |
| `--color-text-2` | Texto secundário | #556074 | #97A3BB |
| `--color-primary` | Marca e ação | #0E7C66 | #2FC4A2 |
| `--color-positive` | Entrada | #11865A | #35D08C |
| `--color-negative` | Saída | #C93B3B | #FF7A7A |
| `--color-border` | Bordas | #E3E8F0 | #1E2A44 |

### 5. Tipografia e tamanhos
- Display: **Sora**
- Texto: **Inter**
- Mono: **Roboto Mono**
- Carregar de: https://fonts.googleapis.com/css2?family=Sora:wght@500;600;700&family=Inter:wght@400;500;600&family=Roboto+Mono:wght@500&display=swap

| Nível | Tamanho | Altura de linha | Peso | Tracking |
|---|---|---|---|---|
| display | 60px | 1.05 | 600 | -0.03em |
| h1 | 34px | 1.1 | 600 | -0.02em |
| h2 | 20px | 1.3 | 600 | 0 |
| body | 15px | 1.55 | 400 | 0 |
| amount | 28px | 1.1 | 600 | -0.01em |

### 6. Hierarquia visual
- Saldo em display com centavos menores
- Ações rápidas em ícones redondos com rótulo
- Extrato agrupado por dia

### 7. Espaçamentos
Base de 4px. Escala: 4px, 8px, 12px, 16px, 24px, 32px, 48px, 64px.

### 8. Sistema de grid
12 colunas, gutter de 24px, largura máxima de 1200px.
- Dashboard: coluna principal de 8 e lateral de 4
- Landing: hero com mockup de celular à direita
- Cards com 24 px de padding

### 9. Componentes
- **Card de saldo**: Surface, raio card, saldo em display, botão de olho para ocultar, variação do mês. Estados: oculto mostra •••• com aria-label.
- **Linha de extrato**: Ícone 36 px em círculo, descrição, data em text-2 e valor em mono alinhado à direita (positive ou negative com sinal).
- **Botão**: Primary com texto branco, 44 px, raio control. Estados: hover escurece 8%; foco anel 2 px primary com offset.
- **Cartão virtual**: Retângulo 1,586:1, gradiente primary → ink, número final e bandeira em texto.
- **Gráfico de saldo**: Área em primary com crosshair, tooltip em moeda e período 1M/6M/12M.
- **Cascata do mês**: Saldo inicial, entradas em positive, saídas em negative e saldo final; tooltip por barra.
- **Candles**: Velas com alta em positive e baixa em negative, tooltip com abertura, máxima, mínima e fechamento.
- **Calendário de contas**: Mês em grade com pontos nos dias de vencimento e anel no dia de hoje. Estados: dia selecionado com aria-pressed mostra as contas.
- **Barra de meta**: Bullet chart com faixas, valor e marcador de alvo.
- **Simulador**: Sliders de depósito e prazo que redesenham a projeção e o total, com aviso de simulação ilustrativa.

### 10. Bordas e sombras
Raios: `control` 10px, `card` 16px, `pill` 999px.
Sombras:
- `card`: `0 1px 2px #0B12200d, 0 8px 24px -12px #0B12201f`

### 11. Animações
Durações: `fast` 120ms, `count` 600ms. Curva: `cubic-bezier(.2,.7,.2,1)`.
- Saldo conta de 0 ao valor em 600 ms na primeira carga
- Troca de período com transição dos pontos do gráfico
- Cartão virtual inclina com o cursor e reflexo de luz (só com mouse)
- Sem animação com prefers-reduced-motion
- Com `prefers-reduced-motion: reduce`, troque animações por mudanças instantâneas.

### 12. Responsividade
- Abaixo de 1024 px a lateral desce para baixo do saldo
- No mobile as ações rápidas viram carrossel horizontal
- Extrato com valores sem quebra de linha

### 13. Acessibilidade
- Positivo/negativo com sinal + e − além da cor
- text-2 sobre surface acima de 6:1 nos dois temas
- Valores lidos por leitor de tela como moeda

### 14. Restrições visuais
- Vermelho e verde sem sinal
- Gradientes no fundo
- Números em fonte proporcional em tabelas

### 15. Instruções de implementação
- font-variant-numeric: tabular-nums em todos os valores
- Tema escuro via [data-theme=dark] trocando só as variáveis de cor
- Gráficos e efeitos do preview usam public/previews/_lib (DVCharts e DVFx); fundos e ativos no preview são fictícios
- Declare os tokens como variáveis CSS (`--color-*`, `--font-*`, `--text-*`, `--space-*`, `--radius-*`, `--shadow-*`) e use só elas.

## Build from scratch
Crie uma aplicação nova usando o estilo visual "Fintech" descrito abaixo.

Aplicação: [descreva o que ela faz, para quem e as funcionalidades principais]
Stack: [ex.: Next.js + Tailwind CSS, ou deixe o agente recomendar]

Antes de escrever telas, crie um theme.css com os tokens abaixo e um DESIGN.md com este conteúdo na raiz do projeto. Depois construa as páginas usando só esses tokens.

### 1. Contexto visual
Agência bancária sem fila: fundo claro arejado (ou azul-noite no escuro), cartões brancos com sombra mínima, um verde-petróleo que transmite segurança e números grandes e precisos no centro de tudo.

### 2. Objetivo do design
Fazer a pessoa entender o próprio dinheiro em segundos: saldo, entradas, saídas e próxima ação.

### 3. Princípios de composição
- O saldo é o maior elemento da tela
- Valores sempre com sinal, moeda e alinhamento à direita
- Verde-petróleo para marca e ação; positivo e negativo têm cores próprias
- Dados sensíveis com opção de ocultar

### 4. Paleta de cores
| Token | Papel | Claro | Escuro |
|---|---|---|---|
| `--color-bg` | Fundo | #F6F8FB | #0B1220 |
| `--color-surface` | Cartões e painéis | #FFFFFF | #111A2E |
| `--color-ink` | Texto | #0B1220 | #E7ECF5 |
| `--color-text-2` | Texto secundário | #556074 | #97A3BB |
| `--color-primary` | Marca e ação | #0E7C66 | #2FC4A2 |
| `--color-positive` | Entrada | #11865A | #35D08C |
| `--color-negative` | Saída | #C93B3B | #FF7A7A |
| `--color-border` | Bordas | #E3E8F0 | #1E2A44 |

### 5. Tipografia e tamanhos
- Display: **Sora**
- Texto: **Inter**
- Mono: **Roboto Mono**
- Carregar de: https://fonts.googleapis.com/css2?family=Sora:wght@500;600;700&family=Inter:wght@400;500;600&family=Roboto+Mono:wght@500&display=swap

| Nível | Tamanho | Altura de linha | Peso | Tracking |
|---|---|---|---|---|
| display | 60px | 1.05 | 600 | -0.03em |
| h1 | 34px | 1.1 | 600 | -0.02em |
| h2 | 20px | 1.3 | 600 | 0 |
| body | 15px | 1.55 | 400 | 0 |
| amount | 28px | 1.1 | 600 | -0.01em |

### 6. Hierarquia visual
- Saldo em display com centavos menores
- Ações rápidas em ícones redondos com rótulo
- Extrato agrupado por dia

### 7. Espaçamentos
Base de 4px. Escala: 4px, 8px, 12px, 16px, 24px, 32px, 48px, 64px.

### 8. Sistema de grid
12 colunas, gutter de 24px, largura máxima de 1200px.
- Dashboard: coluna principal de 8 e lateral de 4
- Landing: hero com mockup de celular à direita
- Cards com 24 px de padding

### 9. Componentes
- **Card de saldo**: Surface, raio card, saldo em display, botão de olho para ocultar, variação do mês. Estados: oculto mostra •••• com aria-label.
- **Linha de extrato**: Ícone 36 px em círculo, descrição, data em text-2 e valor em mono alinhado à direita (positive ou negative com sinal).
- **Botão**: Primary com texto branco, 44 px, raio control. Estados: hover escurece 8%; foco anel 2 px primary com offset.
- **Cartão virtual**: Retângulo 1,586:1, gradiente primary → ink, número final e bandeira em texto.
- **Gráfico de saldo**: Área em primary com crosshair, tooltip em moeda e período 1M/6M/12M.
- **Cascata do mês**: Saldo inicial, entradas em positive, saídas em negative e saldo final; tooltip por barra.
- **Candles**: Velas com alta em positive e baixa em negative, tooltip com abertura, máxima, mínima e fechamento.
- **Calendário de contas**: Mês em grade com pontos nos dias de vencimento e anel no dia de hoje. Estados: dia selecionado com aria-pressed mostra as contas.
- **Barra de meta**: Bullet chart com faixas, valor e marcador de alvo.
- **Simulador**: Sliders de depósito e prazo que redesenham a projeção e o total, com aviso de simulação ilustrativa.

### 10. Bordas e sombras
Raios: `control` 10px, `card` 16px, `pill` 999px.
Sombras:
- `card`: `0 1px 2px #0B12200d, 0 8px 24px -12px #0B12201f`

### 11. Animações
Durações: `fast` 120ms, `count` 600ms. Curva: `cubic-bezier(.2,.7,.2,1)`.
- Saldo conta de 0 ao valor em 600 ms na primeira carga
- Troca de período com transição dos pontos do gráfico
- Cartão virtual inclina com o cursor e reflexo de luz (só com mouse)
- Sem animação com prefers-reduced-motion
- Com `prefers-reduced-motion: reduce`, troque animações por mudanças instantâneas.

### 12. Responsividade
- Abaixo de 1024 px a lateral desce para baixo do saldo
- No mobile as ações rápidas viram carrossel horizontal
- Extrato com valores sem quebra de linha

### 13. Acessibilidade
- Positivo/negativo com sinal + e − além da cor
- text-2 sobre surface acima de 6:1 nos dois temas
- Valores lidos por leitor de tela como moeda

### 14. Restrições visuais
- Vermelho e verde sem sinal
- Gradientes no fundo
- Números em fonte proporcional em tabelas

### 15. Instruções de implementação
- font-variant-numeric: tabular-nums em todos os valores
- Tema escuro via [data-theme=dark] trocando só as variáveis de cor
- Gráficos e efeitos do preview usam public/previews/_lib (DVCharts e DVFx); fundos e ativos no preview são fictícios
- Declare os tokens como variáveis CSS (`--color-*`, `--font-*`, `--text-*`, `--space-*`, `--radius-*`, `--shadow-*`) e use só elas.

## Restyle existing project
Aplique o estilo visual "Fintech" a este projeto existente **sem alterar funcionalidades, rotas, dados, textos ou regras de negócio**.

Passos:
1. Leia a estrutura atual (componentes, estilos globais, tema) antes de mudar qualquer coisa.
2. Crie um theme.css com os tokens abaixo e troque cores, fontes, raios e sombras avulsos por essas variáveis.
3. Ajuste os componentes existentes para seguir as regras da seção 9, sem renomear props nem mudar comportamento.
4. Confira desktop e mobile (390 px), navegação por teclado e contraste.
5. Liste no fim o que foi alterado e o que ficou fora por depender de mudança funcional.

### 1. Contexto visual
Agência bancária sem fila: fundo claro arejado (ou azul-noite no escuro), cartões brancos com sombra mínima, um verde-petróleo que transmite segurança e números grandes e precisos no centro de tudo.

### 2. Objetivo do design
Fazer a pessoa entender o próprio dinheiro em segundos: saldo, entradas, saídas e próxima ação.

### 3. Princípios de composição
- O saldo é o maior elemento da tela
- Valores sempre com sinal, moeda e alinhamento à direita
- Verde-petróleo para marca e ação; positivo e negativo têm cores próprias
- Dados sensíveis com opção de ocultar

### 4. Paleta de cores
| Token | Papel | Claro | Escuro |
|---|---|---|---|
| `--color-bg` | Fundo | #F6F8FB | #0B1220 |
| `--color-surface` | Cartões e painéis | #FFFFFF | #111A2E |
| `--color-ink` | Texto | #0B1220 | #E7ECF5 |
| `--color-text-2` | Texto secundário | #556074 | #97A3BB |
| `--color-primary` | Marca e ação | #0E7C66 | #2FC4A2 |
| `--color-positive` | Entrada | #11865A | #35D08C |
| `--color-negative` | Saída | #C93B3B | #FF7A7A |
| `--color-border` | Bordas | #E3E8F0 | #1E2A44 |

### 5. Tipografia e tamanhos
- Display: **Sora**
- Texto: **Inter**
- Mono: **Roboto Mono**
- Carregar de: https://fonts.googleapis.com/css2?family=Sora:wght@500;600;700&family=Inter:wght@400;500;600&family=Roboto+Mono:wght@500&display=swap

| Nível | Tamanho | Altura de linha | Peso | Tracking |
|---|---|---|---|---|
| display | 60px | 1.05 | 600 | -0.03em |
| h1 | 34px | 1.1 | 600 | -0.02em |
| h2 | 20px | 1.3 | 600 | 0 |
| body | 15px | 1.55 | 400 | 0 |
| amount | 28px | 1.1 | 600 | -0.01em |

### 6. Hierarquia visual
- Saldo em display com centavos menores
- Ações rápidas em ícones redondos com rótulo
- Extrato agrupado por dia

### 7. Espaçamentos
Base de 4px. Escala: 4px, 8px, 12px, 16px, 24px, 32px, 48px, 64px.

### 8. Sistema de grid
12 colunas, gutter de 24px, largura máxima de 1200px.
- Dashboard: coluna principal de 8 e lateral de 4
- Landing: hero com mockup de celular à direita
- Cards com 24 px de padding

### 9. Componentes
- **Card de saldo**: Surface, raio card, saldo em display, botão de olho para ocultar, variação do mês. Estados: oculto mostra •••• com aria-label.
- **Linha de extrato**: Ícone 36 px em círculo, descrição, data em text-2 e valor em mono alinhado à direita (positive ou negative com sinal).
- **Botão**: Primary com texto branco, 44 px, raio control. Estados: hover escurece 8%; foco anel 2 px primary com offset.
- **Cartão virtual**: Retângulo 1,586:1, gradiente primary → ink, número final e bandeira em texto.
- **Gráfico de saldo**: Área em primary com crosshair, tooltip em moeda e período 1M/6M/12M.
- **Cascata do mês**: Saldo inicial, entradas em positive, saídas em negative e saldo final; tooltip por barra.
- **Candles**: Velas com alta em positive e baixa em negative, tooltip com abertura, máxima, mínima e fechamento.
- **Calendário de contas**: Mês em grade com pontos nos dias de vencimento e anel no dia de hoje. Estados: dia selecionado com aria-pressed mostra as contas.
- **Barra de meta**: Bullet chart com faixas, valor e marcador de alvo.
- **Simulador**: Sliders de depósito e prazo que redesenham a projeção e o total, com aviso de simulação ilustrativa.

### 10. Bordas e sombras
Raios: `control` 10px, `card` 16px, `pill` 999px.
Sombras:
- `card`: `0 1px 2px #0B12200d, 0 8px 24px -12px #0B12201f`

### 11. Animações
Durações: `fast` 120ms, `count` 600ms. Curva: `cubic-bezier(.2,.7,.2,1)`.
- Saldo conta de 0 ao valor em 600 ms na primeira carga
- Troca de período com transição dos pontos do gráfico
- Cartão virtual inclina com o cursor e reflexo de luz (só com mouse)
- Sem animação com prefers-reduced-motion
- Com `prefers-reduced-motion: reduce`, troque animações por mudanças instantâneas.

### 12. Responsividade
- Abaixo de 1024 px a lateral desce para baixo do saldo
- No mobile as ações rápidas viram carrossel horizontal
- Extrato com valores sem quebra de linha

### 13. Acessibilidade
- Positivo/negativo com sinal + e − além da cor
- text-2 sobre surface acima de 6:1 nos dois temas
- Valores lidos por leitor de tela como moeda

### 14. Restrições visuais
- Vermelho e verde sem sinal
- Gradientes no fundo
- Números em fonte proporcional em tabelas

### 15. Instruções de implementação
- font-variant-numeric: tabular-nums em todos os valores
- Tema escuro via [data-theme=dark] trocando só as variáveis de cor
- Gráficos e efeitos do preview usam public/previews/_lib (DVCharts e DVFx); fundos e ativos no preview são fictícios
- Declare os tokens como variáveis CSS (`--color-*`, `--font-*`, `--text-*`, `--space-*`, `--radius-*`, `--shadow-*`) e use só elas.
