# PROMPT.md — Depth Gallery Tunnel

> Gerado de `tokens.json` e `guide.json` pelo DesignVault (versão 1.0.0). Edite as fontes, não este arquivo.

## Prompt resumido
Use o estilo "Depth Gallery Tunnel": Uma galeria escura onde as fotos flutuam em fila e vêm até você. Cores: fundo das seções #F2EEE8, texto #171512, texto secundário #5E574E, legenda sobre o túnel #FFFFFF, fios #D8D1C6. Fontes: Instrument Serif nos títulos e Inter Tight no texto. Raio principal 0px, espaçamento em múltiplos de 8px. Regras: A imagem é sempre a protagonista; Uma legenda por vez, grande, com contador; Fundo herda a cor do projeto atual. Evite: Texto sobre as fotos; Mais de 15 projetos no túnel.

## Prompt completo
### 1. Contexto visual
Uma galeria escura onde as fotos flutuam em fila e vêm até você. Cada obra pinta a sala com sua própria cor. Serifa clássica fina nas legendas.

### 2. Objetivo do design
Mostrar um portfólio como uma visita, um projeto por vez, com o detalhe a um clique.

### 3. Princípios de composição
- A imagem é sempre a protagonista
- Uma legenda por vez, grande, com contador
- Fundo herda a cor do projeto atual
- Fora do túnel, página clara e calma

### 4. Paleta de cores
| Token | Papel | Valor |
|---|---|---|
| `--color-paper` | Fundo das seções | #F2EEE8 |
| `--color-ink` | Texto | #171512 |
| `--color-ink-2` | Texto secundário | #5E574E |
| `--color-caption` | Legenda sobre o túnel | #FFFFFF |
| `--color-rule` | Fios | #D8D1C6 |

### 5. Tipografia e tamanhos
- Display: **Instrument Serif**
- Texto: **Inter Tight**
- Carregar de: https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Inter+Tight:wght@400;500;600&display=swap

| Nível | Tamanho | Altura de linha | Peso | Tracking |
|---|---|---|---|---|
| display | 104px | 1 | 400 | -0.01em |
| h2 | 72px | 1 | 400 | 0 |
| body | 17px | 1.55 | 400 | 0 |
| small | 15px | 1.4 | 400 | 0 |

### 6. Hierarquia visual
- Nome do projeto em display
- Lugar e ano em small
- Contador 01 / 08 à direita

### 7. Espaçamentos
Base de 8px. Escala: 8px, 16px, 24px, 40px, 56px, 80px, 112px.

### 8. Sistema de grid
12 colunas, gutter de 40px, largura máxima de 1200px.
- Palco preso de 100svh com perspectiva de 900 px
- Fotos alternam esquerda e direita do centro
- Seções seguintes em duas colunas

### 9. Componentes
- **Foto do túnel**: Botão com imagem 4:5, posicionado com translate3d e opacidade pela distância.
- **Legenda**: Display + linha de lugar e ano, contador tabular.
- **Modal de projeto**: Tela escura com imagem grande e texto; fecha com Esc e devolve o foco. Estados: foco preso no modal enquanto aberto.
- **Pacote**: Linha com nome em display 32 px, preço e descrição, separada por fio.
- **Contato**: E-mail em display gigante sublinhado em faixa ink.

### 10. Bordas e sombras
Raios: `none` 0px.
Sombras:
- `photo`: `0 30px 60px -20px #00000066`

### 11. Animações
Durações: `step` lerp 0.08, `background` 800ms. Curva: `ease`.
- Câmera avança pela rolagem com suavização
- Troca de cor do fundo em 800 ms
- Com `prefers-reduced-motion: reduce`, troque animações por mudanças instantâneas.

### 12. Responsividade
- No mobile, fotos com 62% da largura e menos deslocamento lateral
- Modal vira coluna única com rolagem

### 13. Acessibilidade
- Fotos são botões com rótulo do projeto
- Modal com role=dialog, aria-modal e Esc
- Com movimento reduzido, o túnel pula sem suavização

### 14. Restrições visuais
- Texto sobre as fotos
- Mais de 15 projetos no túnel
- Fundo fixo de uma cor só

### 15. Instruções de implementação
- CSS 3D puro: perspective no palco e transform-style: preserve-3d
- Este template não usa o theme.css: cores no bloco MARCA do HTML
- Declare os tokens como variáveis CSS (`--color-*`, `--font-*`, `--text-*`, `--space-*`, `--radius-*`, `--shadow-*`) e use só elas.

## Build from scratch
Crie uma aplicação nova usando o estilo visual "Depth Gallery Tunnel" descrito abaixo.

Aplicação: [descreva o que ela faz, para quem e as funcionalidades principais]
Stack: [ex.: Next.js + Tailwind CSS, ou deixe o agente recomendar]

Antes de escrever telas, crie um theme.css com os tokens abaixo e um DESIGN.md com este conteúdo na raiz do projeto. Depois construa as páginas usando só esses tokens.

### 1. Contexto visual
Uma galeria escura onde as fotos flutuam em fila e vêm até você. Cada obra pinta a sala com sua própria cor. Serifa clássica fina nas legendas.

### 2. Objetivo do design
Mostrar um portfólio como uma visita, um projeto por vez, com o detalhe a um clique.

### 3. Princípios de composição
- A imagem é sempre a protagonista
- Uma legenda por vez, grande, com contador
- Fundo herda a cor do projeto atual
- Fora do túnel, página clara e calma

### 4. Paleta de cores
| Token | Papel | Valor |
|---|---|---|
| `--color-paper` | Fundo das seções | #F2EEE8 |
| `--color-ink` | Texto | #171512 |
| `--color-ink-2` | Texto secundário | #5E574E |
| `--color-caption` | Legenda sobre o túnel | #FFFFFF |
| `--color-rule` | Fios | #D8D1C6 |

### 5. Tipografia e tamanhos
- Display: **Instrument Serif**
- Texto: **Inter Tight**
- Carregar de: https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Inter+Tight:wght@400;500;600&display=swap

| Nível | Tamanho | Altura de linha | Peso | Tracking |
|---|---|---|---|---|
| display | 104px | 1 | 400 | -0.01em |
| h2 | 72px | 1 | 400 | 0 |
| body | 17px | 1.55 | 400 | 0 |
| small | 15px | 1.4 | 400 | 0 |

### 6. Hierarquia visual
- Nome do projeto em display
- Lugar e ano em small
- Contador 01 / 08 à direita

### 7. Espaçamentos
Base de 8px. Escala: 8px, 16px, 24px, 40px, 56px, 80px, 112px.

### 8. Sistema de grid
12 colunas, gutter de 40px, largura máxima de 1200px.
- Palco preso de 100svh com perspectiva de 900 px
- Fotos alternam esquerda e direita do centro
- Seções seguintes em duas colunas

### 9. Componentes
- **Foto do túnel**: Botão com imagem 4:5, posicionado com translate3d e opacidade pela distância.
- **Legenda**: Display + linha de lugar e ano, contador tabular.
- **Modal de projeto**: Tela escura com imagem grande e texto; fecha com Esc e devolve o foco. Estados: foco preso no modal enquanto aberto.
- **Pacote**: Linha com nome em display 32 px, preço e descrição, separada por fio.
- **Contato**: E-mail em display gigante sublinhado em faixa ink.

### 10. Bordas e sombras
Raios: `none` 0px.
Sombras:
- `photo`: `0 30px 60px -20px #00000066`

### 11. Animações
Durações: `step` lerp 0.08, `background` 800ms. Curva: `ease`.
- Câmera avança pela rolagem com suavização
- Troca de cor do fundo em 800 ms
- Com `prefers-reduced-motion: reduce`, troque animações por mudanças instantâneas.

### 12. Responsividade
- No mobile, fotos com 62% da largura e menos deslocamento lateral
- Modal vira coluna única com rolagem

### 13. Acessibilidade
- Fotos são botões com rótulo do projeto
- Modal com role=dialog, aria-modal e Esc
- Com movimento reduzido, o túnel pula sem suavização

### 14. Restrições visuais
- Texto sobre as fotos
- Mais de 15 projetos no túnel
- Fundo fixo de uma cor só

### 15. Instruções de implementação
- CSS 3D puro: perspective no palco e transform-style: preserve-3d
- Este template não usa o theme.css: cores no bloco MARCA do HTML
- Declare os tokens como variáveis CSS (`--color-*`, `--font-*`, `--text-*`, `--space-*`, `--radius-*`, `--shadow-*`) e use só elas.

## Restyle existing project
Aplique o estilo visual "Depth Gallery Tunnel" a este projeto existente **sem alterar funcionalidades, rotas, dados, textos ou regras de negócio**.

Passos:
1. Leia a estrutura atual (componentes, estilos globais, tema) antes de mudar qualquer coisa.
2. Crie um theme.css com os tokens abaixo e troque cores, fontes, raios e sombras avulsos por essas variáveis.
3. Ajuste os componentes existentes para seguir as regras da seção 9, sem renomear props nem mudar comportamento.
4. Confira desktop e mobile (390 px), navegação por teclado e contraste.
5. Liste no fim o que foi alterado e o que ficou fora por depender de mudança funcional.

### 1. Contexto visual
Uma galeria escura onde as fotos flutuam em fila e vêm até você. Cada obra pinta a sala com sua própria cor. Serifa clássica fina nas legendas.

### 2. Objetivo do design
Mostrar um portfólio como uma visita, um projeto por vez, com o detalhe a um clique.

### 3. Princípios de composição
- A imagem é sempre a protagonista
- Uma legenda por vez, grande, com contador
- Fundo herda a cor do projeto atual
- Fora do túnel, página clara e calma

### 4. Paleta de cores
| Token | Papel | Valor |
|---|---|---|
| `--color-paper` | Fundo das seções | #F2EEE8 |
| `--color-ink` | Texto | #171512 |
| `--color-ink-2` | Texto secundário | #5E574E |
| `--color-caption` | Legenda sobre o túnel | #FFFFFF |
| `--color-rule` | Fios | #D8D1C6 |

### 5. Tipografia e tamanhos
- Display: **Instrument Serif**
- Texto: **Inter Tight**
- Carregar de: https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Inter+Tight:wght@400;500;600&display=swap

| Nível | Tamanho | Altura de linha | Peso | Tracking |
|---|---|---|---|---|
| display | 104px | 1 | 400 | -0.01em |
| h2 | 72px | 1 | 400 | 0 |
| body | 17px | 1.55 | 400 | 0 |
| small | 15px | 1.4 | 400 | 0 |

### 6. Hierarquia visual
- Nome do projeto em display
- Lugar e ano em small
- Contador 01 / 08 à direita

### 7. Espaçamentos
Base de 8px. Escala: 8px, 16px, 24px, 40px, 56px, 80px, 112px.

### 8. Sistema de grid
12 colunas, gutter de 40px, largura máxima de 1200px.
- Palco preso de 100svh com perspectiva de 900 px
- Fotos alternam esquerda e direita do centro
- Seções seguintes em duas colunas

### 9. Componentes
- **Foto do túnel**: Botão com imagem 4:5, posicionado com translate3d e opacidade pela distância.
- **Legenda**: Display + linha de lugar e ano, contador tabular.
- **Modal de projeto**: Tela escura com imagem grande e texto; fecha com Esc e devolve o foco. Estados: foco preso no modal enquanto aberto.
- **Pacote**: Linha com nome em display 32 px, preço e descrição, separada por fio.
- **Contato**: E-mail em display gigante sublinhado em faixa ink.

### 10. Bordas e sombras
Raios: `none` 0px.
Sombras:
- `photo`: `0 30px 60px -20px #00000066`

### 11. Animações
Durações: `step` lerp 0.08, `background` 800ms. Curva: `ease`.
- Câmera avança pela rolagem com suavização
- Troca de cor do fundo em 800 ms
- Com `prefers-reduced-motion: reduce`, troque animações por mudanças instantâneas.

### 12. Responsividade
- No mobile, fotos com 62% da largura e menos deslocamento lateral
- Modal vira coluna única com rolagem

### 13. Acessibilidade
- Fotos são botões com rótulo do projeto
- Modal com role=dialog, aria-modal e Esc
- Com movimento reduzido, o túnel pula sem suavização

### 14. Restrições visuais
- Texto sobre as fotos
- Mais de 15 projetos no túnel
- Fundo fixo de uma cor só

### 15. Instruções de implementação
- CSS 3D puro: perspective no palco e transform-style: preserve-3d
- Este template não usa o theme.css: cores no bloco MARCA do HTML
- Declare os tokens como variáveis CSS (`--color-*`, `--font-*`, `--text-*`, `--space-*`, `--radius-*`, `--shadow-*`) e use só elas.
