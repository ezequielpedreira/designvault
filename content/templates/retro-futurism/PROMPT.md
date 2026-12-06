# PROMPT.md — Retro Futurism

> Gerado de `tokens.json` e `guide.json` pelo DesignVault (versão 1.0.0). Edite as fontes, não este arquivo.

## Prompt resumido
Use o estilo "Retro Futurism": Pôr do sol sintético: céu roxo profundo, um sol de faixas laranja e magenta afundando num horizonte, chão de grade neon correndo em perspectiva. Cores: fundo #0F0A1E, painel #1A1233, texto principal #ECEAF5, texto secundário #B3ACCF, sol e ação #FF8A3D, sol e destaque #E0418C. Fontes: Orbitron nos títulos e Space Grotesk no texto. Raio principal 4px, espaçamento em múltiplos de 8px. Regras: O sol e a grade ficam só no hero; o resto da página é calmo em surface; Cromado (gradiente chrome → chrome-2) só em títulos display; Laranja para ação, magenta para destaque, teal para contraste raro. Evite: Neon em textos longos; Mais de três cores de neon numa tela.

## Prompt completo
### 1. Contexto visual
Pôr do sol sintético: céu roxo profundo, um sol de faixas laranja e magenta afundando num horizonte, chão de grade neon correndo em perspectiva. Títulos largos e cromados.

### 2. Objetivo do design
Criar impacto e nostalgia para lançamentos e eventos, com informação ainda fácil de achar.

### 3. Princípios de composição
- O sol e a grade ficam só no hero; o resto da página é calmo em surface
- Cromado (gradiente chrome → chrome-2) só em títulos display
- Laranja para ação, magenta para destaque, teal para contraste raro
- Fonte de terminal para datas, contadores e rótulos

### 4. Paleta de cores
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

### 5. Tipografia e tamanhos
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

### 6. Hierarquia visual
- Display cromado com espaçamento largo
- Subtítulo em terminal laranja
- Corpo em Space Grotesk claro

### 7. Espaçamentos
Base de 8px. Escala: 8px, 16px, 24px, 32px, 48px, 64px, 96px, 128px.

### 8. Sistema de grid
12 colunas, gutter de 24px, largura máxima de 1200px.
- Hero de altura total com horizonte a 58% da tela
- Seções seguintes em grid de 3 cards surface
- Linha do horizonte em magenta com brilho

### 9. Componentes
- **Sol**: Círculo com gradiente vertical orange → magenta e faixas horizontais recortadas com mask (repeating-linear-gradient).
- **Grade**: Plano com linhas grid em perspectiva (transform: rotateX(70deg)) e movimento contínuo em direção à tela.
- **Botão**: Pílula com borda 2 px orange, texto chrome, sombra neon-orange. Estados: hover preenche com orange e texto bg; foco com anel teal.
- **Card**: Fundo surface, borda 1 px grid, raio chip, título em h2 maiúsculo.
- **Contador**: Números em terminal 48 px laranja com separador piscando.

### 10. Bordas e sombras
Raios: `chip` 4px, `pill` 999px.
Sombras:
- `neon-orange`: `0 0 24px #FF8A3D80`
- `neon-magenta`: `0 0 24px #E0418C80`

### 11. Animações
Durações: `grid` 6s, `base` 220ms. Curva: `cubic-bezier(.2,.8,.2,1)`.
- Grade avança em loop de 6 s
- Brilho neon pulsa levemente no hover
- Com `prefers-reduced-motion: reduce`, troque animações por mudanças instantâneas.

### 12. Responsividade
- No mobile o sol diminui e a grade fica estática se pesar
- Display cai para 44 px e reduz o espaçamento entre letras

### 13. Acessibilidade
- Chrome sobre bg com 16:1
- Texto do corpo nunca em gradiente
- Grade e pulsos desligados com movimento reduzido

### 14. Restrições visuais
- Neon em textos longos
- Mais de três cores de neon numa tela
- Orbitron em parágrafo

### 15. Instruções de implementação
- Texto cromado com background-clip: text e fallback em chrome sólido
- Grade como background de linhas com animação de background-position
- Declare os tokens como variáveis CSS (`--color-*`, `--font-*`, `--text-*`, `--space-*`, `--radius-*`, `--shadow-*`) e use só elas.

## Build from scratch
Crie uma aplicação nova usando o estilo visual "Retro Futurism" descrito abaixo.

Aplicação: [descreva o que ela faz, para quem e as funcionalidades principais]
Stack: [ex.: Next.js + Tailwind CSS, ou deixe o agente recomendar]

Antes de escrever telas, crie um theme.css com os tokens abaixo e um DESIGN.md com este conteúdo na raiz do projeto. Depois construa as páginas usando só esses tokens.

### 1. Contexto visual
Pôr do sol sintético: céu roxo profundo, um sol de faixas laranja e magenta afundando num horizonte, chão de grade neon correndo em perspectiva. Títulos largos e cromados.

### 2. Objetivo do design
Criar impacto e nostalgia para lançamentos e eventos, com informação ainda fácil de achar.

### 3. Princípios de composição
- O sol e a grade ficam só no hero; o resto da página é calmo em surface
- Cromado (gradiente chrome → chrome-2) só em títulos display
- Laranja para ação, magenta para destaque, teal para contraste raro
- Fonte de terminal para datas, contadores e rótulos

### 4. Paleta de cores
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

### 5. Tipografia e tamanhos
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

### 6. Hierarquia visual
- Display cromado com espaçamento largo
- Subtítulo em terminal laranja
- Corpo em Space Grotesk claro

### 7. Espaçamentos
Base de 8px. Escala: 8px, 16px, 24px, 32px, 48px, 64px, 96px, 128px.

### 8. Sistema de grid
12 colunas, gutter de 24px, largura máxima de 1200px.
- Hero de altura total com horizonte a 58% da tela
- Seções seguintes em grid de 3 cards surface
- Linha do horizonte em magenta com brilho

### 9. Componentes
- **Sol**: Círculo com gradiente vertical orange → magenta e faixas horizontais recortadas com mask (repeating-linear-gradient).
- **Grade**: Plano com linhas grid em perspectiva (transform: rotateX(70deg)) e movimento contínuo em direção à tela.
- **Botão**: Pílula com borda 2 px orange, texto chrome, sombra neon-orange. Estados: hover preenche com orange e texto bg; foco com anel teal.
- **Card**: Fundo surface, borda 1 px grid, raio chip, título em h2 maiúsculo.
- **Contador**: Números em terminal 48 px laranja com separador piscando.

### 10. Bordas e sombras
Raios: `chip` 4px, `pill` 999px.
Sombras:
- `neon-orange`: `0 0 24px #FF8A3D80`
- `neon-magenta`: `0 0 24px #E0418C80`

### 11. Animações
Durações: `grid` 6s, `base` 220ms. Curva: `cubic-bezier(.2,.8,.2,1)`.
- Grade avança em loop de 6 s
- Brilho neon pulsa levemente no hover
- Com `prefers-reduced-motion: reduce`, troque animações por mudanças instantâneas.

### 12. Responsividade
- No mobile o sol diminui e a grade fica estática se pesar
- Display cai para 44 px e reduz o espaçamento entre letras

### 13. Acessibilidade
- Chrome sobre bg com 16:1
- Texto do corpo nunca em gradiente
- Grade e pulsos desligados com movimento reduzido

### 14. Restrições visuais
- Neon em textos longos
- Mais de três cores de neon numa tela
- Orbitron em parágrafo

### 15. Instruções de implementação
- Texto cromado com background-clip: text e fallback em chrome sólido
- Grade como background de linhas com animação de background-position
- Declare os tokens como variáveis CSS (`--color-*`, `--font-*`, `--text-*`, `--space-*`, `--radius-*`, `--shadow-*`) e use só elas.

## Restyle existing project
Aplique o estilo visual "Retro Futurism" a este projeto existente **sem alterar funcionalidades, rotas, dados, textos ou regras de negócio**.

Passos:
1. Leia a estrutura atual (componentes, estilos globais, tema) antes de mudar qualquer coisa.
2. Crie um theme.css com os tokens abaixo e troque cores, fontes, raios e sombras avulsos por essas variáveis.
3. Ajuste os componentes existentes para seguir as regras da seção 9, sem renomear props nem mudar comportamento.
4. Confira desktop e mobile (390 px), navegação por teclado e contraste.
5. Liste no fim o que foi alterado e o que ficou fora por depender de mudança funcional.

### 1. Contexto visual
Pôr do sol sintético: céu roxo profundo, um sol de faixas laranja e magenta afundando num horizonte, chão de grade neon correndo em perspectiva. Títulos largos e cromados.

### 2. Objetivo do design
Criar impacto e nostalgia para lançamentos e eventos, com informação ainda fácil de achar.

### 3. Princípios de composição
- O sol e a grade ficam só no hero; o resto da página é calmo em surface
- Cromado (gradiente chrome → chrome-2) só em títulos display
- Laranja para ação, magenta para destaque, teal para contraste raro
- Fonte de terminal para datas, contadores e rótulos

### 4. Paleta de cores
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

### 5. Tipografia e tamanhos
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

### 6. Hierarquia visual
- Display cromado com espaçamento largo
- Subtítulo em terminal laranja
- Corpo em Space Grotesk claro

### 7. Espaçamentos
Base de 8px. Escala: 8px, 16px, 24px, 32px, 48px, 64px, 96px, 128px.

### 8. Sistema de grid
12 colunas, gutter de 24px, largura máxima de 1200px.
- Hero de altura total com horizonte a 58% da tela
- Seções seguintes em grid de 3 cards surface
- Linha do horizonte em magenta com brilho

### 9. Componentes
- **Sol**: Círculo com gradiente vertical orange → magenta e faixas horizontais recortadas com mask (repeating-linear-gradient).
- **Grade**: Plano com linhas grid em perspectiva (transform: rotateX(70deg)) e movimento contínuo em direção à tela.
- **Botão**: Pílula com borda 2 px orange, texto chrome, sombra neon-orange. Estados: hover preenche com orange e texto bg; foco com anel teal.
- **Card**: Fundo surface, borda 1 px grid, raio chip, título em h2 maiúsculo.
- **Contador**: Números em terminal 48 px laranja com separador piscando.

### 10. Bordas e sombras
Raios: `chip` 4px, `pill` 999px.
Sombras:
- `neon-orange`: `0 0 24px #FF8A3D80`
- `neon-magenta`: `0 0 24px #E0418C80`

### 11. Animações
Durações: `grid` 6s, `base` 220ms. Curva: `cubic-bezier(.2,.8,.2,1)`.
- Grade avança em loop de 6 s
- Brilho neon pulsa levemente no hover
- Com `prefers-reduced-motion: reduce`, troque animações por mudanças instantâneas.

### 12. Responsividade
- No mobile o sol diminui e a grade fica estática se pesar
- Display cai para 44 px e reduz o espaçamento entre letras

### 13. Acessibilidade
- Chrome sobre bg com 16:1
- Texto do corpo nunca em gradiente
- Grade e pulsos desligados com movimento reduzido

### 14. Restrições visuais
- Neon em textos longos
- Mais de três cores de neon numa tela
- Orbitron em parágrafo

### 15. Instruções de implementação
- Texto cromado com background-clip: text e fallback em chrome sólido
- Grade como background de linhas com animação de background-position
- Declare os tokens como variáveis CSS (`--color-*`, `--font-*`, `--text-*`, `--space-*`, `--radius-*`, `--shadow-*`) e use só elas.
