# PRD — DesignVault

Versão do documento: 0.1 (2026-12-06). Fontes: prompt principal do projeto + complemento de escopo (seções 13 a 19).

## 1. Problema
Quem constrói aplicações com IA (Claude Code, Cursor, Lovable, Bolt, Codex, v0) perde tempo descrevendo estilo visual em texto solto. O resultado é genérico e inconsistente entre telas. Falta um lugar pessoal onde cada estilo já venha documentado em formato que o agente entende (DESIGN.md, tokens, prompt) e com demonstração real.

## 2. Usuário
- **Principal**: o dono da plataforma (uso diário, banco pessoal de referências).
- **Secundário (V6)**: outros criadores, quando houver comunidade.

## 3. Objetivos
1. Encontrar um estilo em menos de 30 segundos (busca + filtros).
2. Ver o estilo funcionando antes de usar (preview isolado, desktop/tablet/mobile, claro/escuro).
3. Levar o estilo para outro projeto em um clique (Copy Prompt, DESIGN.md, tokens).
4. Gerar um prompt sob medida para um projeto (Design Prompt Builder).
5. Organizar referências por projeto (V4).

## 4. Módulos e versão de entrega

| Módulo | Versão | Notas |
|---|---|---|
| Explore (catálogo, busca, filtros, ordenação, cards) | V1 | Favoritos em V1 ficam no navegador (aviso explícito); vão para a conta em V4 |
| Template Details (Overview, Live Preview, Design Prompt, Design System, Components, Code) | V1 | Aba Components mostra os componentes do próprio template; biblioteca independente é V2 |
| Design Prompt Builder básico | V1 | Selecionar template, objetivo, tipo de projeto, modo, stack, ferramenta → prompt determinístico |
| Roadmap (timeline, kanban, changelog) | V1 (leitura) | Edição de status pelo admin em V4 |
| Component Library | V2 | |
| Design Playground | V3 | Integra ao Builder |
| My Collection, My Projects, Auth, Admin Studio, versionamento | V4 | Supabase |
| Builder completo (Quick/Detailed/Engineering, referências, exportação ZIP, histórico) | V5 | Quick e Detailed já entram em V1 se couber; Engineering em V5 |
| Comunidade | V6 | Sem pagamentos |

## 5. Escopo final da V1
1. Catálogo com **45 estilos planejados** (40 da lista + 5 da categoria "3D e camadas"), dos quais **17 publicados completos**: os 12 primeiros escolhidos da lista + os 5 em 3D. Os demais aparecem só no Roadmap/backlog, nunca no Explore como se estivessem prontos.
2. Cada template publicado tem: metadata.json, DESIGN.md, PROMPT.md (modos *build from scratch* e *restyle existing*), tokens.json, ao menos um preview real (landing; dashboard quando fizer sentido), paleta, tipografia, componentes, referências e licença.
3. Explore com busca instantânea, filtros (categoria, estilo visual, tipo de aplicação, tema), ordenação (recentes, A–Z, favoritos), Copy Prompt e View Demo no card.
4. Página de template com as 6 abas; preview em iframe com sandbox, alternância de viewport e tema, tela cheia.
5. Exportações: Copy Prompt, Download DESIGN.md, tokens.json, CSS variables, Tailwind tokens.
6. Design Prompt Builder básico com motor determinístico, sem API de IA.
7. Página Roadmap alimentada pela mesma fonte de dados do PRODUCT_ROADMAP.md.
8. Deploy na Vercel (plano gratuito).

Fora da V1: login, banco de dados, Admin Studio, coleções, histórico de prompts, upload de imagens de referência.

## 6. Requisitos não funcionais
- Acessibilidade WCAG 2.2 AA: contraste, teclado, foco visível, `prefers-reduced-motion`.
- Previews carregados sob demanda (lazy) e isolados (iframe `sandbox`), nunca todos ao mesmo tempo.
- Nenhum código externo arbitrário executado; Markdown renderizado com sanitização.
- Estados de loading, vazio e erro em toda lista.
- Nenhuma chave administrativa no frontend; nenhum serviço pago sem aprovação.

## 7. Conflitos e sobreposições encontrados (e decisão)

| # | Conflito | Decisão |
|---|---|---|
| 1 | "Template Details > Components" e "Component Library" se sobrepõem | Componentes de um template são variantes estilizadas de componentes base da biblioteca; uma única tabela `components` com `template_id` opcional |
| 2 | Favoritos em V1 exigem conta, mas auth é V4 | V1 guarda no navegador com aviso; V4 migra para a conta |
| 3 | Roadmap na app vs PRODUCT_ROADMAP.md podem divergir | Uma fonte: `content/roadmap/roadmap.json`; o .md é gerado por script e conferido em teste |
| 4 | "Use shadcn/ui" vs registro do shadcn inacessível neste ambiente de build | Componentes escritos no padrão shadcn (Radix + CVA + Tailwind, licença MIT) dentro de `src/components/ui`; dá para rodar o CLI depois sem conflito |
| 5 | Estrutura `templates/<slug>/` do prompt vs código-fonte | Conteúdo em `content/templates/<slug>/`, separado do código; mesma estrutura interna |
| 6 | "Referências originais" vs "não copiar conteúdo proprietário" | Referência = nome + link + o que inspirou; nunca imagem, texto ou código de terceiros |
| 7 | 12 estilos completos vs 5 templates 3D já existentes | Os 5 entram como categoria "3D e camadas", publicados só depois de ganharem DESIGN.md, PROMPT.md e tokens |
| 8 | Fases técnicas (1–6) vs versões de produto (V1–V6) | Fases 1–2 entregam a V1; ROADMAP.md acompanha fases, PRODUCT_ROADMAP.md acompanha versões |
| 10 | Ordenar por popularidade sem dado real de uso | Fica para a V4 (quando houver contagem de uso); V1 ordena por recentes, A a Z e favoritos |
| 9 | Paleta sugerida #8B5CF6 com texto branco tem contraste 4,2:1 | Botão primário usa #7C3AED (5,7:1); #8B5CF6 e #A78BFA ficam para destaques e links no escuro |

## 8. Critérios de aceitação da V1
- [ ] 17 templates publicados passam na validação de schema e têm preview real.
- [ ] Busca e filtros respondem em menos de 100 ms com 45 itens.
- [ ] Copy Prompt copia o texto inteiro; DESIGN.md e tokens baixam e batem com o que a tela mostra.
- [ ] Builder gera prompt com valores reais de tokens do template escolhido, sem chamar API.
- [ ] Nenhuma página rola para o lado em 390 px; navegação inteira por teclado.
- [ ] `lint`, `typecheck`, `test` e `build` passam.
