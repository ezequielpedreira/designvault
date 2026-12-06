# DATABASE.md

Banco: Supabase (Postgres + Auth + Storage), plano gratuito. **Entra na Fase 5 (V4).** Até lá o acervo vive em `content/` e os favoritos no navegador.

SQL completo: `supabase/migrations/20261206000000_init.sql` (rascunho, ainda não aplicado).

## Grupos de tabelas

### Acervo (leitura pública só do que está `published`, escrita só admin)
| Tabela | O que guarda | Relações |
|---|---|---|
| `categories` | Categorias, estilos visuais e tipos de aplicação (`kind`) | — |
| `tags` | Tags livres | — |
| `templates` | Template: slug, nome, descrição, tema, status, versão atual, licença, DESIGN.md, PROMPT.md | `category_id` → categories |
| `template_tags` | N:N template ↔ tag | |
| `template_versions` | Snapshot JSON de cada versão publicada | → templates |
| `design_tokens` | Tokens atuais do template (JSON, mesmo formato de `tokens.json`) | 1:1 templates |
| `template_references` | Inspirações: título, URL, propósito (sem assets) | → templates |
| `template_previews` | Caminho de cada demo (landing, dashboard, mobile) | → templates |
| `components` | Componentes; `template_id` nulo = componente base da biblioteca | → templates (opcional) |
| `prompts` | Prompt Library com variáveis | → templates (opcional) |

### Espaço do usuário (só o dono lê e escreve)
| Tabela | O que guarda |
|---|---|
| `profiles` | Nome e papel (`user` / `admin`) |
| `favorites` | Favorito polimórfico (`item_kind` + `item_id`) |
| `collections`, `collection_items` | Coleções e itens com anotação |
| `custom_themes` | Só os tokens alterados sobre um template base + versão |
| `projects` | Projeto: objetivo, template + versão, tema personalizado, stack, status |
| `project_references` | URL, imagem, template, componente, DESIGN.md, tokens ou texto, com propósito |
| `project_components` | N:N projeto ↔ componente |
| `project_documents` | PROMPT.md, DESIGN.md, CLAUDE.md, AGENTS.md, PRD.md, ROADMAP.md, tokens.json, theme.css |
| `prompt_configurations` | Entradas do Builder |
| `prompt_generations` | Prompt gerado: nível, template **e versão** usados |
| `prompt_versions` | Histórico de edições de cada prompt (restaurar = criar nova versão com o corpo antigo) |

### Roadmap (leitura pública, escrita admin)
`roadmap_versions`, `roadmap_features` (status backlog → released), `changelog_entries`. Progresso de uma versão = features `released` ÷ total, calculado em consulta, nunca digitado.

## Como evitei duplicação
- "Salvar prompt", "histórico" e "prompts do projeto" são a mesma tabela `prompt_generations` (com `project_id` opcional).
- "Anotações" são o campo `note` de `collection_items`, não uma tabela.
- Componentes do template e da biblioteca são uma tabela só.
- Tokens personalizados guardam só o que mudou (`overrides`), não uma cópia do template.

## Segurança
- RLS ligada em todas as tabelas; função `is_admin()` com `security definer` para checar papel.
- Usuário não consegue se promover a admin (a política de update trava o campo `role`).
- Frontend usa só a anon key; a service role fica em rotas de servidor do Admin Studio.
- Índices em status, categoria, dono e versão do roadmap.
