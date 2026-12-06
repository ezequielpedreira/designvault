# PROMPT.md — Developer Dashboard

> Gerado de `tokens.json` e `guide.json` pelo DesignVault (versão 1.0.0). Edite as fontes, não este arquivo.

## Prompt resumido
Use o estilo "Developer Dashboard": Uma sala de operações às 3 da manhã: fundo quase preto esverdeado, painéis delimitados por fios, texto em mono, verde de sistema saudável e âmbar e vermelho só quando algo pede atenção. Cores: fundo #0A0F0D, painel #111916, bordas #1F2B26, texto #D7E2DC, texto secundário #7F9188, ok e ação #3EE08F. Fontes: IBM Plex Mono nos títulos e IBM Plex Sans no texto. Raio principal 4px, espaçamento em múltiplos de 4px. Regras: Cor = status: verde OK, âmbar atenção, vermelho erro, ciano informação; Mono para dados, sans só para frases; Painéis encaixados sem espaço sobrando, como um tmux. Evite: Cantos muito arredondados; Ilustrações.

## Prompt completo
### 1. Contexto visual
Uma sala de operações às 3 da manhã: fundo quase preto esverdeado, painéis delimitados por fios, texto em mono, verde de sistema saudável e âmbar e vermelho só quando algo pede atenção.

### 2. Objetivo do design
Mostrar o estado de um sistema de relance e deixar a investigação (logs, métricas) a um clique.

### 3. Princípios de composição
- Cor = status: verde OK, âmbar atenção, vermelho erro, ciano informação
- Mono para dados, sans só para frases
- Painéis encaixados sem espaço sobrando, como um tmux
- Prompt $ e cursor piscando como assinatura

### 4. Paleta de cores
| Token | Papel | Valor |
|---|---|---|
| `--color-bg` | Fundo | #0A0F0D |
| `--color-panel` | Painel | #111916 |
| `--color-border` | Bordas | #1F2B26 |
| `--color-text` | Texto | #D7E2DC |
| `--color-muted` | Texto secundário | #7F9188 |
| `--color-green` | OK e ação | #3EE08F |
| `--color-amber` | Atenção | #FFB547 |
| `--color-red` | Erro | #FF5A5F |
| `--color-cyan` | Informação | #4CC9F0 |

### 5. Tipografia e tamanhos
- Display: **IBM Plex Mono**
- Texto: **IBM Plex Sans**
- Mono: **IBM Plex Mono**
- Carregar de: https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500;600&family=IBM+Plex+Sans:wght@400;500;600&display=swap

| Nível | Tamanho | Altura de linha | Peso | Tracking |
|---|---|---|---|---|
| display | 44px | 1.1 | 600 | -0.02em |
| h1 | 28px | 1.2 | 600 | 0 |
| h2 | 16px | 1.3 | 600 | 0 |
| body | 14px | 1.55 | 400 | 0 |
| code | 13px | 1.6 | 400 | 0 |

### 6. Hierarquia visual
- Status geral no topo em display
- Métricas em painéis com título h2 em maiúsculas mono
- Logs no rodapé em code

### 7. Espaçamentos
Base de 4px. Escala: 4px, 8px, 12px, 16px, 20px, 24px, 32px, 48px.

### 8. Sistema de grid
12 colunas, gutter de 12px, largura máxima de 1440px.
- Grid de 12 colunas, gutter de 12 px, sem margens grandes
- Barra superior de 44 px com ambiente e versão
- Painel de logs ocupa a largura total

### 9. Componentes
- **Painel**: Fundo panel, borda 1 px border, raio panel, cabeçalho de 32 px com título e ação. Estados: painel com alerta ganha borda amber ou red.
- **Badge de status**: Ponto de 8 px + texto em code; cor do status. Estados: erro pisca uma vez ao surgir.
- **Botão**: Texto mono em green com borda 1 px green e fundo transparente, 32 px. Estados: hover preenche com green a 12%; foco com glow.
- **Log**: Linhas em code com timestamp muted, nível colorido e mensagem text.
- **Gráfico**: Linha de 1,5 px green, grade de pontos em border, eixo em code muted.

### 10. Bordas e sombras
Raios: `control` 4px, `panel` 6px.
Sombras:
- `none`: `none`
- `glow`: `0 0 0 1px #3EE08F33, 0 0 16px #3EE08F1f`

### 11. Animações
Durações: `blink` 1000ms, `fast` 100ms. Curva: `linear`.
- Cursor de bloco pisca a cada 1 s
- Valores atualizam sem animação, só troca de número
- Com `prefers-reduced-motion: reduce`, troque animações por mudanças instantâneas.

### 12. Responsividade
- Abaixo de 1024 px os painéis empilham em 6 colunas
- Logs com rolagem horizontal
- Abaixo de 560 px a barra superior esconde o ambiente

### 13. Acessibilidade
- Status sempre com texto além da cor
- Muted sobre panel com 5,3:1
- Cursor piscante desligado com movimento reduzido

### 14. Restrições visuais
- Cantos muito arredondados
- Ilustrações
- Fundo preto puro com verde puro #00FF00
- Cor de status sem rótulo

### 15. Instruções de implementação
- Use font-feature-settings: 'zero' para zero cortado
- Logs com white-space: pre e overflow-x: auto
- Declare os tokens como variáveis CSS (`--color-*`, `--font-*`, `--text-*`, `--space-*`, `--radius-*`, `--shadow-*`) e use só elas.

## Build from scratch
Crie uma aplicação nova usando o estilo visual "Developer Dashboard" descrito abaixo.

Aplicação: [descreva o que ela faz, para quem e as funcionalidades principais]
Stack: [ex.: Next.js + Tailwind CSS, ou deixe o agente recomendar]

Antes de escrever telas, crie um theme.css com os tokens abaixo e um DESIGN.md com este conteúdo na raiz do projeto. Depois construa as páginas usando só esses tokens.

### 1. Contexto visual
Uma sala de operações às 3 da manhã: fundo quase preto esverdeado, painéis delimitados por fios, texto em mono, verde de sistema saudável e âmbar e vermelho só quando algo pede atenção.

### 2. Objetivo do design
Mostrar o estado de um sistema de relance e deixar a investigação (logs, métricas) a um clique.

### 3. Princípios de composição
- Cor = status: verde OK, âmbar atenção, vermelho erro, ciano informação
- Mono para dados, sans só para frases
- Painéis encaixados sem espaço sobrando, como um tmux
- Prompt $ e cursor piscando como assinatura

### 4. Paleta de cores
| Token | Papel | Valor |
|---|---|---|
| `--color-bg` | Fundo | #0A0F0D |
| `--color-panel` | Painel | #111916 |
| `--color-border` | Bordas | #1F2B26 |
| `--color-text` | Texto | #D7E2DC |
| `--color-muted` | Texto secundário | #7F9188 |
| `--color-green` | OK e ação | #3EE08F |
| `--color-amber` | Atenção | #FFB547 |
| `--color-red` | Erro | #FF5A5F |
| `--color-cyan` | Informação | #4CC9F0 |

### 5. Tipografia e tamanhos
- Display: **IBM Plex Mono**
- Texto: **IBM Plex Sans**
- Mono: **IBM Plex Mono**
- Carregar de: https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500;600&family=IBM+Plex+Sans:wght@400;500;600&display=swap

| Nível | Tamanho | Altura de linha | Peso | Tracking |
|---|---|---|---|---|
| display | 44px | 1.1 | 600 | -0.02em |
| h1 | 28px | 1.2 | 600 | 0 |
| h2 | 16px | 1.3 | 600 | 0 |
| body | 14px | 1.55 | 400 | 0 |
| code | 13px | 1.6 | 400 | 0 |

### 6. Hierarquia visual
- Status geral no topo em display
- Métricas em painéis com título h2 em maiúsculas mono
- Logs no rodapé em code

### 7. Espaçamentos
Base de 4px. Escala: 4px, 8px, 12px, 16px, 20px, 24px, 32px, 48px.

### 8. Sistema de grid
12 colunas, gutter de 12px, largura máxima de 1440px.
- Grid de 12 colunas, gutter de 12 px, sem margens grandes
- Barra superior de 44 px com ambiente e versão
- Painel de logs ocupa a largura total

### 9. Componentes
- **Painel**: Fundo panel, borda 1 px border, raio panel, cabeçalho de 32 px com título e ação. Estados: painel com alerta ganha borda amber ou red.
- **Badge de status**: Ponto de 8 px + texto em code; cor do status. Estados: erro pisca uma vez ao surgir.
- **Botão**: Texto mono em green com borda 1 px green e fundo transparente, 32 px. Estados: hover preenche com green a 12%; foco com glow.
- **Log**: Linhas em code com timestamp muted, nível colorido e mensagem text.
- **Gráfico**: Linha de 1,5 px green, grade de pontos em border, eixo em code muted.

### 10. Bordas e sombras
Raios: `control` 4px, `panel` 6px.
Sombras:
- `none`: `none`
- `glow`: `0 0 0 1px #3EE08F33, 0 0 16px #3EE08F1f`

### 11. Animações
Durações: `blink` 1000ms, `fast` 100ms. Curva: `linear`.
- Cursor de bloco pisca a cada 1 s
- Valores atualizam sem animação, só troca de número
- Com `prefers-reduced-motion: reduce`, troque animações por mudanças instantâneas.

### 12. Responsividade
- Abaixo de 1024 px os painéis empilham em 6 colunas
- Logs com rolagem horizontal
- Abaixo de 560 px a barra superior esconde o ambiente

### 13. Acessibilidade
- Status sempre com texto além da cor
- Muted sobre panel com 5,3:1
- Cursor piscante desligado com movimento reduzido

### 14. Restrições visuais
- Cantos muito arredondados
- Ilustrações
- Fundo preto puro com verde puro #00FF00
- Cor de status sem rótulo

### 15. Instruções de implementação
- Use font-feature-settings: 'zero' para zero cortado
- Logs com white-space: pre e overflow-x: auto
- Declare os tokens como variáveis CSS (`--color-*`, `--font-*`, `--text-*`, `--space-*`, `--radius-*`, `--shadow-*`) e use só elas.

## Restyle existing project
Aplique o estilo visual "Developer Dashboard" a este projeto existente **sem alterar funcionalidades, rotas, dados, textos ou regras de negócio**.

Passos:
1. Leia a estrutura atual (componentes, estilos globais, tema) antes de mudar qualquer coisa.
2. Crie um theme.css com os tokens abaixo e troque cores, fontes, raios e sombras avulsos por essas variáveis.
3. Ajuste os componentes existentes para seguir as regras da seção 9, sem renomear props nem mudar comportamento.
4. Confira desktop e mobile (390 px), navegação por teclado e contraste.
5. Liste no fim o que foi alterado e o que ficou fora por depender de mudança funcional.

### 1. Contexto visual
Uma sala de operações às 3 da manhã: fundo quase preto esverdeado, painéis delimitados por fios, texto em mono, verde de sistema saudável e âmbar e vermelho só quando algo pede atenção.

### 2. Objetivo do design
Mostrar o estado de um sistema de relance e deixar a investigação (logs, métricas) a um clique.

### 3. Princípios de composição
- Cor = status: verde OK, âmbar atenção, vermelho erro, ciano informação
- Mono para dados, sans só para frases
- Painéis encaixados sem espaço sobrando, como um tmux
- Prompt $ e cursor piscando como assinatura

### 4. Paleta de cores
| Token | Papel | Valor |
|---|---|---|
| `--color-bg` | Fundo | #0A0F0D |
| `--color-panel` | Painel | #111916 |
| `--color-border` | Bordas | #1F2B26 |
| `--color-text` | Texto | #D7E2DC |
| `--color-muted` | Texto secundário | #7F9188 |
| `--color-green` | OK e ação | #3EE08F |
| `--color-amber` | Atenção | #FFB547 |
| `--color-red` | Erro | #FF5A5F |
| `--color-cyan` | Informação | #4CC9F0 |

### 5. Tipografia e tamanhos
- Display: **IBM Plex Mono**
- Texto: **IBM Plex Sans**
- Mono: **IBM Plex Mono**
- Carregar de: https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500;600&family=IBM+Plex+Sans:wght@400;500;600&display=swap

| Nível | Tamanho | Altura de linha | Peso | Tracking |
|---|---|---|---|---|
| display | 44px | 1.1 | 600 | -0.02em |
| h1 | 28px | 1.2 | 600 | 0 |
| h2 | 16px | 1.3 | 600 | 0 |
| body | 14px | 1.55 | 400 | 0 |
| code | 13px | 1.6 | 400 | 0 |

### 6. Hierarquia visual
- Status geral no topo em display
- Métricas em painéis com título h2 em maiúsculas mono
- Logs no rodapé em code

### 7. Espaçamentos
Base de 4px. Escala: 4px, 8px, 12px, 16px, 20px, 24px, 32px, 48px.

### 8. Sistema de grid
12 colunas, gutter de 12px, largura máxima de 1440px.
- Grid de 12 colunas, gutter de 12 px, sem margens grandes
- Barra superior de 44 px com ambiente e versão
- Painel de logs ocupa a largura total

### 9. Componentes
- **Painel**: Fundo panel, borda 1 px border, raio panel, cabeçalho de 32 px com título e ação. Estados: painel com alerta ganha borda amber ou red.
- **Badge de status**: Ponto de 8 px + texto em code; cor do status. Estados: erro pisca uma vez ao surgir.
- **Botão**: Texto mono em green com borda 1 px green e fundo transparente, 32 px. Estados: hover preenche com green a 12%; foco com glow.
- **Log**: Linhas em code com timestamp muted, nível colorido e mensagem text.
- **Gráfico**: Linha de 1,5 px green, grade de pontos em border, eixo em code muted.

### 10. Bordas e sombras
Raios: `control` 4px, `panel` 6px.
Sombras:
- `none`: `none`
- `glow`: `0 0 0 1px #3EE08F33, 0 0 16px #3EE08F1f`

### 11. Animações
Durações: `blink` 1000ms, `fast` 100ms. Curva: `linear`.
- Cursor de bloco pisca a cada 1 s
- Valores atualizam sem animação, só troca de número
- Com `prefers-reduced-motion: reduce`, troque animações por mudanças instantâneas.

### 12. Responsividade
- Abaixo de 1024 px os painéis empilham em 6 colunas
- Logs com rolagem horizontal
- Abaixo de 560 px a barra superior esconde o ambiente

### 13. Acessibilidade
- Status sempre com texto além da cor
- Muted sobre panel com 5,3:1
- Cursor piscante desligado com movimento reduzido

### 14. Restrições visuais
- Cantos muito arredondados
- Ilustrações
- Fundo preto puro com verde puro #00FF00
- Cor de status sem rótulo

### 15. Instruções de implementação
- Use font-feature-settings: 'zero' para zero cortado
- Logs com white-space: pre e overflow-x: auto
- Declare os tokens como variáveis CSS (`--color-*`, `--font-*`, `--text-*`, `--space-*`, `--radius-*`, `--shadow-*`) e use só elas.
