# ARCHITECTURE.md

## Visão geral
App Next.js (App Router) que, na V1, lê todo o acervo de **arquivos versionados no repositório** e gera páginas estáticas. Na V4 entra o Supabase para dados do usuário (favoritos, coleções, projetos, prompts salvos) e para o Admin Studio, sem tirar o acervo dos arquivos até que o Admin precise editá-lo pela interface.

```
content/ (arquivos)  ──build──►  src/lib/content (loader + zod)  ──►  páginas estáticas (SSG)
                                         │
                                         ├──► src/lib/prompt-engine (determinístico)  ──► Builder / Copy Prompt
                                         └──► src/lib/exporters (DESIGN.md, JSON, CSS, Tailwind)
public/previews/<slug>/*.html  ──►  <iframe sandbox>  (Live Preview isolado)
Supabase (V4)  ──►  dados do usuário + admin  (RLS)
```

## Stack e versões (travadas em 2026-12-06)

| Peça | Versão | Por quê |
|---|---|---|
| Next.js | 16.5.0 | App Router, SSG por `generateStaticParams`, Turbopack padrão, deploy nativo na Vercel |
| React | 19.3.1 | Exigido pelo Next 16 |
| TypeScript | 5.9.3 | Linha 5 estável; a 7.x ainda é nova demais para o ecossistema |
| Tailwind CSS | 4.3.3 | Tokens via `@theme` + variáveis CSS, que é o mesmo formato exportado pelos templates |
| radix-ui | 1.8.2 | Primitivas acessíveis (Tabs, Dialog, Tooltip) usadas no padrão shadcn |
| class-variance-authority, clsx, tailwind-merge | 0.7 / 2.1 / 3.7 | Variantes de componentes no padrão shadcn |
| lucide-react | 1.88 | Ícones |
| motion | 15.0.1 | Transições de painel; respeita movimento reduzido |
| zod | 4.6.7 | Valida metadata.json e tokens.json no build |
| gray-matter | 4.0.3 | Front-matter de Markdown |
| vitest | 5.1.2 | Testes de loader, schema, motor de prompt e exportadores |
| Supabase (V4) | supabase-js 2.x | Auth, Postgres, Storage e RLS no plano gratuito |

shadcn/ui: o registro não estava acessível no ambiente de build, então os componentes base foram escritos à mão no mesmo padrão (Radix + CVA + `cn`). O `components.json` permite rodar `npx shadcn add` depois.

## Estrutura de pastas
```
designvault/
├── content/
│   ├── templates/<slug>/
│   │   ├── metadata.json      # id, slug, nome, categoria, tags, tema, status, versão, datas, referências, licença
│   │   ├── tokens.json        # cores, tipografia, espaçamento, raio, sombra, movimento (fonte única de valores)
│   │   ├── guide.json         # atmosfera, princípios, componentes, faça/não faça (fonte única de regras)
│   │   ├── DESIGN.md          # GERADO por npm run content
│   │   └── PROMPT.md          # GERADO: completo, resumido, build-from-scratch, restyle-existing
│   ├── catalog.json           # os 45 estilos planejados com status (published | backlog)
│   ├── taxonomies.json        # categorias, estilos visuais, tipos de aplicação
│   └── roadmap/roadmap.json   # versões, features, status, changelog (fonte da página Roadmap)
├── public/previews/<slug>/{landing,dashboard}.html, theme.css (gerado), thumb.webp   # demos isoladas
├── public/previews/_lib/{charts,effects}.{js,css}   # gráficos (DVCharts) e efeitos (DVFx) próprios usados pelos previews
├── src/
│   ├── app/                   # rotas (App Router)
│   │   ├── (app)/explore, templates/[slug], builder, roadmap, components, playground, collection, projects
│   │   └── layout.tsx, globals.css
│   ├── components/
│   │   ├── ui/                # base no padrão shadcn
│   │   ├── shell/             # sidebar, topbar, theme toggle, command palette
│   │   └── catalog/, template/, builder/
│   ├── lib/
│   │   ├── content/           # schema zod + loader
│   │   ├── prompt-engine/     # composição determinística + adaptadores por ferramenta
│   │   ├── exporters/         # DESIGN.md, tokens.json, theme.css, tailwind
│   │   ├── ai/                # interface de provedor (vazia na V1)
│   │   └── storage/           # favoritos locais (V1) → Supabase (V4)
│   └── types/
├── scripts/                   # validar conteúdo, gerar PRODUCT_ROADMAP.md a partir do JSON
├── supabase/migrations/       # SQL (aplicado só na Fase 5)
└── docs/                      # REFERENCES.md e decisões
```

## Rotas

| Rota | Fase | Render |
|---|---|---|
| `/` → `/explore` | 1 | — |
| `/explore` | 2 | Estático; filtros e busca no cliente |
| `/templates/[slug]` (abas por `?tab=`) | 2 | Estático por slug |
| `/builder` | 2 | Cliente; dados do template injetados no build |
| `/roadmap` | 1 (leitura) | Estático a partir de `roadmap.json` |
| `/components`, `/playground`, `/collection`, `/projects`, `/admin` | 3–5 | Página "Em breve" ligada ao Roadmap até a fase chegar |

## Decisões e justificativas
1. **Conteúdo em arquivos na V1**: cada template é revisável em diff, versionado pelo Git, funciona offline e sem custo. O schema zod garante que um template incompleto não publica.
2. **tokens.json como fonte única**: DESIGN.md, CSS variables, Tailwind tokens e prompt saem do mesmo objeto, então nunca se contradizem (critério de aceitação 13.10).
3. **Previews em HTML estático com iframe `sandbox="allow-scripts"`** (sem `allow-same-origin`): o demo roda isolado, não lê cookies nem storage da plataforma, e só carrega quando a aba ou o card ficam visíveis.
4. **Motor de prompt determinístico** (`src/lib/prompt-engine`): templates de texto + variáveis + regras condicionais por tipo de projeto, modo e ferramenta. A interface `AIProvider` em `src/lib/ai` fica pronta para V5, sem implementação paga.
5. **Favoritos locais na V1**: `localStorage` com aviso "salvo só neste navegador"; o módulo `storage` tem a mesma interface que a versão Supabase da V4.
6. **Roadmap com uma fonte**: `roadmap.json` alimenta a página e gera o PRODUCT_ROADMAP.md por script; um teste falha se os dois divergirem. Progresso = entregas `released` ÷ total da versão.
7. **Segurança**: Markdown renderizado sem HTML cru (sanitização); nenhuma chave no cliente além da anon key pública do Supabase (V4); service role só em rotas de servidor do Admin.

## Builder em telas grandes
O `main` ganha largura de 1760 px quando contém o Builder (`main:has(.builder-wide)`), e o breakpoint `3xl` (1600 px) mostra as três áreas lado a lado.

## Testes
- `npm run lint`, `npm run typecheck`, `npm test` (vitest), `npm run build`.
- Vitest cobre: schema e loader do conteúdo, motor de prompt, exportadores, consistência do roadmap.
- Conferência visual com Playwright (desktop 1440 e mobile 390) ao fim de cada fase.
