# DESIGN.md — Bento Grid

> Gerado de `tokens.json` e `guide.json` pelo DesignVault (versão 1.0.0). Edite as fontes, não este arquivo.

Mosaico de blocos de tamanhos diferentes com cantos bem arredondados, cada um contando uma coisa. Funciona claro e escuro.

## 1. Tema visual e atmosfera
Uma vitrine de produto organizada como marmita japonesa: blocos brancos de cantos generosos sobre um fundo cinza-quente, cada bloco com um número, um mini gráfico ou uma frase. Um laranja dá energia.

**Objetivo:** Mostrar muitas qualidades de um produto de uma vez, sem parede de texto: cada bloco é uma prova.

Princípios de composição:
- Cada bloco tem uma ideia só
- Tamanhos variados (1x1, 2x1, 1x2, 2x2) formam um retângulo sem buracos
- Um bloco de destaque por linha em cor sólida
- Conteúdo encosta no topo esquerdo do bloco com 24 px de respiro

## 2. Paleta e papéis das cores
| Token | Papel | Claro | Escuro |
|---|---|---|---|
| `--color-bg` | Fundo | #F2F1EE | #0F0F0F |
| `--color-tile` | Bloco | #FFFFFF | #1A1A1A |
| `--color-ink` | Texto | #141414 | #F2F2F2 |
| `--color-text-2` | Texto secundário | #5F5F5F | #A0A0A0 |
| `--color-accent` | Acento principal | #FF5B1F | #FF6A33 |
| `--color-lime` | Apoio vivo | #C6F432 | #C6F432 |
| `--color-blue` | Apoio frio | #3D6BFF | #6A8CFF |
| `--color-line` | Borda de bloco | #E6E4DF | #262626 |

## 3. Tipografia
- Display: **Manrope**
- Texto: **Manrope**
- Mono: **JetBrains Mono**
- Carregar de: https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;700;800&family=JetBrains+Mono&display=swap

| Nível | Tamanho | Altura de linha | Peso | Tracking |
|---|---|---|---|---|
| display | 72px | 1 | 800 | -0.04em |
| h1 | 44px | 1.05 | 800 | -0.03em |
| h2 | 24px | 1.2 | 700 | -0.01em |
| body | 16px | 1.55 | 500 | 0 |
| small | 13px | 1.4 | 500 | 0 |

Hierarquia:
- Bloco 2x2 com o argumento principal
- Números grandes em h1 dentro dos blocos
- Legenda curta em small text-2

## 4. Componentes
- **Bloco**: Fundo tile, borda 1 px line, raio tile, padding 24 px. Estados: hover eleva com sombra lift e 2 px para cima.
- **Bloco de destaque**: Fundo accent ou lime, texto ink, número display.
- **Botão**: Pílula com fundo ink e texto bg, 48 px. Estados: hover troca fundo para accent.
- **Chip**: Pílula de 28 px com borda line e texto small.
- **Mini gráfico**: Barras empilhadas arredondadas em blue e accent, tooltip por barra e legenda clicável.
- **Bloco interativo**: Bloco que faz algo de verdade: dividir conta com stepper, medidor de meta, troca de tema. Estados: botões desabilitados nos limites; resultado anunciado em aria-live.
- **Switch**: Trilho de 46×28 px em line, ligado em accent, botão com mola. Estados: role=switch com aria-checked; foco com anel accent.

## 5. Layout
Espaçamento: Base de 4px. Escala: 4px, 8px, 12px, 16px, 24px, 32px, 48px, 72px.

Grid: 4 colunas, gutter de 12px, largura máxima de 1180px.
- Grid de 4 colunas com linhas de 220 px
- Gutter de 12 px
- Hero acima do bento com título centralizado

## 6. Profundidade, bordas e movimento
Raios: `tile` 24px, `control` 14px, `pill` 999px.
Sombras:
- `soft`: `0 1px 2px #0000000d`
- `lift`: `0 18px 40px -20px #00000040`

Durações: `fast` 140ms, `base` 260ms. Curva: `cubic-bezier(.3,.7,.2,1)`.
- Blocos entram em sequência com 40 ms de atraso entre si
- Hover levanta o bloco 3 px; luz suave segue o cursor
- Números contam até o valor; avatares entram e saem com escala
- Sem animação com prefers-reduced-motion
- Com `prefers-reduced-motion: reduce`, troque animações por mudanças instantâneas.

## 7. Faça e não faça
Faça:
- Manter o mosaico sem buracos
- Variar o conteúdo dos blocos (número, gráfico, foto, frase)

Não faça:
- Todos os blocos do mesmo tamanho
- Texto longo dentro de bloco
- Mais de dois blocos coloridos lado a lado

## 8. Comportamento responsivo e acessibilidade
- Abaixo de 900 px vira grid de 2 colunas; blocos 2x2 viram 2x1
- Abaixo de 560 px uma coluna, ordem pela importância
- Raio cai para 20 px

- Ink sobre lime e sobre accent acima de 4,5:1 (texto 16 px ou mais)
- Ordem do DOM segue a ordem de leitura, não a posição visual

## 9. Guia rápido para o agente
- CSS Grid com grid-auto-flow: dense e classes span-2/row-2
- Variáveis de tema trocadas por [data-theme=dark]
- Gráficos e efeitos do preview usam public/previews/_lib (DVCharts e DVFx)
- Todas as cores, fontes, raios e sombras vêm das variáveis do `theme.css` deste estilo; não use valores avulsos.
