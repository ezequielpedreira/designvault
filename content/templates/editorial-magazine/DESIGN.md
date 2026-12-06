# DESIGN.md — Editorial Magazine

> Gerado de `tokens.json` e `guide.json` pelo DesignVault (versão 1.0.0). Edite as fontes, não este arquivo.

Revista impressa no navegador: serifa de alto contraste, papel creme, colunas de texto, capitulares e legendas. Feito para ler devagar.

## 1. Tema visual e atmosfera
Uma revista de ensaios em papel creme. Títulos em serifa grande e elegante, texto corrido em serifa de leitura, um bordô usado como tinta de destaque. Muito ar entre os blocos.

**Objetivo:** Fazer o leitor ficar: textos longos confortáveis, com ritmo de revista e hierarquia clara entre chapéu, título, linha fina e corpo.

Princípios de composição:
- A leitura manda: coluna de texto de no máximo 62 caracteres
- Cada artigo tem chapéu, título, linha fina e crédito
- Imagens com legenda e crédito embaixo, nunca texto por cima
- Ornamento só tipográfico: capitular, fio, versalete

## 2. Paleta e papéis das cores
| Token | Papel | Valor |
|---|---|---|
| `--color-paper` | Fundo | #F7F3EC |
| `--color-ink` | Texto | #1B1A17 |
| `--color-accent` | Acento editorial (chapéu, links) | #8C1C13 |
| `--color-muted` | Legendas e metadados | #6F6A60 |
| `--color-rule` | Fios e divisórias | #D9D2C3 |
| `--color-highlight` | Fundo de destaque | #EFE6D6 |

## 3. Tipografia
- Display: **Fraunces**
- Texto: **Source Serif 4**
- Mono: **IBM Plex Mono**
- Carregar de: https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400..700&family=Source+Serif+4:opsz,wght@8..60,400;8..60,600&family=IBM+Plex+Mono&display=swap

| Nível | Tamanho | Altura de linha | Peso | Tracking |
|---|---|---|---|---|
| display | 88px | 0.98 | 500 | -0.02em |
| h1 | 48px | 1.05 | 500 | -0.015em |
| h2 | 30px | 1.15 | 600 | 0 |
| body | 19px | 1.6 | 400 | 0 |
| caption | 14px | 1.4 | 400 | 0.02em |

Hierarquia:
- Chapéu em caption + accent
- Título em display ou h1
- Linha fina em body itálico, cor muted
- Corpo em body 19 px

## 4. Componentes
- **Chapéu**: Texto curto em caption, versalete, cor accent, acima do título.
- **Capitular**: Primeira letra do artigo em display, 3 linhas de altura, float à esquerda, cor accent.
- **Citação**: Bloco em h2 itálico com fio vertical de 2 px accent à esquerda.
- **Botão**: Texto em caption com sublinhado de 1 px e seta; versão sólida com fundo ink e texto paper, raio subtle. Estados: hover troca sublinhado para accent.
- **Card de artigo**: Imagem 3:2, chapéu, título h2, linha fina; sem borda, separado por fio.

## 5. Layout
Espaçamento: Base de 8px. Escala: 8px, 12px, 16px, 24px, 32px, 48px, 72px, 112px.

Grid: 6 colunas, gutter de 32px, largura máxima de 1120px.
- Grid de 6 colunas; texto em 4, notas laterais em 2
- Abertura de artigo ocupa a tela inteira
- Seções separadas por fio fino rule e 72 px de respiro

## 6. Profundidade, bordas e movimento
Raios: `subtle` 2px.
Sombras:
- `none`: `none`

Durações: `fast` 150ms, `base` 300ms. Curva: `ease-out`.
- Imagens surgem com fade de 300 ms ao entrar na tela
- Sem parallax nem animação em texto
- Com `prefers-reduced-motion: reduce`, troque animações por mudanças instantâneas.

## 7. Faça e não faça
Faça:
- Usar itálico para linha fina e legendas
- Alternar abertura grande e blocos de texto calmos
- Creditar toda imagem

Não faça:
- Sans-serif nos títulos
- Cards com sombra
- Cores saturadas além do bordô
- Texto justificado sem hifenização

## 8. Comportamento responsivo e acessibilidade
- Abaixo de 768 px tudo vira uma coluna e as notas laterais vão para depois do parágrafo
- Display cai para 48 px
- Corpo nunca abaixo de 17 px

- Contraste ink/paper de 15:1
- Links no corpo sempre sublinhados
- Capitular com aria-hidden e texto completo preservado

## 9. Guia rápido para o agente
- Ative font-optical-sizing: auto para a Fraunces
- Use hyphens: auto no corpo com lang definido
- Capitular com ::first-letter
- Todas as cores, fontes, raios e sombras vêm das variáveis do `theme.css` deste estilo; não use valores avulsos.
