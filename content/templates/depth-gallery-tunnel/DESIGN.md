# DESIGN.md — Depth Gallery Tunnel

> Gerado de `tokens.json` e `guide.json` pelo DesignVault (versão 1.0.0). Edite as fontes, não este arquivo.

Um corredor de imagens penduradas no ar: cada passo da rolagem traz o próximo projeto, o fundo assume a cor dele e o clique abre o detalhe.

## 1. Tema visual e atmosfera
Uma galeria escura onde as fotos flutuam em fila e vêm até você. Cada obra pinta a sala com sua própria cor. Serifa clássica fina nas legendas.

**Objetivo:** Mostrar um portfólio como uma visita, um projeto por vez, com o detalhe a um clique.

Princípios de composição:
- A imagem é sempre a protagonista
- Uma legenda por vez, grande, com contador
- Fundo herda a cor do projeto atual
- Fora do túnel, página clara e calma

## 2. Paleta e papéis das cores
| Token | Papel | Valor |
|---|---|---|
| `--color-paper` | Fundo das seções | #F2EEE8 |
| `--color-ink` | Texto | #171512 |
| `--color-ink-2` | Texto secundário | #5E574E |
| `--color-caption` | Legenda sobre o túnel | #FFFFFF |
| `--color-rule` | Fios | #D8D1C6 |

## 3. Tipografia
- Display: **Instrument Serif**
- Texto: **Inter Tight**
- Carregar de: https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Inter+Tight:wght@400;500;600&display=swap

| Nível | Tamanho | Altura de linha | Peso | Tracking |
|---|---|---|---|---|
| display | 104px | 1 | 400 | -0.01em |
| h2 | 72px | 1 | 400 | 0 |
| body | 17px | 1.55 | 400 | 0 |
| small | 15px | 1.4 | 400 | 0 |

Hierarquia:
- Nome do projeto em display
- Lugar e ano em small
- Contador 01 / 08 à direita

## 4. Componentes
- **Foto do túnel**: Botão com imagem 4:5, posicionado com translate3d e opacidade pela distância.
- **Legenda**: Display + linha de lugar e ano, contador tabular.
- **Modal de projeto**: Tela escura com imagem grande e texto; fecha com Esc e devolve o foco. Estados: foco preso no modal enquanto aberto.
- **Pacote**: Linha com nome em display 32 px, preço e descrição, separada por fio.
- **Contato**: E-mail em display gigante sublinhado em faixa ink.

## 5. Layout
Espaçamento: Base de 8px. Escala: 8px, 16px, 24px, 40px, 56px, 80px, 112px.

Grid: 12 colunas, gutter de 40px, largura máxima de 1200px.
- Palco preso de 100svh com perspectiva de 900 px
- Fotos alternam esquerda e direita do centro
- Seções seguintes em duas colunas

## 6. Profundidade, bordas e movimento
Raios: `none` 0px.
Sombras:
- `photo`: `0 30px 60px -20px #00000066`

Durações: `step` lerp 0.08, `background` 800ms. Curva: `ease`.
- Câmera avança pela rolagem com suavização
- Troca de cor do fundo em 800 ms
- Com `prefers-reduced-motion: reduce`, troque animações por mudanças instantâneas.

## 7. Faça e não faça
Faça:
- Usar fotos reais em boa resolução
- Limitar a 8–12 projetos no túnel

Não faça:
- Texto sobre as fotos
- Mais de 15 projetos no túnel
- Fundo fixo de uma cor só

## 8. Comportamento responsivo e acessibilidade
- No mobile, fotos com 62% da largura e menos deslocamento lateral
- Modal vira coluna única com rolagem

- Fotos são botões com rótulo do projeto
- Modal com role=dialog, aria-modal e Esc
- Com movimento reduzido, o túnel pula sem suavização

## 9. Guia rápido para o agente
- CSS 3D puro: perspective no palco e transform-style: preserve-3d
- Este template não usa o theme.css: cores no bloco MARCA do HTML
- Todas as cores, fontes, raios e sombras vêm das variáveis do `theme.css` deste estilo; não use valores avulsos.
