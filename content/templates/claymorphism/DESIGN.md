# DESIGN.md — Claymorphism

> Gerado de `tokens.json` e `guide.json` pelo DesignVault (versão 1.0.0). Edite as fontes, não este arquivo.

Formas fofas de massinha em tons pastel: cantos muito arredondados, sombra interna dupla e sombra externa macia. Amigável e tátil.

## 1. Tema visual e atmosfera
Uma mesa de massinha num dia de sol: peças arredondadas em pêssego, céu, menta e lilás, cada uma com volume de verdade dado por luz por cima e sombra por baixo. O coral chama para a ação.

**Objetivo:** Tornar a interface convidativa e sem medo, ideal para quem está começando ou para público infantil.

Princípios de composição:
- Todo bloco é uma peça de massinha: raio blob e sombra clay
- Uma cor pastel por peça; nunca duas na mesma
- Botões afundam (clay-pressed) ao toque
- Ícones grossos e arredondados, nunca de traço fino

## 2. Paleta e papéis das cores
| Token | Papel | Valor |
|---|---|---|
| `--color-bg` | Fundo | #FDF4EC |
| `--color-peach` | Superfície quente | #FFD6C2 |
| `--color-sky` | Superfície fria | #C9E7FF |
| `--color-mint` | Superfície de sucesso | #D9F5D0 |
| `--color-lilac` | Superfície extra | #E6DCFF |
| `--color-ink` | Texto | #2B2340 |
| `--color-ink-2` | Texto secundário | #5E5677 |
| `--color-accent` | Ação | #C2412A |

## 3. Tipografia
- Display: **Nunito**
- Texto: **Nunito**
- Carregar de: https://fonts.googleapis.com/css2?family=Nunito:wght@400;600;800;900&display=swap

| Nível | Tamanho | Altura de linha | Peso | Tracking |
|---|---|---|---|---|
| display | 64px | 1.05 | 900 | -0.02em |
| h1 | 40px | 1.1 | 800 | 0 |
| h2 | 24px | 1.25 | 800 | 0 |
| body | 17px | 1.55 | 600 | 0 |
| small | 14px | 1.4 | 600 | 0 |

Hierarquia:
- Título display peso 900 em ink
- Peças coloridas agrupam o conteúdo
- Ação principal sempre em accent

## 4. Componentes
- **Peça (card)**: Fundo pastel, raio blob, sombra clay, padding 32 px. Estados: hover cresce 2%.
- **Botão**: Pílula accent com texto branco 800, 56 px, sombra clay. Estados: pressionado usa clay-pressed e escala 0,97; foco com anel 3 px ink.
- **Input**: Fundo branco com sombra clay-pressed, raio control, 52 px.
- **Barra de progresso**: Trilho com clay-pressed, preenchimento mint com clay.
- **Avatar**: Círculo pastel com sombra clay e inicial em ink 900.

## 5. Layout
Espaçamento: Base de 8px. Escala: 8px, 12px, 16px, 24px, 32px, 40px, 56px, 80px.

Grid: 12 colunas, gutter de 24px, largura máxima de 1100px.
- Peças com 32 px de padding e 24 px de distância
- Hero com título à esquerda e personagem ou objeto 3D à direita
- Seções sobre o fundo bg sem divisórias

## 6. Profundidade, bordas e movimento
Raios: `blob` 28px, `control` 20px, `pill` 999px.
Sombras:
- `clay`: `inset -6px -6px 12px #0000001a, inset 6px 6px 12px #ffffffb3, 10px 14px 24px #2b23401f`
- `clay-pressed`: `inset 6px 6px 12px #00000026, inset -4px -4px 10px #ffffff99`

Durações: `squish` 180ms, `base` 260ms. Curva: `cubic-bezier(.34,1.56,.64,1)`.
- Elasticidade suave (curva com overshoot) em toques e entradas
- Nada gira ou balança sem motivo
- Com `prefers-reduced-motion: reduce`, troque animações por mudanças instantâneas.

## 7. Faça e não faça
Faça:
- Usar sombras internas e externas juntas
- Manter muito espaço entre peças

Não faça:
- Cantos retos
- Cores saturadas nas superfícies
- Bordas finas de 1 px
- Texto cinza claro sobre pastel

## 8. Comportamento responsivo e acessibilidade
- Abaixo de 768 px as peças viram uma coluna e o raio cai para 22 px
- Botões ocupam a largura toda no mobile

- Ink sobre qualquer pastel acima de 10:1
- Texto branco em accent com 5,1:1
- Estados de foco com anel ink, não só sombra

## 9. Guia rápido para o agente
- Crie a sombra clay como variável e reutilize
- Transição de transform com a curva elástica do token
- Todas as cores, fontes, raios e sombras vêm das variáveis do `theme.css` deste estilo; não use valores avulsos.
