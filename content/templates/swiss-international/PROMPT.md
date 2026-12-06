# PROMPT.md — Swiss International

> Gerado de `tokens.json` e `guide.json` pelo DesignVault (versão 1.0.0). Edite as fontes, não este arquivo.

## Prompt resumido
Use o estilo "Swiss International": Cartaz suíço dos anos 60 traduzido para a tela. Cores: fundo #FFFFFF, texto e fios #0A0A0A, acento único (ação, destaque) #E10600, texto secundário #5C5C5C, fios de grid #0A0A0A, fundo de faixa #F2F2F2. Fontes: Inter Tight nos títulos e Inter no texto. Raio principal 0px, espaçamento em múltiplos de 8px. Regras: Tudo alinha a uma coluna do grid de 12; nada centralizado sem motivo; Assimetria: título ocupa 8 colunas, apoio ocupa 4; Fios de 1 px separam blocos no lugar de cards e sombras. Evite: Gradientes, sombras ou cantos arredondados; Mais de uma cor de acento.

## Prompt completo
### 1. Contexto visual
Cartaz suíço dos anos 60 traduzido para a tela. Fundo branco puro, tipografia grotesca preta e pesada, um vermelho que só aparece onde há ação. A estrutura é o grid, e ele fica visível nos fios.

### 2. Objetivo do design
Comunicar com clareza máxima, deixando a hierarquia tipográfica e o grid fazerem todo o trabalho visual.

### 3. Princípios de composição
- Tudo alinha a uma coluna do grid de 12; nada centralizado sem motivo
- Assimetria: título ocupa 8 colunas, apoio ocupa 4
- Fios de 1 px separam blocos no lugar de cards e sombras
- Números e rótulos em tamanho pequeno, títulos gigantes: contraste de escala, não de cor

### 4. Paleta de cores
| Token | Papel | Claro | Escuro |
|---|---|---|---|
| `--color-paper` | Fundo | #FFFFFF | #0A0A0A |
| `--color-ink` | Texto e fios | #0A0A0A | #F5F5F5 |
| `--color-signal` | Acento único (ação, destaque) | #E10600 | #FF3B30 |
| `--color-muted` | Texto secundário | #5C5C5C | #A3A3A3 |
| `--color-rule` | Fios de grid | #0A0A0A | #F5F5F5 |
| `--color-tint` | Fundo de faixa | #F2F2F2 | #161616 |

### 5. Tipografia e tamanhos
- Display: **Inter Tight**
- Texto: **Inter**
- Mono: **JetBrains Mono**
- Carregar de: https://fonts.googleapis.com/css2?family=Inter+Tight:wght@500;700&family=Inter:wght@400;500&family=JetBrains+Mono&display=swap

| Nível | Tamanho | Altura de linha | Peso | Tracking |
|---|---|---|---|---|
| display | 112px | 0.9 | 700 | -0.045em |
| h1 | 56px | 1 | 700 | -0.03em |
| h2 | 32px | 1.1 | 700 | -0.02em |
| body | 17px | 1.5 | 400 | 0 |
| label | 13px | 1.3 | 500 | 0.01em |

### 6. Hierarquia visual
- Display de 112 px só uma vez por página
- Seções abrem com número em mono + título h2
- Texto corrido em 17 px, até 60 caracteres por linha

### 7. Espaçamentos
Base de 8px. Escala: 8px, 16px, 24px, 32px, 48px, 64px, 96px, 128px.

### 8. Sistema de grid
12 colunas, gutter de 24px, largura máxima de 1280px.
- Margem lateral de 32 px no desktop, 16 px no mobile
- Faixas de largura total alternam paper e tint
- Imagens recortadas em retângulo, sem cantos arredondados

### 9. Componentes
- **Botão**: Retângulo sem raio, fundo ink e texto paper, 48 px de altura, rótulo em label. Estados: hover troca fundo para signal; foco com contorno de 2 px em signal e offset de 2 px.
- **Link**: Texto ink sublinhado com 1 px; seta → depois do texto. Estados: hover troca a cor para signal.
- **Lista de dados**: Linhas separadas por fio de 1 px, rótulo à esquerda em muted, valor à direita em ink.
- **Navegação**: Barra com fio inferior, links em label, item ativo com quadrado signal de 8 px antes.
- **Card**: Não use card com borda arredondada: use bloco delimitado por fio superior e número de índice.

### 10. Bordas e sombras
Raios: `none` 0px.
Sombras:
- `none`: `none`

### 11. Animações
Durações: `fast` 120ms, `base` 240ms. Curva: `cubic-bezier(.2,0,0,1)`.
- Só transições de cor e opacidade em 120 ms; nada de deslocamento decorativo
- Com `prefers-reduced-motion: reduce`, troque animações por mudanças instantâneas.

### 12. Responsividade
- Abaixo de 768 px o grid vira 4 colunas
- Display cai para 56 px com clamp() e continua alinhado à esquerda
- Alvos de toque com 44 px de altura mínima

### 13. Acessibilidade
- Contraste ink/paper acima de 18:1
- Signal só em texto de 17 px ou mais, ou com sublinhado
- Foco sempre visível com contorno signal

### 14. Restrições visuais
- Gradientes, sombras ou cantos arredondados
- Mais de uma cor de acento
- Texto centralizado em blocos longos
- Ícones decorativos

### 15. Instruções de implementação
- Construa um componente de grid com 12 colunas e use spans explícitos
- Use clamp() para o display: clamp(56px, 9vw, 112px)
- Fios com border-top de 1 px na cor rule
- Declare os tokens como variáveis CSS (`--color-*`, `--font-*`, `--text-*`, `--space-*`, `--radius-*`, `--shadow-*`) e use só elas.

## Build from scratch
Crie uma aplicação nova usando o estilo visual "Swiss International" descrito abaixo.

Aplicação: [descreva o que ela faz, para quem e as funcionalidades principais]
Stack: [ex.: Next.js + Tailwind CSS, ou deixe o agente recomendar]

Antes de escrever telas, crie um theme.css com os tokens abaixo e um DESIGN.md com este conteúdo na raiz do projeto. Depois construa as páginas usando só esses tokens.

### 1. Contexto visual
Cartaz suíço dos anos 60 traduzido para a tela. Fundo branco puro, tipografia grotesca preta e pesada, um vermelho que só aparece onde há ação. A estrutura é o grid, e ele fica visível nos fios.

### 2. Objetivo do design
Comunicar com clareza máxima, deixando a hierarquia tipográfica e o grid fazerem todo o trabalho visual.

### 3. Princípios de composição
- Tudo alinha a uma coluna do grid de 12; nada centralizado sem motivo
- Assimetria: título ocupa 8 colunas, apoio ocupa 4
- Fios de 1 px separam blocos no lugar de cards e sombras
- Números e rótulos em tamanho pequeno, títulos gigantes: contraste de escala, não de cor

### 4. Paleta de cores
| Token | Papel | Claro | Escuro |
|---|---|---|---|
| `--color-paper` | Fundo | #FFFFFF | #0A0A0A |
| `--color-ink` | Texto e fios | #0A0A0A | #F5F5F5 |
| `--color-signal` | Acento único (ação, destaque) | #E10600 | #FF3B30 |
| `--color-muted` | Texto secundário | #5C5C5C | #A3A3A3 |
| `--color-rule` | Fios de grid | #0A0A0A | #F5F5F5 |
| `--color-tint` | Fundo de faixa | #F2F2F2 | #161616 |

### 5. Tipografia e tamanhos
- Display: **Inter Tight**
- Texto: **Inter**
- Mono: **JetBrains Mono**
- Carregar de: https://fonts.googleapis.com/css2?family=Inter+Tight:wght@500;700&family=Inter:wght@400;500&family=JetBrains+Mono&display=swap

| Nível | Tamanho | Altura de linha | Peso | Tracking |
|---|---|---|---|---|
| display | 112px | 0.9 | 700 | -0.045em |
| h1 | 56px | 1 | 700 | -0.03em |
| h2 | 32px | 1.1 | 700 | -0.02em |
| body | 17px | 1.5 | 400 | 0 |
| label | 13px | 1.3 | 500 | 0.01em |

### 6. Hierarquia visual
- Display de 112 px só uma vez por página
- Seções abrem com número em mono + título h2
- Texto corrido em 17 px, até 60 caracteres por linha

### 7. Espaçamentos
Base de 8px. Escala: 8px, 16px, 24px, 32px, 48px, 64px, 96px, 128px.

### 8. Sistema de grid
12 colunas, gutter de 24px, largura máxima de 1280px.
- Margem lateral de 32 px no desktop, 16 px no mobile
- Faixas de largura total alternam paper e tint
- Imagens recortadas em retângulo, sem cantos arredondados

### 9. Componentes
- **Botão**: Retângulo sem raio, fundo ink e texto paper, 48 px de altura, rótulo em label. Estados: hover troca fundo para signal; foco com contorno de 2 px em signal e offset de 2 px.
- **Link**: Texto ink sublinhado com 1 px; seta → depois do texto. Estados: hover troca a cor para signal.
- **Lista de dados**: Linhas separadas por fio de 1 px, rótulo à esquerda em muted, valor à direita em ink.
- **Navegação**: Barra com fio inferior, links em label, item ativo com quadrado signal de 8 px antes.
- **Card**: Não use card com borda arredondada: use bloco delimitado por fio superior e número de índice.

### 10. Bordas e sombras
Raios: `none` 0px.
Sombras:
- `none`: `none`

### 11. Animações
Durações: `fast` 120ms, `base` 240ms. Curva: `cubic-bezier(.2,0,0,1)`.
- Só transições de cor e opacidade em 120 ms; nada de deslocamento decorativo
- Com `prefers-reduced-motion: reduce`, troque animações por mudanças instantâneas.

### 12. Responsividade
- Abaixo de 768 px o grid vira 4 colunas
- Display cai para 56 px com clamp() e continua alinhado à esquerda
- Alvos de toque com 44 px de altura mínima

### 13. Acessibilidade
- Contraste ink/paper acima de 18:1
- Signal só em texto de 17 px ou mais, ou com sublinhado
- Foco sempre visível com contorno signal

### 14. Restrições visuais
- Gradientes, sombras ou cantos arredondados
- Mais de uma cor de acento
- Texto centralizado em blocos longos
- Ícones decorativos

### 15. Instruções de implementação
- Construa um componente de grid com 12 colunas e use spans explícitos
- Use clamp() para o display: clamp(56px, 9vw, 112px)
- Fios com border-top de 1 px na cor rule
- Declare os tokens como variáveis CSS (`--color-*`, `--font-*`, `--text-*`, `--space-*`, `--radius-*`, `--shadow-*`) e use só elas.

## Restyle existing project
Aplique o estilo visual "Swiss International" a este projeto existente **sem alterar funcionalidades, rotas, dados, textos ou regras de negócio**.

Passos:
1. Leia a estrutura atual (componentes, estilos globais, tema) antes de mudar qualquer coisa.
2. Crie um theme.css com os tokens abaixo e troque cores, fontes, raios e sombras avulsos por essas variáveis.
3. Ajuste os componentes existentes para seguir as regras da seção 9, sem renomear props nem mudar comportamento.
4. Confira desktop e mobile (390 px), navegação por teclado e contraste.
5. Liste no fim o que foi alterado e o que ficou fora por depender de mudança funcional.

### 1. Contexto visual
Cartaz suíço dos anos 60 traduzido para a tela. Fundo branco puro, tipografia grotesca preta e pesada, um vermelho que só aparece onde há ação. A estrutura é o grid, e ele fica visível nos fios.

### 2. Objetivo do design
Comunicar com clareza máxima, deixando a hierarquia tipográfica e o grid fazerem todo o trabalho visual.

### 3. Princípios de composição
- Tudo alinha a uma coluna do grid de 12; nada centralizado sem motivo
- Assimetria: título ocupa 8 colunas, apoio ocupa 4
- Fios de 1 px separam blocos no lugar de cards e sombras
- Números e rótulos em tamanho pequeno, títulos gigantes: contraste de escala, não de cor

### 4. Paleta de cores
| Token | Papel | Claro | Escuro |
|---|---|---|---|
| `--color-paper` | Fundo | #FFFFFF | #0A0A0A |
| `--color-ink` | Texto e fios | #0A0A0A | #F5F5F5 |
| `--color-signal` | Acento único (ação, destaque) | #E10600 | #FF3B30 |
| `--color-muted` | Texto secundário | #5C5C5C | #A3A3A3 |
| `--color-rule` | Fios de grid | #0A0A0A | #F5F5F5 |
| `--color-tint` | Fundo de faixa | #F2F2F2 | #161616 |

### 5. Tipografia e tamanhos
- Display: **Inter Tight**
- Texto: **Inter**
- Mono: **JetBrains Mono**
- Carregar de: https://fonts.googleapis.com/css2?family=Inter+Tight:wght@500;700&family=Inter:wght@400;500&family=JetBrains+Mono&display=swap

| Nível | Tamanho | Altura de linha | Peso | Tracking |
|---|---|---|---|---|
| display | 112px | 0.9 | 700 | -0.045em |
| h1 | 56px | 1 | 700 | -0.03em |
| h2 | 32px | 1.1 | 700 | -0.02em |
| body | 17px | 1.5 | 400 | 0 |
| label | 13px | 1.3 | 500 | 0.01em |

### 6. Hierarquia visual
- Display de 112 px só uma vez por página
- Seções abrem com número em mono + título h2
- Texto corrido em 17 px, até 60 caracteres por linha

### 7. Espaçamentos
Base de 8px. Escala: 8px, 16px, 24px, 32px, 48px, 64px, 96px, 128px.

### 8. Sistema de grid
12 colunas, gutter de 24px, largura máxima de 1280px.
- Margem lateral de 32 px no desktop, 16 px no mobile
- Faixas de largura total alternam paper e tint
- Imagens recortadas em retângulo, sem cantos arredondados

### 9. Componentes
- **Botão**: Retângulo sem raio, fundo ink e texto paper, 48 px de altura, rótulo em label. Estados: hover troca fundo para signal; foco com contorno de 2 px em signal e offset de 2 px.
- **Link**: Texto ink sublinhado com 1 px; seta → depois do texto. Estados: hover troca a cor para signal.
- **Lista de dados**: Linhas separadas por fio de 1 px, rótulo à esquerda em muted, valor à direita em ink.
- **Navegação**: Barra com fio inferior, links em label, item ativo com quadrado signal de 8 px antes.
- **Card**: Não use card com borda arredondada: use bloco delimitado por fio superior e número de índice.

### 10. Bordas e sombras
Raios: `none` 0px.
Sombras:
- `none`: `none`

### 11. Animações
Durações: `fast` 120ms, `base` 240ms. Curva: `cubic-bezier(.2,0,0,1)`.
- Só transições de cor e opacidade em 120 ms; nada de deslocamento decorativo
- Com `prefers-reduced-motion: reduce`, troque animações por mudanças instantâneas.

### 12. Responsividade
- Abaixo de 768 px o grid vira 4 colunas
- Display cai para 56 px com clamp() e continua alinhado à esquerda
- Alvos de toque com 44 px de altura mínima

### 13. Acessibilidade
- Contraste ink/paper acima de 18:1
- Signal só em texto de 17 px ou mais, ou com sublinhado
- Foco sempre visível com contorno signal

### 14. Restrições visuais
- Gradientes, sombras ou cantos arredondados
- Mais de uma cor de acento
- Texto centralizado em blocos longos
- Ícones decorativos

### 15. Instruções de implementação
- Construa um componente de grid com 12 colunas e use spans explícitos
- Use clamp() para o display: clamp(56px, 9vw, 112px)
- Fios com border-top de 1 px na cor rule
- Declare os tokens como variáveis CSS (`--color-*`, `--font-*`, `--text-*`, `--space-*`, `--radius-*`, `--shadow-*`) e use só elas.
