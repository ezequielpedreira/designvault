# ROADMAP.md — técnico

Acompanhamento das fases de implementação. A visão de produto (V1–V6) fica em PRODUCT_ROADMAP.md.
Ao fim de cada fase: `npm run lint && npm run typecheck && npm test && npm run build`, conferência visual em 1440 px e 390 px, e atualização deste arquivo e do CHANGELOG.md.

| Fase | Entrega de produto | Status |
|---|---|---|
| 1 — Fundação | base da V1 | Concluída em 2026-12-06 |
| 2 — Catálogo + Builder básico | fecha a V1 | Próxima |
| 3 — Componentes | V2 | Backlog |
| 4 — Personalização | V3 | Backlog |
| 5 — Persistência | V4 | Backlog |
| 6 — Qualidade e deploy | contínua, fechamento por versão | Backlog |

## Fase 1 — Fundação
- [x] Analisar referências (docs/REFERENCES.md); Promptheus inacessível, registrado
- [x] Consolidar requisitos e conflitos (PRD.md)
- [x] DESIGN.md da plataforma, CLAUDE.md, AGENTS.md
- [x] ARCHITECTURE.md, DATABASE.md e migration inicial (não aplicada)
- [x] PRODUCT_ROADMAP.md gerado de `content/roadmap/roadmap.json`
- [x] Projeto Next.js 16 + TypeScript + Tailwind 4, scripts de lint, typecheck, test e roadmap
- [x] Tokens da plataforma em `globals.css` (escuro e claro), fontes Geist
- [x] Componentes base: Button, Badge, Card, Input, Kbd, Tabs, CodeBlock, CopyButton, ColorSwatch, EmptyState, Skeleton
- [x] Shell: sidebar, topbar, drawer no mobile, alternância de tema, link de pular para o conteúdo
- [x] Schema zod do template + loader de `content/` com testes
- [x] Catálogo planejado de 45 estilos (`content/catalog.json`)
- [x] Página Roadmap (timeline, kanban, filtro por módulo, changelog) lendo o JSON
- [x] Páginas "Em breve" para módulos futuros, ligadas ao Roadmap

## Fase 2 — Catálogo + Builder básico (fecha a V1)
- [ ] Motor de exportação: DESIGN.md, tokens.json, theme.css, Tailwind a partir de tokens.json
- [ ] 12 estilos completos: Swiss International, Editorial Magazine, Brutalism, Refined Dark SaaS, Bento Grid, Developer Dashboard, Glassmorphism, Claymorphism, Retro Futurism, Fintech, Healthcare, Gamification
- [ ] 5 estilos 3D com DESIGN.md, PROMPT.md e tokens (diorama, voo, objeto de partículas, túnel, isométrico)
- [ ] Previews HTML isolados (landing; dashboard quando aplicável)
- [ ] Explore: busca, filtros com contagem, ordenação, cards com Copy Prompt e View Demo, favoritos locais
- [ ] Página do template com 6 abas e viewport desktop/tablet/mobile, tema, tela cheia
- [ ] Motor de prompt determinístico + Builder básico (template, objetivo, tipo, modo, stack, ferramenta; Quick e Detailed)
- [ ] Testes do motor de prompt e dos exportadores
- [ ] Deploy na Vercel (gratuito)

## Fase 3 — Componentes (V2)
- [ ] Ler licenças de React Bits, Magic UI, Aceternity, 21st.dev antes de qualquer uso
- [ ] Biblioteca com 16 categorias, preview, documentação, código e prompt

## Fase 4 — Personalização (V3)
- [ ] Playground com edição de tokens em tempo real, restaurar, exportações
- [ ] Integração com o Builder

## Fase 5 — Persistência (V4)
- [ ] Aplicar migration no Supabase (projeto gratuito, com aprovação)
- [ ] Auth, favoritos na conta (migração dos locais), coleções, projetos, histórico
- [ ] Admin Studio com import/export JSON

## Fase 6 — Qualidade
- [ ] Auditoria de acessibilidade e contraste nos dois temas
- [ ] Performance (lazy de previews, imagens, paginação)
- [ ] Revisão de segurança (RLS, sanitização, chaves)
