# PROMPT.md — Brutalism

> Gerado de `tokens.json` e `guide.json` pelo DesignVault (versão 1.0.0). Edite as fontes, não este arquivo.

## Prompt resumido
Use o estilo "Brutalism": Um zine colado com fita: blocos de cor chapada, bordas pretas de 3 px, sombras sólidas que parecem recortes empilhados. Cores: fundo #FFFDF2, texto, bordas e sombras #000000, destaque principal #FFE600, ação #2D4BFF, destaque secundário #FF5CA8, superfície #FFFFFF. Fontes: Space Grotesk em tudo. Raio principal 0px, espaçamento em múltiplos de 8px. Regras: Todo elemento interativo tem borda de 3 px e sombra hard; Cor chapada, sem gradiente nem transparência; Rotações leves (−2° a 2°) em selos e etiquetas. Evite: Sombras desfocadas; Gradientes ou vidro.

## Prompt completo
### 1. Contexto visual
Um zine colado com fita: blocos de cor chapada, bordas pretas de 3 px, sombras sólidas que parecem recortes empilhados. Nada é sutil e tudo é clicável à primeira vista.

### 2. Objetivo do design
Chamar atenção e passar personalidade, mantendo a interface legível e os botões óbvios.

### 3. Princípios de composição
- Todo elemento interativo tem borda de 3 px e sombra hard
- Cor chapada, sem gradiente nem transparência
- Rotações leves (−2° a 2°) em selos e etiquetas
- Texto grande e curto; nada de parágrafo longo

### 4. Paleta de cores
| Token | Papel | Valor |
|---|---|---|
| `--color-bg` | Fundo | #FFFDF2 |
| `--color-ink` | Texto, bordas e sombras | #000000 |
| `--color-yellow` | Destaque principal | #FFE600 |
| `--color-blue` | Ação | #2D4BFF |
| `--color-pink` | Destaque secundário | #FF5CA8 |
| `--color-white` | Superfície | #FFFFFF |

### 5. Tipografia e tamanhos
- Display: **Space Grotesk**
- Texto: **Space Grotesk**
- Mono: **Space Mono**
- Carregar de: https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;700&family=Space+Mono:wght@400;700&display=swap

| Nível | Tamanho | Altura de linha | Peso | Tracking |
|---|---|---|---|---|
| display | 96px | 0.95 | 700 | -0.04em |
| h1 | 56px | 1 | 700 | -0.03em |
| h2 | 32px | 1.1 | 700 | 0 |
| body | 18px | 1.5 | 400 | 0 |
| label | 14px | 1.2 | 700 | 0.02em |

### 6. Hierarquia visual
- Display em caixa normal, peso 700
- Rótulos em mono maiúsculo dentro de etiquetas
- Seções numeradas em blocos de cor

### 7. Espaçamentos
Base de 8px. Escala: 8px, 12px, 16px, 24px, 32px, 48px, 64px, 96px.

### 8. Sistema de grid
12 colunas, gutter de 16px, largura máxima de 1200px.
- Blocos de cor de largura total alternando yellow, white e pink
- Cards em grid de 3 com gutter de 16 px
- Elementos podem sair do alinhamento por 8 px de propósito

### 9. Componentes
- **Botão**: Fundo blue, texto branco, borda 3 px ink, sombra hard, 56 px de altura. Estados: hover desloca 2 px para cima; pressionado desloca a sombra para 0 e o botão 6 px; foco com contorno pink de 3 px.
- **Card**: Fundo white, borda 3 px, sombra hard, cabeçalho com faixa yellow e borda inferior 3 px.
- **Etiqueta**: Fundo pink ou yellow, texto em mono 700, borda 2 px, levemente rotacionada.
- **Input**: Fundo white, borda 3 px, sem raio, 52 px de altura. Estados: foco com sombra hard-sm blue.
- **Marquee**: Faixa preta com texto amarelo rolando na horizontal, pausada com movimento reduzido.

### 10. Bordas e sombras
Raios: `none` 0px, `pill` 999px.
Sombras:
- `hard`: `6px 6px 0 #000000`
- `hard-sm`: `3px 3px 0 #000000`

### 11. Animações
Durações: `press` 80ms, `base` 160ms. Curva: `steps(2, end)`.
- Movimento em degraus (steps) para parecer mecânico
- Botões afundam ao clicar
- Com `prefers-reduced-motion: reduce`, troque animações por mudanças instantâneas.

### 12. Responsividade
- Abaixo de 768 px os cards viram uma coluna e as rotações somem
- Display cai para 52 px
- Sombras diminuem para hard-sm

### 13. Acessibilidade
- Texto branco sobre blue com 5,9:1
- Ink sobre yellow com 16,5:1; nunca texto branco sobre yellow
- Marquee com pausa e aria-hidden, conteúdo repetido em texto estático

### 14. Restrições visuais
- Sombras desfocadas
- Gradientes ou vidro
- Mais de três cores de destaque na mesma tela
- Texto branco em amarelo ou rosa

### 15. Instruções de implementação
- Classe utilitária .brut com border: 3px solid var(--color-ink) e box-shadow: var(--shadow-hard)
- Animação de clique com transform: translate(6px, 6px) e box-shadow: none
- Declare os tokens como variáveis CSS (`--color-*`, `--font-*`, `--text-*`, `--space-*`, `--radius-*`, `--shadow-*`) e use só elas.

## Build from scratch
Crie uma aplicação nova usando o estilo visual "Brutalism" descrito abaixo.

Aplicação: [descreva o que ela faz, para quem e as funcionalidades principais]
Stack: [ex.: Next.js + Tailwind CSS, ou deixe o agente recomendar]

Antes de escrever telas, crie um theme.css com os tokens abaixo e um DESIGN.md com este conteúdo na raiz do projeto. Depois construa as páginas usando só esses tokens.

### 1. Contexto visual
Um zine colado com fita: blocos de cor chapada, bordas pretas de 3 px, sombras sólidas que parecem recortes empilhados. Nada é sutil e tudo é clicável à primeira vista.

### 2. Objetivo do design
Chamar atenção e passar personalidade, mantendo a interface legível e os botões óbvios.

### 3. Princípios de composição
- Todo elemento interativo tem borda de 3 px e sombra hard
- Cor chapada, sem gradiente nem transparência
- Rotações leves (−2° a 2°) em selos e etiquetas
- Texto grande e curto; nada de parágrafo longo

### 4. Paleta de cores
| Token | Papel | Valor |
|---|---|---|
| `--color-bg` | Fundo | #FFFDF2 |
| `--color-ink` | Texto, bordas e sombras | #000000 |
| `--color-yellow` | Destaque principal | #FFE600 |
| `--color-blue` | Ação | #2D4BFF |
| `--color-pink` | Destaque secundário | #FF5CA8 |
| `--color-white` | Superfície | #FFFFFF |

### 5. Tipografia e tamanhos
- Display: **Space Grotesk**
- Texto: **Space Grotesk**
- Mono: **Space Mono**
- Carregar de: https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;700&family=Space+Mono:wght@400;700&display=swap

| Nível | Tamanho | Altura de linha | Peso | Tracking |
|---|---|---|---|---|
| display | 96px | 0.95 | 700 | -0.04em |
| h1 | 56px | 1 | 700 | -0.03em |
| h2 | 32px | 1.1 | 700 | 0 |
| body | 18px | 1.5 | 400 | 0 |
| label | 14px | 1.2 | 700 | 0.02em |

### 6. Hierarquia visual
- Display em caixa normal, peso 700
- Rótulos em mono maiúsculo dentro de etiquetas
- Seções numeradas em blocos de cor

### 7. Espaçamentos
Base de 8px. Escala: 8px, 12px, 16px, 24px, 32px, 48px, 64px, 96px.

### 8. Sistema de grid
12 colunas, gutter de 16px, largura máxima de 1200px.
- Blocos de cor de largura total alternando yellow, white e pink
- Cards em grid de 3 com gutter de 16 px
- Elementos podem sair do alinhamento por 8 px de propósito

### 9. Componentes
- **Botão**: Fundo blue, texto branco, borda 3 px ink, sombra hard, 56 px de altura. Estados: hover desloca 2 px para cima; pressionado desloca a sombra para 0 e o botão 6 px; foco com contorno pink de 3 px.
- **Card**: Fundo white, borda 3 px, sombra hard, cabeçalho com faixa yellow e borda inferior 3 px.
- **Etiqueta**: Fundo pink ou yellow, texto em mono 700, borda 2 px, levemente rotacionada.
- **Input**: Fundo white, borda 3 px, sem raio, 52 px de altura. Estados: foco com sombra hard-sm blue.
- **Marquee**: Faixa preta com texto amarelo rolando na horizontal, pausada com movimento reduzido.

### 10. Bordas e sombras
Raios: `none` 0px, `pill` 999px.
Sombras:
- `hard`: `6px 6px 0 #000000`
- `hard-sm`: `3px 3px 0 #000000`

### 11. Animações
Durações: `press` 80ms, `base` 160ms. Curva: `steps(2, end)`.
- Movimento em degraus (steps) para parecer mecânico
- Botões afundam ao clicar
- Com `prefers-reduced-motion: reduce`, troque animações por mudanças instantâneas.

### 12. Responsividade
- Abaixo de 768 px os cards viram uma coluna e as rotações somem
- Display cai para 52 px
- Sombras diminuem para hard-sm

### 13. Acessibilidade
- Texto branco sobre blue com 5,9:1
- Ink sobre yellow com 16,5:1; nunca texto branco sobre yellow
- Marquee com pausa e aria-hidden, conteúdo repetido em texto estático

### 14. Restrições visuais
- Sombras desfocadas
- Gradientes ou vidro
- Mais de três cores de destaque na mesma tela
- Texto branco em amarelo ou rosa

### 15. Instruções de implementação
- Classe utilitária .brut com border: 3px solid var(--color-ink) e box-shadow: var(--shadow-hard)
- Animação de clique com transform: translate(6px, 6px) e box-shadow: none
- Declare os tokens como variáveis CSS (`--color-*`, `--font-*`, `--text-*`, `--space-*`, `--radius-*`, `--shadow-*`) e use só elas.

## Restyle existing project
Aplique o estilo visual "Brutalism" a este projeto existente **sem alterar funcionalidades, rotas, dados, textos ou regras de negócio**.

Passos:
1. Leia a estrutura atual (componentes, estilos globais, tema) antes de mudar qualquer coisa.
2. Crie um theme.css com os tokens abaixo e troque cores, fontes, raios e sombras avulsos por essas variáveis.
3. Ajuste os componentes existentes para seguir as regras da seção 9, sem renomear props nem mudar comportamento.
4. Confira desktop e mobile (390 px), navegação por teclado e contraste.
5. Liste no fim o que foi alterado e o que ficou fora por depender de mudança funcional.

### 1. Contexto visual
Um zine colado com fita: blocos de cor chapada, bordas pretas de 3 px, sombras sólidas que parecem recortes empilhados. Nada é sutil e tudo é clicável à primeira vista.

### 2. Objetivo do design
Chamar atenção e passar personalidade, mantendo a interface legível e os botões óbvios.

### 3. Princípios de composição
- Todo elemento interativo tem borda de 3 px e sombra hard
- Cor chapada, sem gradiente nem transparência
- Rotações leves (−2° a 2°) em selos e etiquetas
- Texto grande e curto; nada de parágrafo longo

### 4. Paleta de cores
| Token | Papel | Valor |
|---|---|---|
| `--color-bg` | Fundo | #FFFDF2 |
| `--color-ink` | Texto, bordas e sombras | #000000 |
| `--color-yellow` | Destaque principal | #FFE600 |
| `--color-blue` | Ação | #2D4BFF |
| `--color-pink` | Destaque secundário | #FF5CA8 |
| `--color-white` | Superfície | #FFFFFF |

### 5. Tipografia e tamanhos
- Display: **Space Grotesk**
- Texto: **Space Grotesk**
- Mono: **Space Mono**
- Carregar de: https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;700&family=Space+Mono:wght@400;700&display=swap

| Nível | Tamanho | Altura de linha | Peso | Tracking |
|---|---|---|---|---|
| display | 96px | 0.95 | 700 | -0.04em |
| h1 | 56px | 1 | 700 | -0.03em |
| h2 | 32px | 1.1 | 700 | 0 |
| body | 18px | 1.5 | 400 | 0 |
| label | 14px | 1.2 | 700 | 0.02em |

### 6. Hierarquia visual
- Display em caixa normal, peso 700
- Rótulos em mono maiúsculo dentro de etiquetas
- Seções numeradas em blocos de cor

### 7. Espaçamentos
Base de 8px. Escala: 8px, 12px, 16px, 24px, 32px, 48px, 64px, 96px.

### 8. Sistema de grid
12 colunas, gutter de 16px, largura máxima de 1200px.
- Blocos de cor de largura total alternando yellow, white e pink
- Cards em grid de 3 com gutter de 16 px
- Elementos podem sair do alinhamento por 8 px de propósito

### 9. Componentes
- **Botão**: Fundo blue, texto branco, borda 3 px ink, sombra hard, 56 px de altura. Estados: hover desloca 2 px para cima; pressionado desloca a sombra para 0 e o botão 6 px; foco com contorno pink de 3 px.
- **Card**: Fundo white, borda 3 px, sombra hard, cabeçalho com faixa yellow e borda inferior 3 px.
- **Etiqueta**: Fundo pink ou yellow, texto em mono 700, borda 2 px, levemente rotacionada.
- **Input**: Fundo white, borda 3 px, sem raio, 52 px de altura. Estados: foco com sombra hard-sm blue.
- **Marquee**: Faixa preta com texto amarelo rolando na horizontal, pausada com movimento reduzido.

### 10. Bordas e sombras
Raios: `none` 0px, `pill` 999px.
Sombras:
- `hard`: `6px 6px 0 #000000`
- `hard-sm`: `3px 3px 0 #000000`

### 11. Animações
Durações: `press` 80ms, `base` 160ms. Curva: `steps(2, end)`.
- Movimento em degraus (steps) para parecer mecânico
- Botões afundam ao clicar
- Com `prefers-reduced-motion: reduce`, troque animações por mudanças instantâneas.

### 12. Responsividade
- Abaixo de 768 px os cards viram uma coluna e as rotações somem
- Display cai para 52 px
- Sombras diminuem para hard-sm

### 13. Acessibilidade
- Texto branco sobre blue com 5,9:1
- Ink sobre yellow com 16,5:1; nunca texto branco sobre yellow
- Marquee com pausa e aria-hidden, conteúdo repetido em texto estático

### 14. Restrições visuais
- Sombras desfocadas
- Gradientes ou vidro
- Mais de três cores de destaque na mesma tela
- Texto branco em amarelo ou rosa

### 15. Instruções de implementação
- Classe utilitária .brut com border: 3px solid var(--color-ink) e box-shadow: var(--shadow-hard)
- Animação de clique com transform: translate(6px, 6px) e box-shadow: none
- Declare os tokens como variáveis CSS (`--color-*`, `--font-*`, `--text-*`, `--space-*`, `--radius-*`, `--shadow-*`) e use só elas.
