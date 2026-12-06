# PROMPT.md — Interactive Particle Object

> Gerado de `tokens.json` e `guide.json` pelo DesignVault (versão 1.0.0). Edite as fontes, não este arquivo.

## Prompt resumido
Use o estilo "Interactive Particle Object": Cor chapada e quente de ponta a ponta, e no meio dela um objeto vivo feito de pontos creme e azul-elétrico que respira, foge do cursor e se reorganiza em formas que explicam o produto. Cores: fundo dominante #FF6A3D, pontos e cartões #FFF4E6, pontos de destaque e plano em destaque #2340FF, texto e botões #1A0F0A, texto secundário #4A2414. Fontes: Space Grotesk em tudo. Raio principal 24px, espaçamento em múltiplos de 8px. Regras: Uma cor de campo domina a página inteira; O objeto 3D é a única ilustração; Cada capítulo corresponde a uma forma. Evite: Mais de 10 mil pontos no celular; Segunda ilustração competindo com o objeto.

## Prompt completo
### 1. Contexto visual
Cor chapada e quente de ponta a ponta, e no meio dela um objeto vivo feito de pontos creme e azul-elétrico que respira, foge do cursor e se reorganiza em formas que explicam o produto.

### 2. Objetivo do design
Transformar uma ideia abstrata (dinheiro, dados, rede) em algo que a pessoa pode tocar.

### 3. Princípios de composição
- Uma cor de campo domina a página inteira
- O objeto 3D é a única ilustração
- Cada capítulo corresponde a uma forma
- Texto preto direto sobre o campo

### 4. Paleta de cores
| Token | Papel | Valor |
|---|---|---|
| `--color-field` | Fundo dominante | #FF6A3D |
| `--color-cream` | Pontos e cartões | #FFF4E6 |
| `--color-electric` | Pontos de destaque e plano em destaque | #2340FF |
| `--color-ink` | Texto e botões | #1A0F0A |
| `--color-ink-2` | Texto secundário | #4A2414 |

### 5. Tipografia e tamanhos
- Display: **Space Grotesk**
- Texto: **Space Grotesk**
- Carregar de: https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;700&display=swap

| Nível | Tamanho | Altura de linha | Peso | Tracking |
|---|---|---|---|---|
| display | 112px | 1 | 700 | -0.04em |
| h2 | 64px | 1 | 700 | -0.04em |
| body | 19px | 1.5 | 400 | 0 |
| small | 14px | 1.4 | 500 | 0 |

### 6. Hierarquia visual
- Título display enorme à esquerda
- Etiquetas creme acima dos títulos de capítulo
- Plano em destaque em electric

### 7. Espaçamentos
Base de 8px. Escala: 8px, 16px, 24px, 32px, 56px, 80px, 104px.

### 8. Sistema de grid
12 colunas, gutter de 16px, largura máxima de 1180px.
- Canvas fixo à direita no desktop e no topo no mobile
- Capítulos de 100svh rolam por cima
- Página final em cartão creme com cantos de 32 px

### 9. Componentes
- **Objeto de partículas**: Points com ShaderMaterial; atributos de posição para cada forma; mistura por uniforme.
- **Etiqueta**: Pílula creme com texto ink 14 px.
- **Botão**: Pílula ink com texto creme, 50 px. Estados: foco com anel electric.
- **Card de plano**: Borda 1,5 px, raio card, preço grande; destaque em electric com texto branco.
- **Dúvida**: details/summary com fio entre itens e alvo de 44 px.

### 10. Bordas e sombras
Raios: `card` 24px, `page` 32px, `pill` 999px.
Sombras:
- `none`: `none`

### 11. Animações
Durações: `morph` lerp 0.05, `spin` 0.0025 rad/quadro. Curva: `linear`.
- Esfera gira devagar e respira
- Mudança de forma suave pela rolagem
- Pontos se afastam do cursor num raio de 1,1 unidade
- Com `prefers-reduced-motion: reduce`, troque animações por mudanças instantâneas.

### 12. Responsividade
- No mobile, 60% das partículas e canvas com 58% da altura
- Texto ganha fundo do campo para ler por cima dos pontos

### 13. Acessibilidade
- Sem animação de respiração e giro com movimento reduzido
- Canvas com aria-label; conteúdo todo em HTML

### 14. Restrições visuais
- Mais de 10 mil pontos no celular
- Segunda ilustração competindo com o objeto

### 15. Instruções de implementação
- Three.js r128 via CDN com ShaderMaterial próprio
- Este template não usa o theme.css: cores no bloco MARCA do HTML
- Declare os tokens como variáveis CSS (`--color-*`, `--font-*`, `--text-*`, `--space-*`, `--radius-*`, `--shadow-*`) e use só elas.

## Build from scratch
Crie uma aplicação nova usando o estilo visual "Interactive Particle Object" descrito abaixo.

Aplicação: [descreva o que ela faz, para quem e as funcionalidades principais]
Stack: [ex.: Next.js + Tailwind CSS, ou deixe o agente recomendar]

Antes de escrever telas, crie um theme.css com os tokens abaixo e um DESIGN.md com este conteúdo na raiz do projeto. Depois construa as páginas usando só esses tokens.

### 1. Contexto visual
Cor chapada e quente de ponta a ponta, e no meio dela um objeto vivo feito de pontos creme e azul-elétrico que respira, foge do cursor e se reorganiza em formas que explicam o produto.

### 2. Objetivo do design
Transformar uma ideia abstrata (dinheiro, dados, rede) em algo que a pessoa pode tocar.

### 3. Princípios de composição
- Uma cor de campo domina a página inteira
- O objeto 3D é a única ilustração
- Cada capítulo corresponde a uma forma
- Texto preto direto sobre o campo

### 4. Paleta de cores
| Token | Papel | Valor |
|---|---|---|
| `--color-field` | Fundo dominante | #FF6A3D |
| `--color-cream` | Pontos e cartões | #FFF4E6 |
| `--color-electric` | Pontos de destaque e plano em destaque | #2340FF |
| `--color-ink` | Texto e botões | #1A0F0A |
| `--color-ink-2` | Texto secundário | #4A2414 |

### 5. Tipografia e tamanhos
- Display: **Space Grotesk**
- Texto: **Space Grotesk**
- Carregar de: https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;700&display=swap

| Nível | Tamanho | Altura de linha | Peso | Tracking |
|---|---|---|---|---|
| display | 112px | 1 | 700 | -0.04em |
| h2 | 64px | 1 | 700 | -0.04em |
| body | 19px | 1.5 | 400 | 0 |
| small | 14px | 1.4 | 500 | 0 |

### 6. Hierarquia visual
- Título display enorme à esquerda
- Etiquetas creme acima dos títulos de capítulo
- Plano em destaque em electric

### 7. Espaçamentos
Base de 8px. Escala: 8px, 16px, 24px, 32px, 56px, 80px, 104px.

### 8. Sistema de grid
12 colunas, gutter de 16px, largura máxima de 1180px.
- Canvas fixo à direita no desktop e no topo no mobile
- Capítulos de 100svh rolam por cima
- Página final em cartão creme com cantos de 32 px

### 9. Componentes
- **Objeto de partículas**: Points com ShaderMaterial; atributos de posição para cada forma; mistura por uniforme.
- **Etiqueta**: Pílula creme com texto ink 14 px.
- **Botão**: Pílula ink com texto creme, 50 px. Estados: foco com anel electric.
- **Card de plano**: Borda 1,5 px, raio card, preço grande; destaque em electric com texto branco.
- **Dúvida**: details/summary com fio entre itens e alvo de 44 px.

### 10. Bordas e sombras
Raios: `card` 24px, `page` 32px, `pill` 999px.
Sombras:
- `none`: `none`

### 11. Animações
Durações: `morph` lerp 0.05, `spin` 0.0025 rad/quadro. Curva: `linear`.
- Esfera gira devagar e respira
- Mudança de forma suave pela rolagem
- Pontos se afastam do cursor num raio de 1,1 unidade
- Com `prefers-reduced-motion: reduce`, troque animações por mudanças instantâneas.

### 12. Responsividade
- No mobile, 60% das partículas e canvas com 58% da altura
- Texto ganha fundo do campo para ler por cima dos pontos

### 13. Acessibilidade
- Sem animação de respiração e giro com movimento reduzido
- Canvas com aria-label; conteúdo todo em HTML

### 14. Restrições visuais
- Mais de 10 mil pontos no celular
- Segunda ilustração competindo com o objeto

### 15. Instruções de implementação
- Three.js r128 via CDN com ShaderMaterial próprio
- Este template não usa o theme.css: cores no bloco MARCA do HTML
- Declare os tokens como variáveis CSS (`--color-*`, `--font-*`, `--text-*`, `--space-*`, `--radius-*`, `--shadow-*`) e use só elas.

## Restyle existing project
Aplique o estilo visual "Interactive Particle Object" a este projeto existente **sem alterar funcionalidades, rotas, dados, textos ou regras de negócio**.

Passos:
1. Leia a estrutura atual (componentes, estilos globais, tema) antes de mudar qualquer coisa.
2. Crie um theme.css com os tokens abaixo e troque cores, fontes, raios e sombras avulsos por essas variáveis.
3. Ajuste os componentes existentes para seguir as regras da seção 9, sem renomear props nem mudar comportamento.
4. Confira desktop e mobile (390 px), navegação por teclado e contraste.
5. Liste no fim o que foi alterado e o que ficou fora por depender de mudança funcional.

### 1. Contexto visual
Cor chapada e quente de ponta a ponta, e no meio dela um objeto vivo feito de pontos creme e azul-elétrico que respira, foge do cursor e se reorganiza em formas que explicam o produto.

### 2. Objetivo do design
Transformar uma ideia abstrata (dinheiro, dados, rede) em algo que a pessoa pode tocar.

### 3. Princípios de composição
- Uma cor de campo domina a página inteira
- O objeto 3D é a única ilustração
- Cada capítulo corresponde a uma forma
- Texto preto direto sobre o campo

### 4. Paleta de cores
| Token | Papel | Valor |
|---|---|---|
| `--color-field` | Fundo dominante | #FF6A3D |
| `--color-cream` | Pontos e cartões | #FFF4E6 |
| `--color-electric` | Pontos de destaque e plano em destaque | #2340FF |
| `--color-ink` | Texto e botões | #1A0F0A |
| `--color-ink-2` | Texto secundário | #4A2414 |

### 5. Tipografia e tamanhos
- Display: **Space Grotesk**
- Texto: **Space Grotesk**
- Carregar de: https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;700&display=swap

| Nível | Tamanho | Altura de linha | Peso | Tracking |
|---|---|---|---|---|
| display | 112px | 1 | 700 | -0.04em |
| h2 | 64px | 1 | 700 | -0.04em |
| body | 19px | 1.5 | 400 | 0 |
| small | 14px | 1.4 | 500 | 0 |

### 6. Hierarquia visual
- Título display enorme à esquerda
- Etiquetas creme acima dos títulos de capítulo
- Plano em destaque em electric

### 7. Espaçamentos
Base de 8px. Escala: 8px, 16px, 24px, 32px, 56px, 80px, 104px.

### 8. Sistema de grid
12 colunas, gutter de 16px, largura máxima de 1180px.
- Canvas fixo à direita no desktop e no topo no mobile
- Capítulos de 100svh rolam por cima
- Página final em cartão creme com cantos de 32 px

### 9. Componentes
- **Objeto de partículas**: Points com ShaderMaterial; atributos de posição para cada forma; mistura por uniforme.
- **Etiqueta**: Pílula creme com texto ink 14 px.
- **Botão**: Pílula ink com texto creme, 50 px. Estados: foco com anel electric.
- **Card de plano**: Borda 1,5 px, raio card, preço grande; destaque em electric com texto branco.
- **Dúvida**: details/summary com fio entre itens e alvo de 44 px.

### 10. Bordas e sombras
Raios: `card` 24px, `page` 32px, `pill` 999px.
Sombras:
- `none`: `none`

### 11. Animações
Durações: `morph` lerp 0.05, `spin` 0.0025 rad/quadro. Curva: `linear`.
- Esfera gira devagar e respira
- Mudança de forma suave pela rolagem
- Pontos se afastam do cursor num raio de 1,1 unidade
- Com `prefers-reduced-motion: reduce`, troque animações por mudanças instantâneas.

### 12. Responsividade
- No mobile, 60% das partículas e canvas com 58% da altura
- Texto ganha fundo do campo para ler por cima dos pontos

### 13. Acessibilidade
- Sem animação de respiração e giro com movimento reduzido
- Canvas com aria-label; conteúdo todo em HTML

### 14. Restrições visuais
- Mais de 10 mil pontos no celular
- Segunda ilustração competindo com o objeto

### 15. Instruções de implementação
- Three.js r128 via CDN com ShaderMaterial próprio
- Este template não usa o theme.css: cores no bloco MARCA do HTML
- Declare os tokens como variáveis CSS (`--color-*`, `--font-*`, `--text-*`, `--space-*`, `--radius-*`, `--shadow-*`) e use só elas.
