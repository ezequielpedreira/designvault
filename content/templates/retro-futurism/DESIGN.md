# DESIGN.md — Retro Futurism

> Gerado de `tokens.json` e `guide.json` pelo DesignVault (versão 1.0.0). Edite as fontes, não este arquivo.

O futuro imaginado nos anos 70 e 80: horizonte com grade em perspectiva, sol listrado, cromado, laranja e magenta sobre roxo profundo.

## 1. Tema visual e atmosfera
Pôr do sol sintético: céu roxo profundo, um sol de faixas laranja e magenta afundando num horizonte, chão de grade neon correndo em perspectiva. Títulos largos e cromados.

**Objetivo:** Criar impacto e nostalgia para lançamentos e eventos, com informação ainda fácil de achar.

Princípios de composição:
- O sol e a grade ficam só no hero; o resto da página é calmo em surface
- Cromado (gradiente chrome → chrome-2) só em títulos display
- Laranja para ação, magenta para destaque, teal para contraste raro
- Fonte de terminal para datas, contadores e rótulos

## 2. Paleta e papéis das cores
| Token | Papel | Valor |
|---|---|---|
| `--color-bg` | Fundo | #0F0A1E |
| `--color-surface` | Painel | #1A1233 |
| `--color-chrome` | Texto principal | #ECEAF5 |
| `--color-chrome-2` | Texto secundário | #B3ACCF |
| `--color-orange` | Sol e ação | #FF8A3D |
| `--color-magenta` | Sol e destaque | #E0418C |
| `--color-teal` | Contraponto | #2EC4B6 |
| `--color-grid` | Linhas da grade | #6B4FD8 |

## 3. Tipografia
- Display: **Orbitron**
- Texto: **Space Grotesk**
- Mono: **VT323**
- Carregar de: https://fonts.googleapis.com/css2?family=Orbitron:wght@600;800&family=Space+Grotesk:wght@400;500&family=VT323&display=swap

| Nível | Tamanho | Altura de linha | Peso | Tracking |
|---|---|---|---|---|
| display | 84px | 0.95 | 800 | 0.02em |
| h1 | 44px | 1.05 | 800 | 0.02em |
| h2 | 22px | 1.2 | 600 | 0.06em |
| body | 17px | 1.55 | 400 | 0 |
| terminal | 22px | 1.2 | 400 | 0 |

Hierarquia:
- Display cromado com espaçamento largo
- Subtítulo em terminal laranja
- Corpo em Space Grotesk claro

## 4. Componentes
- **Sol**: Círculo com gradiente vertical orange → magenta e faixas horizontais recortadas com mask (repeating-linear-gradient).
- **Grade**: Plano com linhas grid em perspectiva (transform: rotateX(70deg)) e movimento contínuo em direção à tela.
- **Botão**: Pílula com borda 2 px orange, texto chrome, sombra neon-orange. Estados: hover preenche com orange e texto bg; foco com anel teal.
- **Card**: Fundo surface, borda 1 px grid, raio chip, título em h2 maiúsculo.
- **Contador**: Números em terminal 48 px laranja com separador piscando.

## 5. Layout
Espaçamento: Base de 8px. Escala: 8px, 16px, 24px, 32px, 48px, 64px, 96px, 128px.

Grid: 12 colunas, gutter de 24px, largura máxima de 1200px.
- Hero de altura total com horizonte a 58% da tela
- Seções seguintes em grid de 3 cards surface
- Linha do horizonte em magenta com brilho

## 6. Profundidade, bordas e movimento
Raios: `chip` 4px, `pill` 999px.
Sombras:
- `neon-orange`: `0 0 24px #FF8A3D80`
- `neon-magenta`: `0 0 24px #E0418C80`

Durações: `grid` 6s, `base` 220ms. Curva: `cubic-bezier(.2,.8,.2,1)`.
- Grade avança em loop de 6 s
- Brilho neon pulsa levemente no hover
- Com `prefers-reduced-motion: reduce`, troque animações por mudanças instantâneas.

## 7. Faça e não faça
Faça:
- Usar a grade e o sol uma vez só
- Escrever rótulos em terminal

Não faça:
- Neon em textos longos
- Mais de três cores de neon numa tela
- Orbitron em parágrafo

## 8. Comportamento responsivo e acessibilidade
- No mobile o sol diminui e a grade fica estática se pesar
- Display cai para 44 px e reduz o espaçamento entre letras

- Chrome sobre bg com 16:1
- Texto do corpo nunca em gradiente
- Grade e pulsos desligados com movimento reduzido

## 9. Guia rápido para o agente
- Texto cromado com background-clip: text e fallback em chrome sólido
- Grade como background de linhas com animação de background-position
- Todas as cores, fontes, raios e sombras vêm das variáveis do `theme.css` deste estilo; não use valores avulsos.
