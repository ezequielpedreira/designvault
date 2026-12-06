# DESIGN.md — Swiss International

> Gerado de `tokens.json` e `guide.json` pelo DesignVault (versão 1.0.0). Edite as fontes, não este arquivo.

Grid rígido de 12 colunas, tipografia grotesca enorme, alinhamento à esquerda e um único vermelho de sinalização. Informação primeiro, ornamento nunca.

## 1. Tema visual e atmosfera
Cartaz suíço dos anos 60 traduzido para a tela. Fundo branco puro, tipografia grotesca preta e pesada, um vermelho que só aparece onde há ação. A estrutura é o grid, e ele fica visível nos fios.

**Objetivo:** Comunicar com clareza máxima, deixando a hierarquia tipográfica e o grid fazerem todo o trabalho visual.

Princípios de composição:
- Tudo alinha a uma coluna do grid de 12; nada centralizado sem motivo
- Assimetria: título ocupa 8 colunas, apoio ocupa 4
- Fios de 1 px separam blocos no lugar de cards e sombras
- Números e rótulos em tamanho pequeno, títulos gigantes: contraste de escala, não de cor

## 2. Paleta e papéis das cores
| Token | Papel | Claro | Escuro |
|---|---|---|---|
| `--color-paper` | Fundo | #FFFFFF | #0A0A0A |
| `--color-ink` | Texto e fios | #0A0A0A | #F5F5F5 |
| `--color-signal` | Acento único (ação, destaque) | #E10600 | #FF3B30 |
| `--color-muted` | Texto secundário | #5C5C5C | #A3A3A3 |
| `--color-rule` | Fios de grid | #0A0A0A | #F5F5F5 |
| `--color-tint` | Fundo de faixa | #F2F2F2 | #161616 |

## 3. Tipografia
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

Hierarquia:
- Display de 112 px só uma vez por página
- Seções abrem com número em mono + título h2
- Texto corrido em 17 px, até 60 caracteres por linha

## 4. Componentes
- **Botão**: Retângulo sem raio, fundo ink e texto paper, 48 px de altura, rótulo em label. Estados: hover troca fundo para signal; foco com contorno de 2 px em signal e offset de 2 px.
- **Link**: Texto ink sublinhado com 1 px; seta → depois do texto. Estados: hover troca a cor para signal.
- **Lista de dados**: Linhas separadas por fio de 1 px, rótulo à esquerda em muted, valor à direita em ink.
- **Navegação**: Barra com fio inferior, links em label, item ativo com quadrado signal de 8 px antes.
- **Card**: Não use card com borda arredondada: use bloco delimitado por fio superior e número de índice.

## 5. Layout
Espaçamento: Base de 8px. Escala: 8px, 16px, 24px, 32px, 48px, 64px, 96px, 128px.

Grid: 12 colunas, gutter de 24px, largura máxima de 1280px.
- Margem lateral de 32 px no desktop, 16 px no mobile
- Faixas de largura total alternam paper e tint
- Imagens recortadas em retângulo, sem cantos arredondados

## 6. Profundidade, bordas e movimento
Raios: `none` 0px.
Sombras:
- `none`: `none`

Durações: `fast` 120ms, `base` 240ms. Curva: `cubic-bezier(.2,0,0,1)`.
- Só transições de cor e opacidade em 120 ms; nada de deslocamento decorativo
- Com `prefers-reduced-motion: reduce`, troque animações por mudanças instantâneas.

## 7. Faça e não faça
Faça:
- Deixar espaço vazio grande ao redor do título
- Usar números de seção em mono
- Recortar imagens em retângulos rígidos

Não faça:
- Gradientes, sombras ou cantos arredondados
- Mais de uma cor de acento
- Texto centralizado em blocos longos
- Ícones decorativos

## 8. Comportamento responsivo e acessibilidade
- Abaixo de 768 px o grid vira 4 colunas
- Display cai para 56 px com clamp() e continua alinhado à esquerda
- Alvos de toque com 44 px de altura mínima

- Contraste ink/paper acima de 18:1
- Signal só em texto de 17 px ou mais, ou com sublinhado
- Foco sempre visível com contorno signal

## 9. Guia rápido para o agente
- Construa um componente de grid com 12 colunas e use spans explícitos
- Use clamp() para o display: clamp(56px, 9vw, 112px)
- Fios com border-top de 1 px na cor rule
- Todas as cores, fontes, raios e sombras vêm das variáveis do `theme.css` deste estilo; não use valores avulsos.
