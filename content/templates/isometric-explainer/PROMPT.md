# PROMPT.md — Isometric Explainer

> Gerado de `tokens.json` e `guide.json` pelo DesignVault (versão 1.0.0). Edite as fontes, não este arquivo.

## Prompt resumido
Use o estilo "Isometric Explainer": Uma maquete técnica sobre mesa verde-petróleo: central, postes, rua e casas em isometria, com luz verde-limão correndo pelo cabo. Cores: campo dominante #0B4D4A, faixa escura #06302E, sinal e ação #D7F25A, técnico e alertas #FF7A59, fundo claro #F4F1EA, texto #0F2321. Fontes: Outfit em tudo. Raio principal 24px, espaçamento em múltiplos de 8px. Regras: Cada passo do texto corresponde a uma parte da cena; O resto da cena escurece quando um passo está ativo; Limão só para sinal e ação; coral só para o técnico. Evite: Cena cheia de detalhes que não explicam nada; Usar o limão em texto sobre fundo claro.

## Prompt completo
### 1. Contexto visual
Uma maquete técnica sobre mesa verde-petróleo: central, postes, rua e casas em isometria, com luz verde-limão correndo pelo cabo. Explica o serviço sem jargão.

### 2. Objetivo do design
Mostrar como o serviço chega até o cliente, passo a passo, e levar à consulta ou contratação.

### 3. Princípios de composição
- Cada passo do texto corresponde a uma parte da cena
- O resto da cena escurece quando um passo está ativo
- Limão só para sinal e ação; coral só para o técnico
- Cena desenhada por código, fácil de trocar

### 4. Paleta de cores
| Token | Papel | Valor |
|---|---|---|
| `--color-petrol` | Campo dominante | #0B4D4A |
| `--color-petrol-deep` | Faixa escura | #06302E |
| `--color-signal` | Sinal e ação | #D7F25A |
| `--color-coral` | Técnico e alertas | #FF7A59 |
| `--color-cream` | Fundo claro | #F4F1EA |
| `--color-ink` | Texto | #0F2321 |
| `--color-ink-2` | Texto secundário | #4B5F5C |

### 5. Tipografia e tamanhos
- Display: **Outfit**
- Texto: **Outfit**
- Carregar de: https://fonts.googleapis.com/css2?family=Outfit:wght@400;500;600;700&display=swap

| Nível | Tamanho | Altura de linha | Peso | Tracking |
|---|---|---|---|---|
| display | 68px | 1.05 | 600 | -0.03em |
| h2 | 52px | 1.05 | 600 | -0.03em |
| body | 17px | 1.55 | 400 | 0 |
| small | 15px | 1.45 | 500 | 0 |

### 6. Hierarquia visual
- Promessa principal em display
- Lista de passos numerados
- Planos com velocidade em número grande

### 7. Espaçamentos
Base de 8px. Escala: 8px, 12px, 16px, 24px, 32px, 56px, 80px, 104px.

### 8. Sistema de grid
12 colunas, gutter de 24px, largura máxima de 1240px.
- Hero em duas colunas: passos à esquerda, maquete à direita
- No mobile, maquete primeiro
- Seções claras abaixo com planos e dúvidas

### 9. Componentes
- **Caixa isométrica**: Função que desenha topo, lado esquerdo e lado direito em tons do mesmo matiz.
- **Passo**: Botão com número em círculo, título e descrição que abre quando ativo. Estados: aria-pressed; ativo com fundo translúcido e número em signal.
- **Pulso**: Traço tracejado em signal com stroke-dashoffset animado.
- **Card de plano**: Raio card, velocidade em 52 px, preço sem quebra; destaque em petrol.
- **Consulta de CEP**: Input com máscara e botão que monta a mensagem do WhatsApp.

### 10. Bordas e sombras
Raios: `card` 24px, `control` 14px, `pill` 999px.
Sombras:
- `glow`: `0 0 10px #D7F25A66`

### 11. Animações
Durações: `pulse` 1.6s, `step` 4.2s. Curva: `ease-in-out`.
- Passos trocam sozinhos a cada 4,2 s até a pessoa clicar
- Pulso corre no cabo em loop de 1,6 s
- Com `prefers-reduced-motion: reduce`, troque animações por mudanças instantâneas.

### 12. Responsividade
- Abaixo de 820 px a maquete vai para o topo
- Passos continuam clicáveis com 44 px de altura

### 13. Acessibilidade
- Cena com role=img e título
- Sem troca automática e sem pulso com movimento reduzido
- Passos são botões com aria-pressed

### 14. Restrições visuais
- Cena cheia de detalhes que não explicam nada
- Usar o limão em texto sobre fundo claro

### 15. Instruções de implementação
- SVG gerado por funções iso(x, y, z) e caixa(); nenhum asset externo
- Este template não usa o theme.css: cores no bloco MARCA do HTML
- Declare os tokens como variáveis CSS (`--color-*`, `--font-*`, `--text-*`, `--space-*`, `--radius-*`, `--shadow-*`) e use só elas.

## Build from scratch
Crie uma aplicação nova usando o estilo visual "Isometric Explainer" descrito abaixo.

Aplicação: [descreva o que ela faz, para quem e as funcionalidades principais]
Stack: [ex.: Next.js + Tailwind CSS, ou deixe o agente recomendar]

Antes de escrever telas, crie um theme.css com os tokens abaixo e um DESIGN.md com este conteúdo na raiz do projeto. Depois construa as páginas usando só esses tokens.

### 1. Contexto visual
Uma maquete técnica sobre mesa verde-petróleo: central, postes, rua e casas em isometria, com luz verde-limão correndo pelo cabo. Explica o serviço sem jargão.

### 2. Objetivo do design
Mostrar como o serviço chega até o cliente, passo a passo, e levar à consulta ou contratação.

### 3. Princípios de composição
- Cada passo do texto corresponde a uma parte da cena
- O resto da cena escurece quando um passo está ativo
- Limão só para sinal e ação; coral só para o técnico
- Cena desenhada por código, fácil de trocar

### 4. Paleta de cores
| Token | Papel | Valor |
|---|---|---|
| `--color-petrol` | Campo dominante | #0B4D4A |
| `--color-petrol-deep` | Faixa escura | #06302E |
| `--color-signal` | Sinal e ação | #D7F25A |
| `--color-coral` | Técnico e alertas | #FF7A59 |
| `--color-cream` | Fundo claro | #F4F1EA |
| `--color-ink` | Texto | #0F2321 |
| `--color-ink-2` | Texto secundário | #4B5F5C |

### 5. Tipografia e tamanhos
- Display: **Outfit**
- Texto: **Outfit**
- Carregar de: https://fonts.googleapis.com/css2?family=Outfit:wght@400;500;600;700&display=swap

| Nível | Tamanho | Altura de linha | Peso | Tracking |
|---|---|---|---|---|
| display | 68px | 1.05 | 600 | -0.03em |
| h2 | 52px | 1.05 | 600 | -0.03em |
| body | 17px | 1.55 | 400 | 0 |
| small | 15px | 1.45 | 500 | 0 |

### 6. Hierarquia visual
- Promessa principal em display
- Lista de passos numerados
- Planos com velocidade em número grande

### 7. Espaçamentos
Base de 8px. Escala: 8px, 12px, 16px, 24px, 32px, 56px, 80px, 104px.

### 8. Sistema de grid
12 colunas, gutter de 24px, largura máxima de 1240px.
- Hero em duas colunas: passos à esquerda, maquete à direita
- No mobile, maquete primeiro
- Seções claras abaixo com planos e dúvidas

### 9. Componentes
- **Caixa isométrica**: Função que desenha topo, lado esquerdo e lado direito em tons do mesmo matiz.
- **Passo**: Botão com número em círculo, título e descrição que abre quando ativo. Estados: aria-pressed; ativo com fundo translúcido e número em signal.
- **Pulso**: Traço tracejado em signal com stroke-dashoffset animado.
- **Card de plano**: Raio card, velocidade em 52 px, preço sem quebra; destaque em petrol.
- **Consulta de CEP**: Input com máscara e botão que monta a mensagem do WhatsApp.

### 10. Bordas e sombras
Raios: `card` 24px, `control` 14px, `pill` 999px.
Sombras:
- `glow`: `0 0 10px #D7F25A66`

### 11. Animações
Durações: `pulse` 1.6s, `step` 4.2s. Curva: `ease-in-out`.
- Passos trocam sozinhos a cada 4,2 s até a pessoa clicar
- Pulso corre no cabo em loop de 1,6 s
- Com `prefers-reduced-motion: reduce`, troque animações por mudanças instantâneas.

### 12. Responsividade
- Abaixo de 820 px a maquete vai para o topo
- Passos continuam clicáveis com 44 px de altura

### 13. Acessibilidade
- Cena com role=img e título
- Sem troca automática e sem pulso com movimento reduzido
- Passos são botões com aria-pressed

### 14. Restrições visuais
- Cena cheia de detalhes que não explicam nada
- Usar o limão em texto sobre fundo claro

### 15. Instruções de implementação
- SVG gerado por funções iso(x, y, z) e caixa(); nenhum asset externo
- Este template não usa o theme.css: cores no bloco MARCA do HTML
- Declare os tokens como variáveis CSS (`--color-*`, `--font-*`, `--text-*`, `--space-*`, `--radius-*`, `--shadow-*`) e use só elas.

## Restyle existing project
Aplique o estilo visual "Isometric Explainer" a este projeto existente **sem alterar funcionalidades, rotas, dados, textos ou regras de negócio**.

Passos:
1. Leia a estrutura atual (componentes, estilos globais, tema) antes de mudar qualquer coisa.
2. Crie um theme.css com os tokens abaixo e troque cores, fontes, raios e sombras avulsos por essas variáveis.
3. Ajuste os componentes existentes para seguir as regras da seção 9, sem renomear props nem mudar comportamento.
4. Confira desktop e mobile (390 px), navegação por teclado e contraste.
5. Liste no fim o que foi alterado e o que ficou fora por depender de mudança funcional.

### 1. Contexto visual
Uma maquete técnica sobre mesa verde-petróleo: central, postes, rua e casas em isometria, com luz verde-limão correndo pelo cabo. Explica o serviço sem jargão.

### 2. Objetivo do design
Mostrar como o serviço chega até o cliente, passo a passo, e levar à consulta ou contratação.

### 3. Princípios de composição
- Cada passo do texto corresponde a uma parte da cena
- O resto da cena escurece quando um passo está ativo
- Limão só para sinal e ação; coral só para o técnico
- Cena desenhada por código, fácil de trocar

### 4. Paleta de cores
| Token | Papel | Valor |
|---|---|---|
| `--color-petrol` | Campo dominante | #0B4D4A |
| `--color-petrol-deep` | Faixa escura | #06302E |
| `--color-signal` | Sinal e ação | #D7F25A |
| `--color-coral` | Técnico e alertas | #FF7A59 |
| `--color-cream` | Fundo claro | #F4F1EA |
| `--color-ink` | Texto | #0F2321 |
| `--color-ink-2` | Texto secundário | #4B5F5C |

### 5. Tipografia e tamanhos
- Display: **Outfit**
- Texto: **Outfit**
- Carregar de: https://fonts.googleapis.com/css2?family=Outfit:wght@400;500;600;700&display=swap

| Nível | Tamanho | Altura de linha | Peso | Tracking |
|---|---|---|---|---|
| display | 68px | 1.05 | 600 | -0.03em |
| h2 | 52px | 1.05 | 600 | -0.03em |
| body | 17px | 1.55 | 400 | 0 |
| small | 15px | 1.45 | 500 | 0 |

### 6. Hierarquia visual
- Promessa principal em display
- Lista de passos numerados
- Planos com velocidade em número grande

### 7. Espaçamentos
Base de 8px. Escala: 8px, 12px, 16px, 24px, 32px, 56px, 80px, 104px.

### 8. Sistema de grid
12 colunas, gutter de 24px, largura máxima de 1240px.
- Hero em duas colunas: passos à esquerda, maquete à direita
- No mobile, maquete primeiro
- Seções claras abaixo com planos e dúvidas

### 9. Componentes
- **Caixa isométrica**: Função que desenha topo, lado esquerdo e lado direito em tons do mesmo matiz.
- **Passo**: Botão com número em círculo, título e descrição que abre quando ativo. Estados: aria-pressed; ativo com fundo translúcido e número em signal.
- **Pulso**: Traço tracejado em signal com stroke-dashoffset animado.
- **Card de plano**: Raio card, velocidade em 52 px, preço sem quebra; destaque em petrol.
- **Consulta de CEP**: Input com máscara e botão que monta a mensagem do WhatsApp.

### 10. Bordas e sombras
Raios: `card` 24px, `control` 14px, `pill` 999px.
Sombras:
- `glow`: `0 0 10px #D7F25A66`

### 11. Animações
Durações: `pulse` 1.6s, `step` 4.2s. Curva: `ease-in-out`.
- Passos trocam sozinhos a cada 4,2 s até a pessoa clicar
- Pulso corre no cabo em loop de 1,6 s
- Com `prefers-reduced-motion: reduce`, troque animações por mudanças instantâneas.

### 12. Responsividade
- Abaixo de 820 px a maquete vai para o topo
- Passos continuam clicáveis com 44 px de altura

### 13. Acessibilidade
- Cena com role=img e título
- Sem troca automática e sem pulso com movimento reduzido
- Passos são botões com aria-pressed

### 14. Restrições visuais
- Cena cheia de detalhes que não explicam nada
- Usar o limão em texto sobre fundo claro

### 15. Instruções de implementação
- SVG gerado por funções iso(x, y, z) e caixa(); nenhum asset externo
- Este template não usa o theme.css: cores no bloco MARCA do HTML
- Declare os tokens como variáveis CSS (`--color-*`, `--font-*`, `--text-*`, `--space-*`, `--radius-*`, `--shadow-*`) e use só elas.
