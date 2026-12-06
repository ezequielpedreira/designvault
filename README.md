# DesignVault

Biblioteca pessoal de estilos visuais, design systems, componentes e prompts para construir aplicações com IA (Claude Code, Cursor, Lovable, Bolt, Codex, v0).

**Estado atual:** V1 no ar em https://designvault-gray.vercel.app (Fases 1 e 2 concluídas). Veja [ROADMAP.md](ROADMAP.md) e [PRODUCT_ROADMAP.md](PRODUCT_ROADMAP.md).

## Rodar
```bash
npm install
npm run dev          # http://localhost:3000
```

## Scripts
| Comando | O que faz |
|---|---|
| `npm run dev` | Servidor de desenvolvimento |
| `npm run build` / `npm start` | Build e servidor de produção |
| `npm run lint` | ESLint |
| `npm run typecheck` | TypeScript sem emitir |
| `npm test` | Vitest |
| `npm run roadmap` | Regera PRODUCT_ROADMAP.md a partir de `content/roadmap/roadmap.json` |

## Documentos
| Arquivo | Conteúdo |
|---|---|
| [PRD.md](PRD.md) | Requisitos, escopo da V1, conflitos e decisões |
| [DESIGN.md](DESIGN.md) | Identidade visual da plataforma |
| [ARCHITECTURE.md](ARCHITECTURE.md) | Stack, pastas, rotas, decisões |
| [DATABASE.md](DATABASE.md) | Modelo de dados e segurança (Supabase, V4) |
| [ROADMAP.md](ROADMAP.md) | Fases técnicas |
| [PRODUCT_ROADMAP.md](PRODUCT_ROADMAP.md) | Versões do produto (gerado) |
| [CHANGELOG.md](CHANGELOG.md) | Histórico de entregas |
| [CLAUDE.md](CLAUDE.md) / [AGENTS.md](AGENTS.md) | Instruções para agentes |
| [docs/REFERENCES.md](docs/REFERENCES.md) | Análise das plataformas de referência |

## Adicionar um template
Crie `content/templates/<slug>/` com `metadata.json`, `tokens.json`, `DESIGN.md` e `PROMPT.md`, e o preview em `public/previews/<slug>/`. O build valida tudo; template incompleto não aparece no Explore.
