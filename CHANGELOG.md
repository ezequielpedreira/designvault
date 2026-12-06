# CHANGELOG

Formato: data, fase e o que entrou. A versão de produto (V1–V6) está no PRODUCT_ROADMAP.md.

## 2026-12-06 — Correção: previews animados fechando a aba no iPhone
- Live Preview abre em Mobile em telas pequenas; a visão Desktop reduzida fica limitada a 1280×800 (antes gerava uma camada de 1280×2700 que o iOS derrubava).
- Previews WebGL (Cinematic Flight, Interactive Particle Object) usam densidade de pixels 1,5, sem antialias e em modo de baixo consumo em telas de toque.

## 2026-12-06 — Upgrade visual (prova de conceito)
- VISUAL_AUDIT.md: notas dos 17 templates, problemas, licenças das referências e padrão de qualidade Q1–Q10.
- `public/previews/_lib`: gráficos (área, barras, sparkline, donut, medidor, heatmap, candles, cascata, bullet) e efeitos (contador, sequência, spotlight, magnético, inclinação, tooltip, skeleton, borda animada) próprios, sem dependências, lendo as variáveis do tema e respeitando movimento reduzido.
- Refined Dark SaaS, Fintech e Bento Grid reescritos no novo padrão; guias, DESIGN.md, PROMPT.md e miniaturas atualizados.
- Roadmap: itens v2-08 a v2-12.

## 2026-12-06 — V1 no ar
- Projeto `designvault` na Vercel (time Projetos, plano gratuito), ligado ao `main`. Endereço: https://designvault-gray.vercel.app

## 2026-12-06 — Fase 2: Catálogo e Prompt Builder
### Conteúdo
- 17 templates publicados: Swiss International, Editorial Magazine, Brutalism, Refined Dark SaaS, Bento Grid, Developer Dashboard, Glassmorphism, Claymorphism, Retro Futurism, Fintech, Healthcare, Gamification, Floating Diorama, Cinematic Flight, Interactive Particle Object, Depth Gallery Tunnel e Isometric Explainer.
- Cada um com metadata.json, tokens.json, guide.json, DESIGN.md e PROMPT.md gerados, theme.css, preview HTML real (3 com dashboard) e miniatura.
- Contrastes citados nos guias conferidos por cálculo; claymorphism e gamification ajustados para passar AA.

### Aplicação
- `src/lib/design`: exportadores (CSS variables, Tailwind 4, JSON, exemplo React) e geradores de DESIGN.md e PROMPT.md (completo, resumido, build from scratch, restyle).
- `src/lib/prompt-engine`: motor determinístico do Builder (Quick e Detailed, 6 modos, 10 stacks, 8 ferramentas).
- Explore: busca instantânea com ⌘K, filtros por categoria, estilo, tipo e tema com contagem, ordenação, favoritos no navegador, Copy Prompt e View Demo no card.
- Página do template: Overview, Live Preview (variantes, 4 tamanhos, claro/escuro, tela cheia, iframe isolado), Design Prompt, Design System, Components e Code, com downloads.
- Prompt Builder: modo guiado e avançado, preview ao lado, rascunho salvo no navegador, três áreas acima de 1600 px e abas no celular.

### Testes
- 21 testes: loader, catálogo, exportadores, sincronia dos arquivos gerados, 15 seções do prompt, motor do Builder.

## 2026-12-06 — Fase 1: Fundação
### Documentação
- PRD.md com requisitos consolidados do prompt principal e do complemento, 9 conflitos resolvidos e escopo final da V1.
- DESIGN.md da plataforma (cores nos dois temas, tipografia, espaçamento, componentes, estados, movimento, acessibilidade).
- ARCHITECTURE.md, DATABASE.md, migration inicial do Supabase (não aplicada), CLAUDE.md, AGENTS.md, docs/REFERENCES.md.
- ROADMAP.md (técnico) e PRODUCT_ROADMAP.md (gerado de `content/roadmap/roadmap.json`).

### Aplicação
- Next.js 16.5 + React 19.3 + TypeScript 5.9 + Tailwind 4.3; fontes Geist locais.
- Tokens da plataforma em `globals.css`, tema escuro padrão e claro sem piscar.
- Componentes base no padrão shadcn: Button, Badge, Card, Input, Kbd, Tabs, CodeBlock, CopyButton, ColorSwatch, EmptyState, Skeleton.
- Shell: sidebar, topbar, menu móvel, alternância de tema, link "Pular para o conteúdo".
- Schema zod + loader do conteúdo; catálogo planejado de 45 estilos.
- Páginas: Explore (estado vazio honesto), Roadmap (timeline, kanban, filtro por módulo, changelog), Sistema de design, e páginas "Em breve" ligadas ao roadmap.

### Testes
- 9 testes (loader, schema, catálogo, progresso do roadmap, PRODUCT_ROADMAP.md em dia).
