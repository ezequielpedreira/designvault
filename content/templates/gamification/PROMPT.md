# PROMPT.md — Gamification

> Gerado de `tokens.json` e `guide.json` pelo DesignVault (versão 1.0.0). Edite as fontes, não este arquivo.

## Prompt resumido
Use o estilo "Gamification": Um jogo casual à noite: fundo índigo, painéis um tom acima, moedas e XP em amarelo brilhante, fogo laranja da sequência de dias, botões gordinhos que afundam quando apertados. Cores: fundo #1B1442, painel #2A2063, painel elevado #372A80, texto #FFFFFF, texto secundário #C7BFF2, xp e recompensa #FFD23F. Fontes: Fredoka nos títulos e Nunito no texto. Raio principal 16px, espaçamento em múltiplos de 4px. Regras: Toda ação dá feedback (som opcional, brilho, número subindo); Progresso sempre visível: XP, nível, sequência; Botões principais têm profundidade (press) e afundam ao toque. Evite: Punir com animação agressiva; Usar xp amarelo em texto pequeno sobre claro.

## Prompt completo
### 1. Contexto visual
Um jogo casual à noite: fundo índigo, painéis um tom acima, moedas e XP em amarelo brilhante, fogo laranja da sequência de dias, botões gordinhos que afundam quando apertados.

### 2. Objetivo do design
Fazer a pessoa voltar todo dia: progresso visível, recompensa imediata e próximo desafio claro.

### 3. Princípios de composição
- Toda ação dá feedback (som opcional, brilho, número subindo)
- Progresso sempre visível: XP, nível, sequência
- Botões principais têm profundidade (press) e afundam ao toque
- Cores de estado fixas: verde acerto, vermelho erro, amarelo recompensa

### 4. Paleta de cores
| Token | Papel | Valor |
|---|---|---|
| `--color-bg` | Fundo | #1B1442 |
| `--color-surface` | Painel | #2A2063 |
| `--color-surface-2` | Painel elevado | #372A80 |
| `--color-ink` | Texto | #FFFFFF |
| `--color-ink-2` | Texto secundário | #C7BFF2 |
| `--color-xp` | XP e recompensa | #FFD23F |
| `--color-success` | Acerto | #3DDC97 |
| `--color-danger` | Erro e vida | #FF5470 |
| `--color-accent` | Ação | #9E8AFF |
| `--color-streak` | Sequência | #FF8C42 |
| `--color-depth` | Base 3D dos botões | #0F0A2E |

### 5. Tipografia e tamanhos
- Display: **Fredoka**
- Texto: **Nunito**
- Carregar de: https://fonts.googleapis.com/css2?family=Fredoka:wght@500;600;700&family=Nunito:wght@500;700;800&display=swap

| Nível | Tamanho | Altura de linha | Peso | Tracking |
|---|---|---|---|---|
| display | 64px | 1 | 700 | 0 |
| h1 | 36px | 1.1 | 700 | 0 |
| h2 | 22px | 1.25 | 600 | 0 |
| body | 16px | 1.5 | 700 | 0 |
| small | 13px | 1.35 | 800 | 0.03em |

### 6. Hierarquia visual
- Barra de status no topo: sequência, XP, vidas
- Desafio do dia em card grande
- Ranking e conquistas abaixo

### 7. Espaçamentos
Base de 4px. Escala: 4px, 8px, 12px, 16px, 24px, 32px, 48px, 64px.

### 8. Sistema de grid
12 colunas, gutter de 16px, largura máxima de 1120px.
- Coluna central de 640 px no app, com lateral de ranking no desktop
- Landing com mascote/objeto e contadores
- Cards com 20 px de padding e 16 px de gap

### 9. Componentes
- **Botão 3D**: Fundo accent ou success, texto bg 800 (contraste acima de 6:1), raio control, sombra press, 56 px. Estados: pressionado: translateY(4px) e sombra press-down; foco com anel 3 px xp.
- **Barra de XP**: Trilho surface-2, preenchimento xp com brilho glow-xp, número do nível em círculo.
- **Medalha**: Hexágono ou círculo com ícone, cor por raridade; bloqueada em cinza com cadeado.
- **Streak**: Ícone de chama streak + número de dias + 7 bolinhas da semana.
- **Linha de ranking**: Posição, avatar, nome, XP; o usuário destacado em surface-2 com borda accent.

### 10. Bordas e sombras
Raios: `control` 16px, `card` 22px, `pill` 999px.
Sombras:
- `press`: `0 6px 0 #0F0A2E`
- `press-down`: `0 2px 0 #0F0A2E`
- `glow-xp`: `0 0 24px #FFD23F66`

### 11. Animações
Durações: `pop` 220ms, `fill` 700ms. Curva: `cubic-bezier(.34,1.56,.64,1)`.
- Números de XP sobem com contagem e pequeno salto
- Barra enche em 700 ms com curva elástica
- Confete só ao subir de nível
- Com `prefers-reduced-motion: reduce`, troque animações por mudanças instantâneas.

### 12. Responsividade
- No mobile a barra de status fica fixa no topo e o ranking vai para uma aba
- Botões 3D com largura total

### 13. Acessibilidade
- Todo feedback visual tem texto ("+20 XP", "Resposta correta")
- Confete e saltos desligados com movimento reduzido
- Ink-2 sobre surface com 8,2:1; texto de botão sempre em bg escuro, nunca branco sobre verde

### 14. Restrições visuais
- Punir com animação agressiva
- Usar xp amarelo em texto pequeno sobre claro
- Mais de uma recompensa piscando ao mesmo tempo

### 15. Instruções de implementação
- Botão 3D com box-shadow var(--shadow-press) e :active com translateY
- Contagem de XP com requestAnimationFrame
- Declare os tokens como variáveis CSS (`--color-*`, `--font-*`, `--text-*`, `--space-*`, `--radius-*`, `--shadow-*`) e use só elas.

## Build from scratch
Crie uma aplicação nova usando o estilo visual "Gamification" descrito abaixo.

Aplicação: [descreva o que ela faz, para quem e as funcionalidades principais]
Stack: [ex.: Next.js + Tailwind CSS, ou deixe o agente recomendar]

Antes de escrever telas, crie um theme.css com os tokens abaixo e um DESIGN.md com este conteúdo na raiz do projeto. Depois construa as páginas usando só esses tokens.

### 1. Contexto visual
Um jogo casual à noite: fundo índigo, painéis um tom acima, moedas e XP em amarelo brilhante, fogo laranja da sequência de dias, botões gordinhos que afundam quando apertados.

### 2. Objetivo do design
Fazer a pessoa voltar todo dia: progresso visível, recompensa imediata e próximo desafio claro.

### 3. Princípios de composição
- Toda ação dá feedback (som opcional, brilho, número subindo)
- Progresso sempre visível: XP, nível, sequência
- Botões principais têm profundidade (press) e afundam ao toque
- Cores de estado fixas: verde acerto, vermelho erro, amarelo recompensa

### 4. Paleta de cores
| Token | Papel | Valor |
|---|---|---|
| `--color-bg` | Fundo | #1B1442 |
| `--color-surface` | Painel | #2A2063 |
| `--color-surface-2` | Painel elevado | #372A80 |
| `--color-ink` | Texto | #FFFFFF |
| `--color-ink-2` | Texto secundário | #C7BFF2 |
| `--color-xp` | XP e recompensa | #FFD23F |
| `--color-success` | Acerto | #3DDC97 |
| `--color-danger` | Erro e vida | #FF5470 |
| `--color-accent` | Ação | #9E8AFF |
| `--color-streak` | Sequência | #FF8C42 |
| `--color-depth` | Base 3D dos botões | #0F0A2E |

### 5. Tipografia e tamanhos
- Display: **Fredoka**
- Texto: **Nunito**
- Carregar de: https://fonts.googleapis.com/css2?family=Fredoka:wght@500;600;700&family=Nunito:wght@500;700;800&display=swap

| Nível | Tamanho | Altura de linha | Peso | Tracking |
|---|---|---|---|---|
| display | 64px | 1 | 700 | 0 |
| h1 | 36px | 1.1 | 700 | 0 |
| h2 | 22px | 1.25 | 600 | 0 |
| body | 16px | 1.5 | 700 | 0 |
| small | 13px | 1.35 | 800 | 0.03em |

### 6. Hierarquia visual
- Barra de status no topo: sequência, XP, vidas
- Desafio do dia em card grande
- Ranking e conquistas abaixo

### 7. Espaçamentos
Base de 4px. Escala: 4px, 8px, 12px, 16px, 24px, 32px, 48px, 64px.

### 8. Sistema de grid
12 colunas, gutter de 16px, largura máxima de 1120px.
- Coluna central de 640 px no app, com lateral de ranking no desktop
- Landing com mascote/objeto e contadores
- Cards com 20 px de padding e 16 px de gap

### 9. Componentes
- **Botão 3D**: Fundo accent ou success, texto bg 800 (contraste acima de 6:1), raio control, sombra press, 56 px. Estados: pressionado: translateY(4px) e sombra press-down; foco com anel 3 px xp.
- **Barra de XP**: Trilho surface-2, preenchimento xp com brilho glow-xp, número do nível em círculo.
- **Medalha**: Hexágono ou círculo com ícone, cor por raridade; bloqueada em cinza com cadeado.
- **Streak**: Ícone de chama streak + número de dias + 7 bolinhas da semana.
- **Linha de ranking**: Posição, avatar, nome, XP; o usuário destacado em surface-2 com borda accent.

### 10. Bordas e sombras
Raios: `control` 16px, `card` 22px, `pill` 999px.
Sombras:
- `press`: `0 6px 0 #0F0A2E`
- `press-down`: `0 2px 0 #0F0A2E`
- `glow-xp`: `0 0 24px #FFD23F66`

### 11. Animações
Durações: `pop` 220ms, `fill` 700ms. Curva: `cubic-bezier(.34,1.56,.64,1)`.
- Números de XP sobem com contagem e pequeno salto
- Barra enche em 700 ms com curva elástica
- Confete só ao subir de nível
- Com `prefers-reduced-motion: reduce`, troque animações por mudanças instantâneas.

### 12. Responsividade
- No mobile a barra de status fica fixa no topo e o ranking vai para uma aba
- Botões 3D com largura total

### 13. Acessibilidade
- Todo feedback visual tem texto ("+20 XP", "Resposta correta")
- Confete e saltos desligados com movimento reduzido
- Ink-2 sobre surface com 8,2:1; texto de botão sempre em bg escuro, nunca branco sobre verde

### 14. Restrições visuais
- Punir com animação agressiva
- Usar xp amarelo em texto pequeno sobre claro
- Mais de uma recompensa piscando ao mesmo tempo

### 15. Instruções de implementação
- Botão 3D com box-shadow var(--shadow-press) e :active com translateY
- Contagem de XP com requestAnimationFrame
- Declare os tokens como variáveis CSS (`--color-*`, `--font-*`, `--text-*`, `--space-*`, `--radius-*`, `--shadow-*`) e use só elas.

## Restyle existing project
Aplique o estilo visual "Gamification" a este projeto existente **sem alterar funcionalidades, rotas, dados, textos ou regras de negócio**.

Passos:
1. Leia a estrutura atual (componentes, estilos globais, tema) antes de mudar qualquer coisa.
2. Crie um theme.css com os tokens abaixo e troque cores, fontes, raios e sombras avulsos por essas variáveis.
3. Ajuste os componentes existentes para seguir as regras da seção 9, sem renomear props nem mudar comportamento.
4. Confira desktop e mobile (390 px), navegação por teclado e contraste.
5. Liste no fim o que foi alterado e o que ficou fora por depender de mudança funcional.

### 1. Contexto visual
Um jogo casual à noite: fundo índigo, painéis um tom acima, moedas e XP em amarelo brilhante, fogo laranja da sequência de dias, botões gordinhos que afundam quando apertados.

### 2. Objetivo do design
Fazer a pessoa voltar todo dia: progresso visível, recompensa imediata e próximo desafio claro.

### 3. Princípios de composição
- Toda ação dá feedback (som opcional, brilho, número subindo)
- Progresso sempre visível: XP, nível, sequência
- Botões principais têm profundidade (press) e afundam ao toque
- Cores de estado fixas: verde acerto, vermelho erro, amarelo recompensa

### 4. Paleta de cores
| Token | Papel | Valor |
|---|---|---|
| `--color-bg` | Fundo | #1B1442 |
| `--color-surface` | Painel | #2A2063 |
| `--color-surface-2` | Painel elevado | #372A80 |
| `--color-ink` | Texto | #FFFFFF |
| `--color-ink-2` | Texto secundário | #C7BFF2 |
| `--color-xp` | XP e recompensa | #FFD23F |
| `--color-success` | Acerto | #3DDC97 |
| `--color-danger` | Erro e vida | #FF5470 |
| `--color-accent` | Ação | #9E8AFF |
| `--color-streak` | Sequência | #FF8C42 |
| `--color-depth` | Base 3D dos botões | #0F0A2E |

### 5. Tipografia e tamanhos
- Display: **Fredoka**
- Texto: **Nunito**
- Carregar de: https://fonts.googleapis.com/css2?family=Fredoka:wght@500;600;700&family=Nunito:wght@500;700;800&display=swap

| Nível | Tamanho | Altura de linha | Peso | Tracking |
|---|---|---|---|---|
| display | 64px | 1 | 700 | 0 |
| h1 | 36px | 1.1 | 700 | 0 |
| h2 | 22px | 1.25 | 600 | 0 |
| body | 16px | 1.5 | 700 | 0 |
| small | 13px | 1.35 | 800 | 0.03em |

### 6. Hierarquia visual
- Barra de status no topo: sequência, XP, vidas
- Desafio do dia em card grande
- Ranking e conquistas abaixo

### 7. Espaçamentos
Base de 4px. Escala: 4px, 8px, 12px, 16px, 24px, 32px, 48px, 64px.

### 8. Sistema de grid
12 colunas, gutter de 16px, largura máxima de 1120px.
- Coluna central de 640 px no app, com lateral de ranking no desktop
- Landing com mascote/objeto e contadores
- Cards com 20 px de padding e 16 px de gap

### 9. Componentes
- **Botão 3D**: Fundo accent ou success, texto bg 800 (contraste acima de 6:1), raio control, sombra press, 56 px. Estados: pressionado: translateY(4px) e sombra press-down; foco com anel 3 px xp.
- **Barra de XP**: Trilho surface-2, preenchimento xp com brilho glow-xp, número do nível em círculo.
- **Medalha**: Hexágono ou círculo com ícone, cor por raridade; bloqueada em cinza com cadeado.
- **Streak**: Ícone de chama streak + número de dias + 7 bolinhas da semana.
- **Linha de ranking**: Posição, avatar, nome, XP; o usuário destacado em surface-2 com borda accent.

### 10. Bordas e sombras
Raios: `control` 16px, `card` 22px, `pill` 999px.
Sombras:
- `press`: `0 6px 0 #0F0A2E`
- `press-down`: `0 2px 0 #0F0A2E`
- `glow-xp`: `0 0 24px #FFD23F66`

### 11. Animações
Durações: `pop` 220ms, `fill` 700ms. Curva: `cubic-bezier(.34,1.56,.64,1)`.
- Números de XP sobem com contagem e pequeno salto
- Barra enche em 700 ms com curva elástica
- Confete só ao subir de nível
- Com `prefers-reduced-motion: reduce`, troque animações por mudanças instantâneas.

### 12. Responsividade
- No mobile a barra de status fica fixa no topo e o ranking vai para uma aba
- Botões 3D com largura total

### 13. Acessibilidade
- Todo feedback visual tem texto ("+20 XP", "Resposta correta")
- Confete e saltos desligados com movimento reduzido
- Ink-2 sobre surface com 8,2:1; texto de botão sempre em bg escuro, nunca branco sobre verde

### 14. Restrições visuais
- Punir com animação agressiva
- Usar xp amarelo em texto pequeno sobre claro
- Mais de uma recompensa piscando ao mesmo tempo

### 15. Instruções de implementação
- Botão 3D com box-shadow var(--shadow-press) e :active com translateY
- Contagem de XP com requestAnimationFrame
- Declare os tokens como variáveis CSS (`--color-*`, `--font-*`, `--text-*`, `--space-*`, `--radius-*`, `--shadow-*`) e use só elas.
