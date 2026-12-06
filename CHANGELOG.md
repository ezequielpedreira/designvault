# CHANGELOG

Formato: data, fase e o que entrou. A versão de produto (V1–V6) está no PRODUCT_ROADMAP.md.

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
