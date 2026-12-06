# DESIGN.md — Glassmorphism

> Gerado de `tokens.json` e `guide.json` pelo DesignVault (versão 1.0.0). Edite as fontes, não este arquivo.

Painéis de vidro fosco flutuando sobre manchas de luz coloridas: desfoque de fundo, borda clara de 1 px e texto bem contrastado.

## 1. Tema visual e atmosfera
Noite azul-profunda com três manchas de luz (violeta, rosa e ciano) desfocadas ao fundo. Na frente, painéis de vidro fosco com borda fina clara e um brilho na aresta de cima.

**Objetivo:** Dar sensação de profundidade e leveza a interfaces de consumo, sem perder legibilidade.

Princípios de composição:
- Vidro só sobre fundo com luz por trás; sem luz, o efeito some
- No máximo duas camadas de vidro sobrepostas
- Texto sempre em text ou text-2, nunca sobre a mancha sem painel
- Borda stroke de 1 px e brilho inner em todo painel

## 2. Paleta e papéis das cores
| Token | Papel | Valor |
|---|---|---|
| `--color-bg` | Fundo | #0E1325 |
| `--color-glass` | Painel de vidro | #FFFFFF14 |
| `--color-glass-strong` | Vidro em destaque | #FFFFFF24 |
| `--color-stroke` | Borda do vidro | #FFFFFF33 |
| `--color-text` | Texto | #F4F6FF |
| `--color-text-2` | Texto secundário | #B9C0DA |
| `--color-accent` | Ação | #7DD3FC |
| `--color-glow-1` | Mancha de luz 1 | #6D5BFF |
| `--color-glow-2` | Mancha de luz 2 | #FF6FB5 |
| `--color-glow-3` | Mancha de luz 3 | #22D3EE |

## 3. Tipografia
- Display: **Plus Jakarta Sans**
- Texto: **Plus Jakarta Sans**
- Carregar de: https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap

| Nível | Tamanho | Altura de linha | Peso | Tracking |
|---|---|---|---|---|
| display | 68px | 1.02 | 700 | -0.035em |
| h1 | 40px | 1.1 | 700 | -0.02em |
| h2 | 22px | 1.25 | 600 | 0 |
| body | 16px | 1.55 | 400 | 0 |
| small | 13px | 1.4 | 500 | 0 |

Hierarquia:
- Título display sobre o fundo, sem painel
- Conteúdo em painéis glass
- Ação principal em pílula accent sólida

## 4. Componentes
- **Painel de vidro**: background: glass; backdrop-filter: blur(24px) saturate(140%); borda 1 px stroke; raio panel; sombras glass e inner. Estados: hover troca para glass-strong.
- **Botão**: Pílula accent com texto bg, 48 px; secundário em glass com borda stroke. Estados: foco com anel 2 px accent e offset 3 px.
- **Input**: Fundo glass, borda stroke, raio control, texto text.
- **Toggle**: Trilho glass, bolinha branca com sombra glass; ligado em accent.
- **Card de métrica**: Painel menor com ícone em círculo glass-strong e valor em h1.

## 5. Layout
Espaçamento: Base de 4px. Escala: 4px, 8px, 12px, 16px, 24px, 32px, 48px, 64px.

Grid: 12 colunas, gutter de 20px, largura máxima de 1160px.
- Manchas de luz posicionadas fora do centro, 40 a 60% da largura cada
- Painéis com 24 px de padding
- Hero com cartão de vidro principal e dois menores sobrepostos

## 6. Profundidade, bordas e movimento
Raios: `panel` 24px, `control` 14px, `pill` 999px.
Sombras:
- `glass`: `0 8px 32px #00000059`
- `inner`: `inset 0 1px 0 #FFFFFF26`

Durações: `fast` 160ms, `drift` 18s. Curva: `cubic-bezier(.4,0,.2,1)`.
- Manchas de luz derivam lentamente (18 s, ida e volta)
- Painéis surgem com fade e 8 px de subida
- Com `prefers-reduced-motion: reduce`, troque animações por mudanças instantâneas.

## 7. Faça e não faça
Faça:
- Testar o painel sobre a área mais clara da mancha
- Usar ícones de linha clara

Não faça:
- Vidro sobre fundo branco
- Texto pequeno direto sobre a mancha
- Mais de 3 manchas de luz
- Desfoque acima de 40 px (pesa no celular)

## 8. Comportamento responsivo e acessibilidade
- No mobile, uma mancha a menos e desfoque reduzido para 16 px (desempenho)
- Painéis em uma coluna abaixo de 720 px

- Texto text sobre glass em bg acima de 13:1
- Fallback sem backdrop-filter: fundo #1A2140 sólido
- Deriva das manchas desligada com movimento reduzido

## 9. Guia rápido para o agente
- Use @supports (backdrop-filter: blur(1px)) para o vidro e um fundo sólido fora dele
- Manchas como divs com radial-gradient e filter: blur(80px), position fixed
- Todas as cores, fontes, raios e sombras vêm das variáveis do `theme.css` deste estilo; não use valores avulsos.
