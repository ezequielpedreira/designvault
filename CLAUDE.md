# CLAUDE.md

Instruções para o Claude Code neste repositório. Leia também AGENTS.md (regras do Next.js 16 instalado).

## Antes de escrever código
1. **DESIGN.md é a fonte de verdade visual da plataforma.** Use só os tokens dele (via classes Tailwind ligadas a `globals.css`); nada de cor, raio, sombra ou fonte avulsa.
2. Confira o escopo em PRD.md e a fase atual em ROADMAP.md. Não implemente módulos de fases futuras.
3. Next.js 16 tem mudanças incompatíveis (params assíncronos, `proxy` no lugar de `middleware`): leia `node_modules/next/dist/docs/` antes de usar uma API que não conhece.

## Conteúdo dos templates
- Cada template vive em `content/templates/<slug>/` e passa no schema de `src/lib/content/schema.ts`.
- `tokens.json` (valores) e `guide.json` (regras de composição) são as fontes; DESIGN.md, PROMPT.md e `public/previews/<slug>/theme.css` são gerados por `npm run content`. Não edite os gerados à mão.
- Um template só fica `published` com metadata, tokens, DESIGN.md, PROMPT.md e preview real. Incompleto = `backlog`.
- O DESIGN.md de cada template documenta **aquele estilo**, não a plataforma.
- Nunca reproduza marcas, textos, imagens ou código de terceiros; referências são nome + link + o que inspirou.

## Regras de implementação
- Componentes base em `src/components/ui` no padrão shadcn (Radix + CVA + `cn`).
- Server Components por padrão; `"use client"` só onde há estado ou evento.
- Previews sempre em `<iframe sandbox="allow-scripts">` com `title`, carregados sob demanda.
- Gráficos e efeitos dos previews vêm de `public/previews/_lib` (DVCharts, DVFx). Template novo ou refeito segue o padrão Q1–Q10 do VISUAL_AUDIT.md.
- Acessibilidade: foco visível, navegação por teclado, `aria-live` em ações de copiar, `prefers-reduced-motion`.
- Nada simulado sem aviso na interface. Nada pago sem aprovação do dono. Nenhuma chave secreta no cliente.

## Ao terminar uma tarefa
`npm run lint && npm run typecheck && npm test && npm run build`; se mexeu em templates, `npm run content`; se mexeu no roadmap, `npm run roadmap`. Atualize ROADMAP.md e CHANGELOG.md.
