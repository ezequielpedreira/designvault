# DESIGN.md — Cinematic Flight

> Gerado de `tokens.json` e `guide.json` pelo DesignVault (versão 1.0.0). Edite as fontes, não este arquivo.

Um voo de drone por um vale 3D que desce enquanto a pessoa rola; a luz vai da manhã ao pôr do sol e cada capítulo do texto aparece no caminho.

## 1. Tema visual e atmosfera
Um documentário de viagem: a câmera desce de cima da serra, passa entre araucárias e chega a um lago com chalés acendendo as janelas enquanto o sol se põe. Serifa elegante sobre a paisagem.

**Objetivo:** Contar a experiência de um lugar como uma viagem, terminando numa reserva concreta.

Princípios de composição:
- A rolagem é a câmera; nada de rolagem que não mova algo
- Um capítulo por vez na tela, sempre embaixo à esquerda
- Luz conta a passagem do tempo
- Depois do voo, página normal e rápida

## 2. Paleta e papéis das cores
| Token | Papel | Valor |
|---|---|---|
| `--color-sky-morning` | Céu da manhã | #6FA6D6 |
| `--color-horizon` | Horizonte e neblina | #E9E2CF |
| `--color-sky-dusk` | Céu do fim de tarde | #2E3E6B |
| `--color-forest` | Mata e faixa de reserva | #1F4D3A |
| `--color-ochre` | Pôr do sol e ação | #E8963E |
| `--color-cream` | Fundo das seções | #FBF6EC |
| `--color-ink` | Texto | #13241D |
| `--color-ink-2` | Texto secundário | #4A5C53 |

## 3. Tipografia
- Display: **Fraunces**
- Texto: **Inter**
- Carregar de: https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400..700&family=Inter:wght@400;500;600&display=swap

| Nível | Tamanho | Altura de linha | Peso | Tracking |
|---|---|---|---|---|
| hero | 150px | 1 | 600 | -0.02em |
| h2 | 56px | 1.05 | 560 | -0.02em |
| body | 17px | 1.55 | 400 | 0 |
| label | 13px | 1.3 | 500 | 0.04em |

Hierarquia:
- Nome do lugar em hero
- Capítulos numerados com título h2 e duas linhas
- Preços e reserva após o voo

## 4. Componentes
- **Capítulo**: Bloco fixo com número, título h2 e parágrafo; aparece com fade e 24 px de subida.
- **Barra de progresso**: Linha ochre de 3 px no topo indicando o avanço do voo.
- **Card de chalé**: Borda 1 px, raio card, nome em display, preço com 'a partir de'.
- **Formulário de reserva**: Datas e chalé; envio monta link de WhatsApp com a mensagem pronta. Estados: mensagem pronta aparece em região aria-live.
- **Botão**: Pílula cream com texto ink, 48 px.

## 5. Layout
Espaçamento: Base de 8px. Escala: 8px, 16px, 24px, 32px, 56px, 80px, 112px.

Grid: 12 colunas, gutter de 24px, largura máxima de 1180px.
- Canvas fixo de tela cheia, seção de 520svh controlando o voo
- Véu escuro no terço inferior para o texto
- Cabeçalho fica sólido quando o voo termina

## 6. Profundidade, bordas e movimento
Raios: `card` 20px, `pill` 999px.
Sombras:
- `text`: `0 2px 18px #0B1A1299`

Durações: `chapter` 600ms, `follow` smooth 0.06. Curva: `ease-out`.
- Câmera segue a curva com suavização de 6% por quadro
- Cor do céu, neblina e sol interpolam da manhã à tarde
- Com `prefers-reduced-motion: reduce`, troque animações por mudanças instantâneas.

## 7. Faça e não faça
Faça:
- Usar fotos reais nos cards de chalé quando houver
- Manter os capítulos curtos

Não faça:
- Texto longo durante o voo
- Mais de cinco capítulos
- Esconder preço

## 8. Comportamento responsivo e acessibilidade
- No celular o campo de visão abre para 68° e o hero cai para 56 px
- Pixel ratio limitado a 2

- Com movimento reduzido a câmera pula direto para a posição
- Sem WebGL, todos os capítulos aparecem como texto

## 9. Guia rápido para o agente
- Three.js r128 via CDN; terreno com PlaneGeometry deslocada por senos
- Este template não usa o theme.css: cores no bloco MARCA do HTML
- Todas as cores, fontes, raios e sombras vêm das variáveis do `theme.css` deste estilo; não use valores avulsos.
