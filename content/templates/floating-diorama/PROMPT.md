# PROMPT.md — Floating Diorama

> Gerado de `tokens.json` e `guide.json` pelo DesignVault (versão 1.0.0). Edite as fontes, não este arquivo.

## Prompt resumido
Use o estilo "Floating Diorama": Uma maquete em miniatura solta no céu da manhã. Cores: céu no alto #2A6FB0, céu no meio #79AEDA, névoa e horizonte #EEF3EA, texto sobre o céu e fundo final #FAFBF6, marca e ação #16893A, marca clara #2DB34A. Fontes: Archivo em tudo. Raio principal 20px, espaçamento em múltiplos de 8px. Regras: Nenhuma camada termina numa linha reta visível; Mesma luz em todas as camadas: céu, ilha e nuvens; Profundidade por velocidade: longe devagar, perto rápido. Evite: Camadas com borda reta aparecendo; Sombras diferentes em cada camada.

## Prompt completo
### 1. Contexto visual
Uma maquete em miniatura solta no céu da manhã. Nuvens passam na frente e atrás dela em profundidades diferentes, a mesma luz pinta todas as camadas e um grão de filme costura tudo. O nome gigante fica sentado nas nuvens.

### 2. Objetivo do design
Dar a um negócio local uma abertura memorável e acolhedora, com o produto ou a fachada como protagonista.

### 3. Princípios de composição
- Nenhuma camada termina numa linha reta visível
- Mesma luz em todas as camadas: céu, ilha e nuvens
- Profundidade por velocidade: longe devagar, perto rápido
- Sombra de nuvem atrás do texto em vez de caixa

### 4. Paleta de cores
| Token | Papel | Valor |
|---|---|---|
| `--color-sky-top` | Céu no alto | #2A6FB0 |
| `--color-sky-mid` | Céu no meio | #79AEDA |
| `--color-haze` | Névoa e horizonte | #EEF3EA |
| `--color-paper` | Texto sobre o céu e fundo final | #FAFBF6 |
| `--color-brand` | Marca e ação | #16893A |
| `--color-brand-light` | Marca clara | #2DB34A |
| `--color-ink` | Barra, sombras e texto escuro | #0F1411 |
| `--color-gold` | Destaque | #F2B400 |

### 5. Tipografia e tamanhos
- Display: **Archivo**
- Texto: **Archivo**
- Mono: **IBM Plex Mono**
- Carregar de: https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@62..125,400..800&family=IBM+Plex+Mono:wght@400;500&display=swap

| Nível | Tamanho | Altura de linha | Peso | Tracking |
|---|---|---|---|---|
| name | 300px | 0.78 | 640 | -0.06em |
| h2 | 52px | 1.05 | 620 | -0.035em |
| body | 17px | 1.55 | 420 | 0 |
| hud | 13px | 1.4 | 400 | 0 |

### 6. Hierarquia visual
- Nome gigante no pé da tela
- HUD em mono nos cantos de cima
- Parágrafo curto e um botão à direita

### 7. Espaçamentos
Base de 8px. Escala: 8px, 16px, 24px, 32px, 48px, 72px, 104px.

### 8. Sistema de grid
12 colunas, gutter de 24px, largura máxima de 1240px.
- Hero preso de 100svh com 100svh de rolagem para a saída
- Ilha centralizada a 41% da altura
- Depois do hero, seções em papel com cards de borda fina

### 9. Componentes
- **Camada de cena**: Div absoluta em tela cheia com data-profundidade usada no parallax e na saída.
- **Nuvem**: Grupo de círculos com gradiente radial e desfoque leve, animado da borda esquerda à direita com atraso negativo.
- **Botão**: Pílula paper com texto ink e círculo brand com seta. Estados: seta gira −45° no hover; foco com anel gold.
- **HUD**: Texto mono pequeno com sombra suave, números tabulares que contam na entrada.
- **Nav**: Barra translúcida ink com desfoque, some ao descer e volta ao subir.

### 10. Bordas e sombras
Raios: `card` 20px, `pill` 999px.
Sombras:
- `text`: `0 2px 28px #0F141170`

### 11. Animações
Durações: `drift-far` 260s, `drift-near` 90s, `float` 7.5s, `intro` 4s. Curva: `cubic-bezier(.2,.7,.2,1)`.
- Entrada de 4 s em camadas: céu, nuvens, ilha sobe, nome letra a letra, HUD conta
- Parallax do cursor até 52 px vezes a profundidade
- Saída: camadas sobem em velocidades diferentes e um muro de nuvens fecha a tela
- Com `prefers-reduced-motion: reduce`, troque animações por mudanças instantâneas.

### 12. Responsividade
- No celular a ilha ocupa 98vw e o nome 31vw
- HUD empilha abaixo da nav
- Parallax do cursor só com mouse

### 13. Acessibilidade
- Sem deriva, parallax, entrada e saída com movimento reduzido
- Texto claro sempre sobre sombra de nuvem
- Ilha com role=img e descrição

### 14. Restrições visuais
- Camadas com borda reta aparecendo
- Sombras diferentes em cada camada
- Texto longo no hero

### 15. Instruções de implementação
- Preview e código completo em um HTML único com GSAP 3.12
- A maquete é SVG próprio; para outro negócio, redesenhe ou gere uma imagem com fundo transparente
- Este template não usa o theme.css: as cores estão no topo do próprio HTML
- Declare os tokens como variáveis CSS (`--color-*`, `--font-*`, `--text-*`, `--space-*`, `--radius-*`, `--shadow-*`) e use só elas.

## Build from scratch
Crie uma aplicação nova usando o estilo visual "Floating Diorama" descrito abaixo.

Aplicação: [descreva o que ela faz, para quem e as funcionalidades principais]
Stack: [ex.: Next.js + Tailwind CSS, ou deixe o agente recomendar]

Antes de escrever telas, crie um theme.css com os tokens abaixo e um DESIGN.md com este conteúdo na raiz do projeto. Depois construa as páginas usando só esses tokens.

### 1. Contexto visual
Uma maquete em miniatura solta no céu da manhã. Nuvens passam na frente e atrás dela em profundidades diferentes, a mesma luz pinta todas as camadas e um grão de filme costura tudo. O nome gigante fica sentado nas nuvens.

### 2. Objetivo do design
Dar a um negócio local uma abertura memorável e acolhedora, com o produto ou a fachada como protagonista.

### 3. Princípios de composição
- Nenhuma camada termina numa linha reta visível
- Mesma luz em todas as camadas: céu, ilha e nuvens
- Profundidade por velocidade: longe devagar, perto rápido
- Sombra de nuvem atrás do texto em vez de caixa

### 4. Paleta de cores
| Token | Papel | Valor |
|---|---|---|
| `--color-sky-top` | Céu no alto | #2A6FB0 |
| `--color-sky-mid` | Céu no meio | #79AEDA |
| `--color-haze` | Névoa e horizonte | #EEF3EA |
| `--color-paper` | Texto sobre o céu e fundo final | #FAFBF6 |
| `--color-brand` | Marca e ação | #16893A |
| `--color-brand-light` | Marca clara | #2DB34A |
| `--color-ink` | Barra, sombras e texto escuro | #0F1411 |
| `--color-gold` | Destaque | #F2B400 |

### 5. Tipografia e tamanhos
- Display: **Archivo**
- Texto: **Archivo**
- Mono: **IBM Plex Mono**
- Carregar de: https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@62..125,400..800&family=IBM+Plex+Mono:wght@400;500&display=swap

| Nível | Tamanho | Altura de linha | Peso | Tracking |
|---|---|---|---|---|
| name | 300px | 0.78 | 640 | -0.06em |
| h2 | 52px | 1.05 | 620 | -0.035em |
| body | 17px | 1.55 | 420 | 0 |
| hud | 13px | 1.4 | 400 | 0 |

### 6. Hierarquia visual
- Nome gigante no pé da tela
- HUD em mono nos cantos de cima
- Parágrafo curto e um botão à direita

### 7. Espaçamentos
Base de 8px. Escala: 8px, 16px, 24px, 32px, 48px, 72px, 104px.

### 8. Sistema de grid
12 colunas, gutter de 24px, largura máxima de 1240px.
- Hero preso de 100svh com 100svh de rolagem para a saída
- Ilha centralizada a 41% da altura
- Depois do hero, seções em papel com cards de borda fina

### 9. Componentes
- **Camada de cena**: Div absoluta em tela cheia com data-profundidade usada no parallax e na saída.
- **Nuvem**: Grupo de círculos com gradiente radial e desfoque leve, animado da borda esquerda à direita com atraso negativo.
- **Botão**: Pílula paper com texto ink e círculo brand com seta. Estados: seta gira −45° no hover; foco com anel gold.
- **HUD**: Texto mono pequeno com sombra suave, números tabulares que contam na entrada.
- **Nav**: Barra translúcida ink com desfoque, some ao descer e volta ao subir.

### 10. Bordas e sombras
Raios: `card` 20px, `pill` 999px.
Sombras:
- `text`: `0 2px 28px #0F141170`

### 11. Animações
Durações: `drift-far` 260s, `drift-near` 90s, `float` 7.5s, `intro` 4s. Curva: `cubic-bezier(.2,.7,.2,1)`.
- Entrada de 4 s em camadas: céu, nuvens, ilha sobe, nome letra a letra, HUD conta
- Parallax do cursor até 52 px vezes a profundidade
- Saída: camadas sobem em velocidades diferentes e um muro de nuvens fecha a tela
- Com `prefers-reduced-motion: reduce`, troque animações por mudanças instantâneas.

### 12. Responsividade
- No celular a ilha ocupa 98vw e o nome 31vw
- HUD empilha abaixo da nav
- Parallax do cursor só com mouse

### 13. Acessibilidade
- Sem deriva, parallax, entrada e saída com movimento reduzido
- Texto claro sempre sobre sombra de nuvem
- Ilha com role=img e descrição

### 14. Restrições visuais
- Camadas com borda reta aparecendo
- Sombras diferentes em cada camada
- Texto longo no hero

### 15. Instruções de implementação
- Preview e código completo em um HTML único com GSAP 3.12
- A maquete é SVG próprio; para outro negócio, redesenhe ou gere uma imagem com fundo transparente
- Este template não usa o theme.css: as cores estão no topo do próprio HTML
- Declare os tokens como variáveis CSS (`--color-*`, `--font-*`, `--text-*`, `--space-*`, `--radius-*`, `--shadow-*`) e use só elas.

## Restyle existing project
Aplique o estilo visual "Floating Diorama" a este projeto existente **sem alterar funcionalidades, rotas, dados, textos ou regras de negócio**.

Passos:
1. Leia a estrutura atual (componentes, estilos globais, tema) antes de mudar qualquer coisa.
2. Crie um theme.css com os tokens abaixo e troque cores, fontes, raios e sombras avulsos por essas variáveis.
3. Ajuste os componentes existentes para seguir as regras da seção 9, sem renomear props nem mudar comportamento.
4. Confira desktop e mobile (390 px), navegação por teclado e contraste.
5. Liste no fim o que foi alterado e o que ficou fora por depender de mudança funcional.

### 1. Contexto visual
Uma maquete em miniatura solta no céu da manhã. Nuvens passam na frente e atrás dela em profundidades diferentes, a mesma luz pinta todas as camadas e um grão de filme costura tudo. O nome gigante fica sentado nas nuvens.

### 2. Objetivo do design
Dar a um negócio local uma abertura memorável e acolhedora, com o produto ou a fachada como protagonista.

### 3. Princípios de composição
- Nenhuma camada termina numa linha reta visível
- Mesma luz em todas as camadas: céu, ilha e nuvens
- Profundidade por velocidade: longe devagar, perto rápido
- Sombra de nuvem atrás do texto em vez de caixa

### 4. Paleta de cores
| Token | Papel | Valor |
|---|---|---|
| `--color-sky-top` | Céu no alto | #2A6FB0 |
| `--color-sky-mid` | Céu no meio | #79AEDA |
| `--color-haze` | Névoa e horizonte | #EEF3EA |
| `--color-paper` | Texto sobre o céu e fundo final | #FAFBF6 |
| `--color-brand` | Marca e ação | #16893A |
| `--color-brand-light` | Marca clara | #2DB34A |
| `--color-ink` | Barra, sombras e texto escuro | #0F1411 |
| `--color-gold` | Destaque | #F2B400 |

### 5. Tipografia e tamanhos
- Display: **Archivo**
- Texto: **Archivo**
- Mono: **IBM Plex Mono**
- Carregar de: https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@62..125,400..800&family=IBM+Plex+Mono:wght@400;500&display=swap

| Nível | Tamanho | Altura de linha | Peso | Tracking |
|---|---|---|---|---|
| name | 300px | 0.78 | 640 | -0.06em |
| h2 | 52px | 1.05 | 620 | -0.035em |
| body | 17px | 1.55 | 420 | 0 |
| hud | 13px | 1.4 | 400 | 0 |

### 6. Hierarquia visual
- Nome gigante no pé da tela
- HUD em mono nos cantos de cima
- Parágrafo curto e um botão à direita

### 7. Espaçamentos
Base de 8px. Escala: 8px, 16px, 24px, 32px, 48px, 72px, 104px.

### 8. Sistema de grid
12 colunas, gutter de 24px, largura máxima de 1240px.
- Hero preso de 100svh com 100svh de rolagem para a saída
- Ilha centralizada a 41% da altura
- Depois do hero, seções em papel com cards de borda fina

### 9. Componentes
- **Camada de cena**: Div absoluta em tela cheia com data-profundidade usada no parallax e na saída.
- **Nuvem**: Grupo de círculos com gradiente radial e desfoque leve, animado da borda esquerda à direita com atraso negativo.
- **Botão**: Pílula paper com texto ink e círculo brand com seta. Estados: seta gira −45° no hover; foco com anel gold.
- **HUD**: Texto mono pequeno com sombra suave, números tabulares que contam na entrada.
- **Nav**: Barra translúcida ink com desfoque, some ao descer e volta ao subir.

### 10. Bordas e sombras
Raios: `card` 20px, `pill` 999px.
Sombras:
- `text`: `0 2px 28px #0F141170`

### 11. Animações
Durações: `drift-far` 260s, `drift-near` 90s, `float` 7.5s, `intro` 4s. Curva: `cubic-bezier(.2,.7,.2,1)`.
- Entrada de 4 s em camadas: céu, nuvens, ilha sobe, nome letra a letra, HUD conta
- Parallax do cursor até 52 px vezes a profundidade
- Saída: camadas sobem em velocidades diferentes e um muro de nuvens fecha a tela
- Com `prefers-reduced-motion: reduce`, troque animações por mudanças instantâneas.

### 12. Responsividade
- No celular a ilha ocupa 98vw e o nome 31vw
- HUD empilha abaixo da nav
- Parallax do cursor só com mouse

### 13. Acessibilidade
- Sem deriva, parallax, entrada e saída com movimento reduzido
- Texto claro sempre sobre sombra de nuvem
- Ilha com role=img e descrição

### 14. Restrições visuais
- Camadas com borda reta aparecendo
- Sombras diferentes em cada camada
- Texto longo no hero

### 15. Instruções de implementação
- Preview e código completo em um HTML único com GSAP 3.12
- A maquete é SVG próprio; para outro negócio, redesenhe ou gere uma imagem com fundo transparente
- Este template não usa o theme.css: as cores estão no topo do próprio HTML
- Declare os tokens como variáveis CSS (`--color-*`, `--font-*`, `--text-*`, `--space-*`, `--radius-*`, `--shadow-*`) e use só elas.
