# DESIGN.md — Gamification

> Gerado de `tokens.json` e `guide.json` pelo DesignVault (versão 1.0.0). Edite as fontes, não este arquivo.

Jogo de verdade: índigo profundo, XP amarelo, botões 3D que afundam, sequências de dias, conquistas e ranking. Divertido sem virar bagunça.

## 1. Tema visual e atmosfera
Um jogo casual à noite: fundo índigo, painéis um tom acima, moedas e XP em amarelo brilhante, fogo laranja da sequência de dias, botões gordinhos que afundam quando apertados.

**Objetivo:** Fazer a pessoa voltar todo dia: progresso visível, recompensa imediata e próximo desafio claro.

Princípios de composição:
- Toda ação dá feedback (som opcional, brilho, número subindo)
- Progresso sempre visível: XP, nível, sequência
- Botões principais têm profundidade (press) e afundam ao toque
- Cores de estado fixas: verde acerto, vermelho erro, amarelo recompensa

## 2. Paleta e papéis das cores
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

## 3. Tipografia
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

Hierarquia:
- Barra de status no topo: sequência, XP, vidas
- Desafio do dia em card grande
- Ranking e conquistas abaixo

## 4. Componentes
- **Botão 3D**: Fundo accent ou success, texto bg 800 (contraste acima de 6:1), raio control, sombra press, 56 px. Estados: pressionado: translateY(4px) e sombra press-down; foco com anel 3 px xp.
- **Barra de XP**: Trilho surface-2, preenchimento xp com brilho glow-xp, número do nível em círculo.
- **Medalha**: Hexágono ou círculo com ícone, cor por raridade; bloqueada em cinza com cadeado.
- **Streak**: Ícone de chama streak + número de dias + 7 bolinhas da semana.
- **Linha de ranking**: Posição, avatar, nome, XP; o usuário destacado em surface-2 com borda accent.

## 5. Layout
Espaçamento: Base de 4px. Escala: 4px, 8px, 12px, 16px, 24px, 32px, 48px, 64px.

Grid: 12 colunas, gutter de 16px, largura máxima de 1120px.
- Coluna central de 640 px no app, com lateral de ranking no desktop
- Landing com mascote/objeto e contadores
- Cards com 20 px de padding e 16 px de gap

## 6. Profundidade, bordas e movimento
Raios: `control` 16px, `card` 22px, `pill` 999px.
Sombras:
- `press`: `0 6px 0 #0F0A2E`
- `press-down`: `0 2px 0 #0F0A2E`
- `glow-xp`: `0 0 24px #FFD23F66`

Durações: `pop` 220ms, `fill` 700ms. Curva: `cubic-bezier(.34,1.56,.64,1)`.
- Números de XP sobem com contagem e pequeno salto
- Barra enche em 700 ms com curva elástica
- Confete só ao subir de nível
- Com `prefers-reduced-motion: reduce`, troque animações por mudanças instantâneas.

## 7. Faça e não faça
Faça:
- Comemorar marcos pequenos
- Mostrar quanto falta para o próximo nível

Não faça:
- Punir com animação agressiva
- Usar xp amarelo em texto pequeno sobre claro
- Mais de uma recompensa piscando ao mesmo tempo

## 8. Comportamento responsivo e acessibilidade
- No mobile a barra de status fica fixa no topo e o ranking vai para uma aba
- Botões 3D com largura total

- Todo feedback visual tem texto ("+20 XP", "Resposta correta")
- Confete e saltos desligados com movimento reduzido
- Ink-2 sobre surface com 8,2:1; texto de botão sempre em bg escuro, nunca branco sobre verde

## 9. Guia rápido para o agente
- Botão 3D com box-shadow var(--shadow-press) e :active com translateY
- Contagem de XP com requestAnimationFrame
- Todas as cores, fontes, raios e sombras vêm das variáveis do `theme.css` deste estilo; não use valores avulsos.
