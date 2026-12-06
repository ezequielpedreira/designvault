# DESIGN.md — DesignVault (plataforma)

Fonte de verdade visual **da aplicação DesignVault**. Cada template do catálogo tem o próprio DESIGN.md em `content/templates/<slug>/`, independente deste.

Implementação: os tokens abaixo vivem em `src/app/globals.css` (variáveis CSS + `@theme` do Tailwind 4). Mudou aqui, muda lá, no mesmo commit.

## 1. Tema visual e atmosfera
Editorial, preciso e silencioso. A interface é uma moldura neutra para que **os templates sejam a cor da página**. Inspiração de princípio (não de aparência): grid suíço, densidade de ferramenta profissional, leitura calma de documentação.

- Escuro é o tema padrão; claro tem a mesma hierarquia.
- Uma única cor de marca (violeta) usada com parcimônia: ação primária, foco, seleção.
- Sem gradientes decorativos, sem brilho, sem emojis, sem ilustração genérica de IA.

## 2. Cores e papéis

| Token | Escuro | Claro | Papel |
|---|---|---|---|
| `--bg` | #0D0D0F | #FAFAFA | Fundo da página |
| `--surface` | #18181B | #FFFFFF | Cards, painéis |
| `--surface-2` | #1F1F23 | #F4F4F5 | Hover, áreas de código, inputs |
| `--border` | #27272A | #E4E4E7 | Bordas padrão (1 px) |
| `--border-strong` | #3F3F46 | #D4D4D8 | Borda em hover e de inputs |
| `--text` | #FAFAFA | #09090B | Texto principal |
| `--text-2` | #A1A1AA | #52525B | Texto secundário, rótulos |
| `--text-3` | #71717A | #71717A | Metadados, placeholders (só ≥ 14 px) |
| `--primary` | #7C3AED | #7C3AED | Fundo do botão primário (texto branco, 5,7:1) |
| `--primary-hover` | #6D28D9 | #6D28D9 | Hover do primário |
| `--accent` | #A78BFA | #6D28D9 | Links, ícone ativo, seleção em texto |
| `--accent-soft` | #8B5CF61F | #7C3AED14 | Fundo de chip selecionado |
| `--ring` | #A78BFA | #7C3AED | Anel de foco (2 px + 2 px de offset) |
| `--success` | #22C55E | #15803D | Confirmação ("Copiado") |
| `--warning` | #F59E0B | #B45309 | Aviso (ex.: "salvo só neste navegador") |
| `--danger` | #EF4444 | #B91C1C | Erro, ação destrutiva |

Regras: cor nunca é o único sinal (sempre ícone ou texto junto). Texto sobre `--surface` e `--bg` respeita 4,5:1; `--text-3` só em 14 px ou mais.

## 3. Tipografia
- **Geist** (texto e títulos) e **Geist Mono** (código, tokens, hex, atalhos), via `next/font`, licença OFL.
- Escala (px / line-height / peso):

| Nome | Tamanho | LH | Peso | Uso |
|---|---|---|---|---|
| display | 48 | 1.05 | 600 | Título de página Explore/Builder (desktop) |
| h1 | 32 | 1.1 | 600 | Título de template |
| h2 | 24 | 1.2 | 600 | Seções |
| h3 | 18 | 1.3 | 600 | Títulos de card |
| body | 15 | 1.55 | 400 | Texto corrido |
| small | 13 | 1.45 | 400 | Metadados, chips |
| mono | 13 | 1.6 | 400 | Código, hex, tokens |

- `letter-spacing: -0.02em` em display/h1; nada de caixa alta espaçada como rótulo decorativo.
- `text-wrap: balance` em títulos; texto corrido até 70 caracteres por linha.

## 4. Espaçamento, grid e layout
- Base 4 px. Escala: 4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80.
- Shell: sidebar fixa de 240 px (≥ 1024 px), topbar de 56 px; conteúdo com largura máxima de 1280 px e padding lateral `clamp(16px, 4vw, 40px)`.
- Grid do catálogo: `repeat(auto-fill, minmax(min(100%, 300px), 1fr))`, gap 20 px.
- Builder (≥ 1280 px): três colunas 360 px / 1fr / 420 px; abaixo disso, abas.
- Breakpoints: 640, 768, 1024, 1280.

## 5. Bordas, raio e elevação
- Raio: 6 (chips, badges), 8 (botões, inputs), 12 (cards), 16 (painéis e modais).
- Elevação por **borda e superfície**, não por sombra. Sombra só em camadas flutuantes:
  - `--shadow-pop`: `0 8px 24px -8px rgb(0 0 0 / .5)` (escuro), `0 8px 24px -8px rgb(9 9 11 / .15)` (claro). Uso: popover, menu, modal, toast.

## 6. Componentes (base em `src/components/ui`)
| Componente | Regras |
|---|---|
| Button | Variantes `primary`, `secondary` (surface-2 + borda), `ghost`, `danger`; tamanhos `sm` 32 px, `md` 40 px, `lg` 44 px; ícone 16 px à esquerda; alvo mínimo de toque 44 px no mobile |
| Badge / Chip | 24 px de altura, raio 6; chip de filtro mostra contagem em `--text-3` |
| Card | `--surface`, borda 1 px, raio 12; hover troca borda para `--border-strong`; preview no topo com proporção 16:10 |
| Input / Search | 40 px, `--surface-2`, borda `--border-strong`; busca mostra atalho ⌘K em `kbd` |
| Tabs | Sublinhado de 2 px em `--accent` na aba ativa; navegação por setas |
| CodeBlock | Cabeçalho com nome do arquivo e botão Copiar; fundo `--surface-2`; Geist Mono 13 |
| ColorSwatch | Quadrado 40 px raio 8 + nome do token + hex em mono; clique copia o hex |
| CopyButton | Troca o ícone por ✓ e o rótulo por "Copiado" por 1,6 s; anuncia em `aria-live` |
| EmptyState | Ícone 20 px, título h3, uma frase, uma ação |
| Skeleton | `--surface-2` com pulso de opacidade (desligado em movimento reduzido) |
| Toast | Canto inferior direito, `--surface` + `--shadow-pop`, some em 3 s |

## 7. Estados de interação
- Hover: borda/superfície um degrau acima, 120 ms.
- Foco: `outline: 2px solid var(--ring); outline-offset: 2px` em **todo** elemento focável; nunca removido.
- Ativo: `transform: translateY(1px)` em botões.
- Desabilitado: opacidade 0,5 e `cursor: not-allowed`; nunca o único sinal de bloqueio.
- Selecionado: `--accent-soft` + texto `--text` + ícone `--accent`.

## 8. Movimento
- Durações: 120 ms (hover), 200 ms (abrir/fechar), 320 ms (troca de página/painel). Curva `cubic-bezier(.2,.7,.2,1)`.
- Movimento só para explicar mudança de estado (entrar, sair, reordenar). Sem animação de entrada em lista longa.
- `prefers-reduced-motion: reduce`: transições viram troca instantânea; previews pausam animações próprias quando possível.

## 9. Navegação
- Sidebar: Explore, Builder, Components (V2), Playground (V3), Collection (V4), Projects (V4), Roadmap. Itens futuros aparecem com selo "Em breve" e levam ao Roadmap, nunca a uma tela falsa.
- Topbar: busca global (⌘K / Ctrl K), alternância de tema, link do repositório.
- Mobile (< 1024 px): sidebar vira drawer acionado por botão de menu de 44 px.
- Link "Pular para o conteúdo" como primeiro foco.

## 10. Acessibilidade
- WCAG 2.2 AA. Contraste conferido nos dois temas.
- Toda ação de copiar anuncia o resultado em região `aria-live="polite"`.
- Iframes de preview com `title` descritivo.
- Ícones sozinhos têm `aria-label`.

## 11. Faça e não faça
- **Faça**: deixar o preview do template ser a parte mais colorida da tela; alinhar tudo ao grid de 4 px; mostrar hex e nome do token juntos.
- **Não faça**: gradiente violeta de fundo, glow, glassmorphism na interface da plataforma, emojis, contadores falsos, percentuais inventados, texto em caixa alta espaçada.

## 12. Guia rápido para agentes
"Interface escura #0D0D0F, superfícies #18181B, bordas 1 px #27272A, texto #FAFAFA / #A1A1AA, ação primária #7C3AED com texto branco, foco #A78BFA. Geist 15/1.55, títulos 600 com tracking −0,02em, Geist Mono para código. Raio 8 em controles e 12 em cards. Sem sombras fora de popovers. Sem gradientes."
