# Análise das referências

Data da análise: 2026-12-06. Objetivo: extrair **padrões** (navegação, organização, documentação, apresentação), nunca marcas, textos, imagens ou código.

## O que foi possível acessar

| Referência | Acessada? | Observação |
|---|---|---|
| Ping Design (ping.design) | Sim | Home lida |
| 21st.dev | Sim | Home lida |
| Design Prompts (designprompts.dev) | Sim | Cópia armazenada de 2026-12-06 |
| Refero Styles (styles.refero.design) | Sim | Home lida |
| awesome-design-md (VoltAgent) | Sim | README lido, licença MIT |
| Promptheus Design (design.promptheus.dev) | **Não** | O site não respondeu ao leitor nem ao navegador. Nada abaixo é atribuído a ele. Se quiser que ele pese na decisão, mande prints da home e de uma página de estilo. |
| reactbits, magicui, shadcn/ui, tweakcn, component.gallery, aceternity, ui-promptly | Não lidas nesta rodada | Conhecimento geral de mercado; serão lidas na Fase 3 (componentes) antes de qualquer uso, conferindo a licença de cada uma. |

## Padrões encontrados

### Catálogo e descoberta
- **Ação no card**: copiar o prompt direto do card, sem abrir o detalhe (Ping). Detalhe só para quem quer documentação.
- **Filtros com contagem**: chips por estilo e por tipo de site, cada um mostrando quantos itens tem (Ping, 21st).
- **Ordenação**: destaque, mais novos, A a Z (Ping).
- **Seções curadas** na home: "em alta hoje", "novos", agrupamentos temáticos (21st).
- **Busca com atalho ⌘K** sempre visível (21st, Refero).
- **Divulgação progressiva**: começar com poucos itens e expandir sob demanda (Design Prompts).

### Página de detalhe e documentação
- **Paleta com hex e exportação como variáveis CSS**, tipografia com alternativas gratuitas (Ping).
- **DESIGN.md como formato de entrega** para agentes (Ping, Refero, awesome-design-md).
- Estrutura de DESIGN.md mais citada (awesome-design-md, MIT): tema visual e atmosfera; papéis das cores; regras tipográficas; estilo dos componentes com estados; princípios de layout; profundidade e elevação; faça e não faça; comportamento responsivo; guia de prompt para o agente.
- **Prompt com valores concretos** (cores, fontes, espaçamento, movimento) que manda preservar conteúdo e marca do projeto do usuário (Ping).

### Composição de prompt
- **Fluxo guiado**: escolher modelo de página → escolher look → ver preview → gerar prompt (Design Prompts).
- **CTA duplo**: "gerar prompt" como ação principal e "editar no builder" como alternativa (Design Prompts).
- **Preview responsivo** com alternância desktop/mobile e expandir (Design Prompts).

### Componentes e código
- **Bloco de código com cabeçalho de arquivo**, numeração e realce (21st).
- **Vários caminhos de instalação**: prompt para agente, comando CLI, MCP (21st).
- **Feedback de estado** curto após ações ("copiado", "preview atualizado") (21st).

## O que o DesignVault faz diferente
1. **Biblioteca pessoal, não vitrine pública**: favoritos, coleções e projetos são o centro, não prova social nem contadores de instalação.
2. **Prompt composto, não copiado**: o Design Prompt Builder junta tokens reais do template + objetivo do projeto + stack + ferramenta de destino, de forma determinística.
3. **Um pacote coerente por template**: metadata.json, DESIGN.md, PROMPT.md e tokens.json gerados da mesma fonte, para nunca divergirem.
4. **Previews reais e isolados** em iframe com sandbox, carregados sob demanda.
5. **Estilos originais**: nenhum template reproduz uma marca existente; referências citadas são inspirações com link, sem assets.
