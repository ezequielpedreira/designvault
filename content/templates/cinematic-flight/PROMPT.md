# PROMPT.md — Cinematic Flight

> Gerado de `tokens.json` e `guide.json` pelo DesignVault (versão 1.0.0). Edite as fontes, não este arquivo.

## Prompt resumido
Use o estilo "Cinematic Flight": Um documentário de viagem: a câmera desce de cima da serra, passa entre araucárias e chega a um lago com chalés acendendo as janelas enquanto o sol se põe. Cores: céu da manhã #6FA6D6, horizonte e neblina #E9E2CF, céu do fim de tarde #2E3E6B, mata e faixa de reserva #1F4D3A, pôr do sol e ação #E8963E, fundo das seções #FBF6EC. Fontes: Fraunces nos títulos e Inter no texto. Raio principal 20px, espaçamento em múltiplos de 8px. Regras: A rolagem é a câmera; nada de rolagem que não mova algo; Um capítulo por vez na tela, sempre embaixo à esquerda; Luz conta a passagem do tempo. Evite: Texto longo durante o voo; Mais de cinco capítulos.

## Prompt completo
### 1. Contexto visual
Um documentário de viagem: a câmera desce de cima da serra, passa entre araucárias e chega a um lago com chalés acendendo as janelas enquanto o sol se põe. Serifa elegante sobre a paisagem.

### 2. Objetivo do design
Contar a experiência de um lugar como uma viagem, terminando numa reserva concreta.

### 3. Princípios de composição
- A rolagem é a câmera; nada de rolagem que não mova algo
- Um capítulo por vez na tela, sempre embaixo à esquerda
- Luz conta a passagem do tempo
- Depois do voo, página normal e rápida

### 4. Paleta de cores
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

### 5. Tipografia e tamanhos
- Display: **Fraunces**
- Texto: **Inter**
- Carregar de: https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400..700&family=Inter:wght@400;500;600&display=swap

| Nível | Tamanho | Altura de linha | Peso | Tracking |
|---|---|---|---|---|
| hero | 150px | 1 | 600 | -0.02em |
| h2 | 56px | 1.05 | 560 | -0.02em |
| body | 17px | 1.55 | 400 | 0 |
| label | 13px | 1.3 | 500 | 0.04em |

### 6. Hierarquia visual
- Nome do lugar em hero
- Capítulos numerados com título h2 e duas linhas
- Preços e reserva após o voo

### 7. Espaçamentos
Base de 8px. Escala: 8px, 16px, 24px, 32px, 56px, 80px, 112px.

### 8. Sistema de grid
12 colunas, gutter de 24px, largura máxima de 1180px.
- Canvas fixo de tela cheia, seção de 520svh controlando o voo
- Véu escuro no terço inferior para o texto
- Cabeçalho fica sólido quando o voo termina

### 9. Componentes
- **Capítulo**: Bloco fixo com número, título h2 e parágrafo; aparece com fade e 24 px de subida.
- **Barra de progresso**: Linha ochre de 3 px no topo indicando o avanço do voo.
- **Card de chalé**: Borda 1 px, raio card, nome em display, preço com 'a partir de'.
- **Formulário de reserva**: Datas e chalé; envio monta link de WhatsApp com a mensagem pronta. Estados: mensagem pronta aparece em região aria-live.
- **Botão**: Pílula cream com texto ink, 48 px.

### 10. Bordas e sombras
Raios: `card` 20px, `pill` 999px.
Sombras:
- `text`: `0 2px 18px #0B1A1299`

### 11. Animações
Durações: `chapter` 600ms, `follow` smooth 0.06. Curva: `ease-out`.
- Câmera segue a curva com suavização de 6% por quadro
- Cor do céu, neblina e sol interpolam da manhã à tarde
- Com `prefers-reduced-motion: reduce`, troque animações por mudanças instantâneas.

### 12. Responsividade
- No celular o campo de visão abre para 68° e o hero cai para 56 px
- Pixel ratio limitado a 2

### 13. Acessibilidade
- Com movimento reduzido a câmera pula direto para a posição
- Sem WebGL, todos os capítulos aparecem como texto

### 14. Restrições visuais
- Texto longo durante o voo
- Mais de cinco capítulos
- Esconder preço

### 15. Instruções de implementação
- Three.js r128 via CDN; terreno com PlaneGeometry deslocada por senos
- Este template não usa o theme.css: cores no bloco MARCA do HTML
- Declare os tokens como variáveis CSS (`--color-*`, `--font-*`, `--text-*`, `--space-*`, `--radius-*`, `--shadow-*`) e use só elas.

## Build from scratch
Crie uma aplicação nova usando o estilo visual "Cinematic Flight" descrito abaixo.

Aplicação: [descreva o que ela faz, para quem e as funcionalidades principais]
Stack: [ex.: Next.js + Tailwind CSS, ou deixe o agente recomendar]

Antes de escrever telas, crie um theme.css com os tokens abaixo e um DESIGN.md com este conteúdo na raiz do projeto. Depois construa as páginas usando só esses tokens.

### 1. Contexto visual
Um documentário de viagem: a câmera desce de cima da serra, passa entre araucárias e chega a um lago com chalés acendendo as janelas enquanto o sol se põe. Serifa elegante sobre a paisagem.

### 2. Objetivo do design
Contar a experiência de um lugar como uma viagem, terminando numa reserva concreta.

### 3. Princípios de composição
- A rolagem é a câmera; nada de rolagem que não mova algo
- Um capítulo por vez na tela, sempre embaixo à esquerda
- Luz conta a passagem do tempo
- Depois do voo, página normal e rápida

### 4. Paleta de cores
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

### 5. Tipografia e tamanhos
- Display: **Fraunces**
- Texto: **Inter**
- Carregar de: https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400..700&family=Inter:wght@400;500;600&display=swap

| Nível | Tamanho | Altura de linha | Peso | Tracking |
|---|---|---|---|---|
| hero | 150px | 1 | 600 | -0.02em |
| h2 | 56px | 1.05 | 560 | -0.02em |
| body | 17px | 1.55 | 400 | 0 |
| label | 13px | 1.3 | 500 | 0.04em |

### 6. Hierarquia visual
- Nome do lugar em hero
- Capítulos numerados com título h2 e duas linhas
- Preços e reserva após o voo

### 7. Espaçamentos
Base de 8px. Escala: 8px, 16px, 24px, 32px, 56px, 80px, 112px.

### 8. Sistema de grid
12 colunas, gutter de 24px, largura máxima de 1180px.
- Canvas fixo de tela cheia, seção de 520svh controlando o voo
- Véu escuro no terço inferior para o texto
- Cabeçalho fica sólido quando o voo termina

### 9. Componentes
- **Capítulo**: Bloco fixo com número, título h2 e parágrafo; aparece com fade e 24 px de subida.
- **Barra de progresso**: Linha ochre de 3 px no topo indicando o avanço do voo.
- **Card de chalé**: Borda 1 px, raio card, nome em display, preço com 'a partir de'.
- **Formulário de reserva**: Datas e chalé; envio monta link de WhatsApp com a mensagem pronta. Estados: mensagem pronta aparece em região aria-live.
- **Botão**: Pílula cream com texto ink, 48 px.

### 10. Bordas e sombras
Raios: `card` 20px, `pill` 999px.
Sombras:
- `text`: `0 2px 18px #0B1A1299`

### 11. Animações
Durações: `chapter` 600ms, `follow` smooth 0.06. Curva: `ease-out`.
- Câmera segue a curva com suavização de 6% por quadro
- Cor do céu, neblina e sol interpolam da manhã à tarde
- Com `prefers-reduced-motion: reduce`, troque animações por mudanças instantâneas.

### 12. Responsividade
- No celular o campo de visão abre para 68° e o hero cai para 56 px
- Pixel ratio limitado a 2

### 13. Acessibilidade
- Com movimento reduzido a câmera pula direto para a posição
- Sem WebGL, todos os capítulos aparecem como texto

### 14. Restrições visuais
- Texto longo durante o voo
- Mais de cinco capítulos
- Esconder preço

### 15. Instruções de implementação
- Three.js r128 via CDN; terreno com PlaneGeometry deslocada por senos
- Este template não usa o theme.css: cores no bloco MARCA do HTML
- Declare os tokens como variáveis CSS (`--color-*`, `--font-*`, `--text-*`, `--space-*`, `--radius-*`, `--shadow-*`) e use só elas.

## Restyle existing project
Aplique o estilo visual "Cinematic Flight" a este projeto existente **sem alterar funcionalidades, rotas, dados, textos ou regras de negócio**.

Passos:
1. Leia a estrutura atual (componentes, estilos globais, tema) antes de mudar qualquer coisa.
2. Crie um theme.css com os tokens abaixo e troque cores, fontes, raios e sombras avulsos por essas variáveis.
3. Ajuste os componentes existentes para seguir as regras da seção 9, sem renomear props nem mudar comportamento.
4. Confira desktop e mobile (390 px), navegação por teclado e contraste.
5. Liste no fim o que foi alterado e o que ficou fora por depender de mudança funcional.

### 1. Contexto visual
Um documentário de viagem: a câmera desce de cima da serra, passa entre araucárias e chega a um lago com chalés acendendo as janelas enquanto o sol se põe. Serifa elegante sobre a paisagem.

### 2. Objetivo do design
Contar a experiência de um lugar como uma viagem, terminando numa reserva concreta.

### 3. Princípios de composição
- A rolagem é a câmera; nada de rolagem que não mova algo
- Um capítulo por vez na tela, sempre embaixo à esquerda
- Luz conta a passagem do tempo
- Depois do voo, página normal e rápida

### 4. Paleta de cores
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

### 5. Tipografia e tamanhos
- Display: **Fraunces**
- Texto: **Inter**
- Carregar de: https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400..700&family=Inter:wght@400;500;600&display=swap

| Nível | Tamanho | Altura de linha | Peso | Tracking |
|---|---|---|---|---|
| hero | 150px | 1 | 600 | -0.02em |
| h2 | 56px | 1.05 | 560 | -0.02em |
| body | 17px | 1.55 | 400 | 0 |
| label | 13px | 1.3 | 500 | 0.04em |

### 6. Hierarquia visual
- Nome do lugar em hero
- Capítulos numerados com título h2 e duas linhas
- Preços e reserva após o voo

### 7. Espaçamentos
Base de 8px. Escala: 8px, 16px, 24px, 32px, 56px, 80px, 112px.

### 8. Sistema de grid
12 colunas, gutter de 24px, largura máxima de 1180px.
- Canvas fixo de tela cheia, seção de 520svh controlando o voo
- Véu escuro no terço inferior para o texto
- Cabeçalho fica sólido quando o voo termina

### 9. Componentes
- **Capítulo**: Bloco fixo com número, título h2 e parágrafo; aparece com fade e 24 px de subida.
- **Barra de progresso**: Linha ochre de 3 px no topo indicando o avanço do voo.
- **Card de chalé**: Borda 1 px, raio card, nome em display, preço com 'a partir de'.
- **Formulário de reserva**: Datas e chalé; envio monta link de WhatsApp com a mensagem pronta. Estados: mensagem pronta aparece em região aria-live.
- **Botão**: Pílula cream com texto ink, 48 px.

### 10. Bordas e sombras
Raios: `card` 20px, `pill` 999px.
Sombras:
- `text`: `0 2px 18px #0B1A1299`

### 11. Animações
Durações: `chapter` 600ms, `follow` smooth 0.06. Curva: `ease-out`.
- Câmera segue a curva com suavização de 6% por quadro
- Cor do céu, neblina e sol interpolam da manhã à tarde
- Com `prefers-reduced-motion: reduce`, troque animações por mudanças instantâneas.

### 12. Responsividade
- No celular o campo de visão abre para 68° e o hero cai para 56 px
- Pixel ratio limitado a 2

### 13. Acessibilidade
- Com movimento reduzido a câmera pula direto para a posição
- Sem WebGL, todos os capítulos aparecem como texto

### 14. Restrições visuais
- Texto longo durante o voo
- Mais de cinco capítulos
- Esconder preço

### 15. Instruções de implementação
- Three.js r128 via CDN; terreno com PlaneGeometry deslocada por senos
- Este template não usa o theme.css: cores no bloco MARCA do HTML
- Declare os tokens como variáveis CSS (`--color-*`, `--font-*`, `--text-*`, `--space-*`, `--radius-*`, `--shadow-*`) e use só elas.
