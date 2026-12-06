# ROADMAP.md — técnico

Acompanhamento das fases de implementação. A visão de produto (V1–V6) fica em PRODUCT_ROADMAP.md.
Ao fim de cada fase: `npm run lint && npm run typecheck && npm test && npm run build`, conferência visual em 1440 px e 390 px, e atualização deste arquivo e do CHANGELOG.md.

| Fase | Entrega de produto | Status |
|---|---|---|
| 1 — Fundação | base da V1 | Concluída em 2026-12-06 |
| 2 — Catálogo + Builder básico | fecha a V1 | Concluída em 2026-12-06; V1 no ar |
| 3 — Componentes | V2 | Em andamento (upgrade visual: prova de conceito pronta) |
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
- [x] Motor de exportação: DESIGN.md, tokens.json, theme.css, Tailwind a partir de tokens.json
- [x] 12 estilos completos: Swiss International, Editorial Magazine, Brutalism, Refined Dark SaaS, Bento Grid, Developer Dashboard, Glassmorphism, Claymorphism, Retro Futurism, Fintech, Healthcare, Gamification
- [x] 5 estilos 3D com DESIGN.md, PROMPT.md e tokens (diorama, voo, objeto de partículas, túnel, isométrico)
- [x] Previews HTML isolados (landing; dashboard quando aplicável)
- [x] Explore: busca, filtros com contagem, ordenação, cards com Copy Prompt e View Demo, favoritos locais
- [x] Página do template com 6 abas e viewport desktop/tablet/mobile, tema, tela cheia
- [x] Motor de prompt determinístico + Builder básico (template, objetivo, tipo, modo, stack, ferramenta; Quick e Detailed)
- [x] Testes do motor de prompt e dos exportadores
- [x] Deploy na Vercel (gratuito): https://designvault-gray.vercel.app

### Notas da Fase 2
- Cada template tem `guide.json` (regras de composição) além de `tokens.json`; DESIGN.md, PROMPT.md e theme.css são **gerados** por `npm run content` e um teste falha se estiverem desatualizados.
- Ordenação por popularidade ficou fora: não há dado real de uso até a V4. Ordens disponíveis: recentes, A a Z, favoritos.
- Engineering Prompt aparece no Builder marcado como V5.
- O preview do Floating Diorama usa uma marca fictícia (Ponto Obra) no lugar da marca real do cliente.

## Fase 3 — Componentes (V2)
- [x] Auditoria visual dos 17 templates e padrão de qualidade Q1–Q10 (VISUAL_AUDIT.md)
- [x] Licenças de Magic UI, Motion Primitives, Uiverse, React Bits e Aceternity lidas; nenhum código copiado
- [x] Base própria de gráficos e efeitos em `public/previews/_lib` (DVCharts, DVFx), sem dependências
- [x] Prova de conceito: Refined Dark SaaS, Fintech e Bento Grid no novo padrão, testados em 3 tamanhos e com movimento reduzido
- [ ] Onda 2: Gamification, Developer Dashboard, Glassmorphism
- [ ] Onda 3: Healthcare, Swiss, Claymorphism; depois os demais
- [ ] Ler a licença do 21st.dev antes de qualquer uso
- [ ] Component Registry (preview, código, prompt, variantes, dependências, tokens, licença, instalação, animação, responsivo)
- [ ] Categoria Visual Effects com subcategorias
- [ ] Escolher componentes e efeitos no Builder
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
