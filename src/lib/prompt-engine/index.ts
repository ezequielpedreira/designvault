/**
 * Motor determinístico de prompts (PRD 13.8): templates de texto + variáveis + regras
 * condicionais. Não chama nenhuma API de IA. A mesma entrada gera sempre a mesma saída.
 */
import {
  bordersText,
  componentsText,
  gridText,
  list,
  motionText,
  paletteTable,
  spacingText,
  typeTable,
  type StyleDoc,
} from "@/lib/design/sections";
import {
  APP_TYPES,
  STACKS,
  TOOLS,
  label,
  type BuilderConfig,
  type Mode,
  type Tool,
} from "./options";

export * from "./options";

const or = (v: string, fallback: string) => (v.trim() ? v.trim() : fallback);
const bullets = (text: string) =>
  text
    .split(/\n|;/)
    .map((s) => s.replace(/^[-*•\s]+/, "").trim())
    .filter(Boolean);

function stackText(c: BuilderConfig) {
  if (c.stack === "custom") return or(c.customStack, "[descreva a stack]");
  if (c.stack === "agent")
    return "Recomende a stack mais adequada ao objetivo e justifique em três linhas antes de começar.";
  return label(STACKS, c.stack);
}

const MODE_INTRO: Record<Mode, string> = {
  scratch: "Crie esta aplicação do zero.",
  redesign:
    "Redesenhe a aplicação existente com o estilo abaixo **sem alterar funcionalidades, rotas, dados ou regras de negócio**.",
  feature:
    "Implemente uma nova funcionalidade na aplicação existente, seguindo o estilo abaixo e os padrões de código já presentes.",
  page: "Crie uma página específica dentro da aplicação, usando o estilo abaixo e os componentes que já existirem.",
  component:
    "Crie um componente reutilizável no estilo abaixo, com variantes, estados e exemplo de uso.",
  improve:
    "Melhore a interface existente (hierarquia, espaçamento, contraste, estados) aplicando o estilo abaixo, sem mexer na lógica.",
};

const MODE_STEPS: Record<Mode, string[]> = {
  scratch: [
    "Crie DESIGN.md e theme.css com os tokens antes de qualquer tela",
    "Monte layout base, navegação e componentes fundamentais",
    "Construa as funcionalidades em ordem de importância, uma por vez",
    "Revise responsividade, acessibilidade e estados vazios/erro/loading",
  ],
  redesign: [
    "Leia a estrutura atual e liste componentes e estilos globais",
    "Crie theme.css e substitua valores avulsos pelos tokens",
    "Restyle componente por componente, sem renomear props",
    "Compare antes e depois em desktop e 390 px e liste o que mudou",
  ],
  feature: [
    "Leia como as funcionalidades atuais são organizadas",
    "Reaproveite componentes existentes; crie novos só no estilo do DESIGN.md",
    "Implemente com estados de loading, vazio e erro",
    "Escreva testes para a regra principal",
  ],
  page: [
    "Confirme rota, dados e componentes disponíveis",
    "Monte a página seguindo o grid e a hierarquia do estilo",
    "Cubra estados de loading, vazio e erro",
  ],
  component: [
    "Defina a API (props, variantes, tamanhos)",
    "Implemente estados: padrão, hover, foco, ativo, desabilitado, carregando",
    "Entregue exemplo de uso e documentação curta",
  ],
  improve: [
    "Faça um diagnóstico: hierarquia, contraste, espaçamento, alvos de toque",
    "Aplique os tokens e regras do estilo",
    "Liste as melhorias feitas e as que dependem de mudança funcional",
  ],
};

const TOOL_NOTES: Record<Tool, string[]> = {
  "claude-code": [
    "Crie um CLAUDE.md que mande seguir o DESIGN.md e rode lint, testes e build ao fim de cada etapa",
    "Trabalhe em etapas pequenas e confirme cada uma antes de seguir",
  ],
  codex: [
    "Crie um AGENTS.md que mande seguir o DESIGN.md e rodar lint, testes e build",
    "Faça mudanças pequenas e verificáveis por commit",
  ],
  cursor: [
    "Crie .cursor/rules/design.mdc com os tokens e as restrições visuais deste prompt",
    "Use o DESIGN.md como contexto fixo nas próximas conversas",
  ],
  lovable: [
    "Comece pela página principal e só depois peça as demais",
    "Coloque os tokens no index.css como variáveis e use-os no Tailwind",
  ],
  bolt: [
    "Comece pela página principal e só depois peça as demais",
    "Coloque os tokens num arquivo de tema global antes de gerar componentes",
  ],
  v0: [
    "Gere primeiro o layout e os componentes base com os tokens",
    "Use Tailwind com as variáveis do theme.css",
  ],
  replit: [
    "Crie theme.css e DESIGN.md na raiz antes do código das telas",
    "Rode o app e confira desktop e mobile a cada etapa",
  ],
  universal: [
    "Crie theme.css e DESIGN.md antes de escrever telas",
    "Use só os tokens definidos; nada de cores ou fontes avulsas",
  ],
};

const ARCH: Record<string, string[]> = {
  saas: [
    "Autenticação, área logada com sidebar, páginas de configurações e cobrança",
    "Separar camada de dados (API ou server actions) da interface",
  ],
  dashboard: [
    "Camada de consultas separada dos componentes de gráfico",
    "Filtros de período na URL para links compartilháveis",
  ],
  education: [
    "Entidades: cursos, módulos, aulas, exercícios e progresso do aluno",
    "Progresso salvo por usuário e retomada de onde parou",
  ],
  productivity: [
    "Entidades principais com CRUD completo e atalhos de teclado",
    "Busca global e estados otimistas",
  ],
  finance: [
    "Valores em centavos (inteiros) e formatação com Intl.NumberFormat",
    "Histórico imutável de transações",
  ],
  ecommerce: [
    "Catálogo, carrinho persistente, checkout e pedidos",
    "Preço e estoque validados no servidor",
  ],
  marketplace: [
    "Perfis de vendedor e comprador, anúncios, busca com filtros e mensagens",
    "Moderação de anúncios",
  ],
  landing: [
    "Página estática rápida, seções independentes e formulário com validação",
    "SEO básico (título, descrição, Open Graph)",
  ],
  portfolio: [
    "Projetos como conteúdo (Markdown/JSON) e página por projeto",
    "Imagens otimizadas e carregadas sob demanda",
  ],
  mobile: [
    "Navegação por abas, estados offline e alvos de toque de 44 px",
    "Telas desenhadas primeiro para 390 px",
  ],
  gamification: [
    "Entidades: usuário, XP, nível, conquistas, sequência e ranking",
    "Regras de pontuação no servidor",
  ],
  admin: [
    "Tabelas com paginação, filtros e ações em lote",
    "Permissões por papel",
  ],
  custom: ["Descreva as entidades principais e as telas antes de codar"],
};

function header(doc: StyleDoc, c: BuilderConfig) {
  return `# ${or(c.projectName, "[nome do projeto]")} — prompt de implementação

> Gerado pelo Design Prompt Builder do DesignVault com o estilo **${doc.name}** (versão ${doc.version}), para ${label(TOOLS, c.tool)}.`;
}

function context(c: BuilderConfig) {
  return `Projeto: ${or(c.projectName, "[nome do projeto]")}
Tipo: ${label(APP_TYPES, c.appType)}
Descrição: ${or(c.description, "[descreva a aplicação em uma frase]")}
Idioma da interface: ${or(c.language, "Português (Brasil)")}`;
}

function featuresList(c: BuilderConfig) {
  const f = bullets(c.features);
  return f.length ? list(f) : "- [liste as funcionalidades esperadas]";
}

function acceptance(c: BuilderConfig) {
  const f = bullets(c.features);
  return list([
    ...f.slice(0, 6).map((x) => `${x} funcionando de ponta a ponta`),
    "Todas as cores, fontes, raios e sombras vêm dos tokens do estilo",
    "Nada rola para o lado em 390 px; navegação completa por teclado",
    "Estados de loading, vazio e erro em toda lista e formulário",
    c.mode === "redesign" || c.mode === "improve"
      ? "Nenhuma funcionalidade existente mudou de comportamento"
      : "Lint, testes e build passam",
  ]);
}

export function buildPrompt(doc: StyleDoc, c: BuilderConfig): string {
  const g = doc.guide;
  if (c.level === "quick") {
    const f = doc.tokens.typography.families;
    const cores = doc.tokens.colors
      .slice(0, 6)
      .map(
        (x) => `${x.role.toLowerCase()} ${(x.light ?? x.dark)!.toUpperCase()}`,
      )
      .join(", ");
    return `${header(doc, c)}

${MODE_INTRO[c.mode]} ${or(c.description, "")}
Objetivo: ${or(c.goal, "[objetivo principal]")}. Público: ${or(c.audience, "[público-alvo]")}. Stack: ${stackText(c)}.

Funcionalidades:
${featuresList(c)}

Estilo "${doc.name}": ${g.atmosphere}
Cores: ${cores}. Fontes: ${f.display === f.body ? f.display : `${f.display} (títulos) e ${f.body} (texto)`}. ${spacingText(doc)} Raios: ${Object.values(doc.tokens.radius).join(", ")}.
Regras: ${g.principles.join("; ")}.
Evite: ${g.donts.join("; ")}.
${TOOL_NOTES[c.tool].map((x) => `- ${x}`).join("\n")}`;
  }

  return `${header(doc, c)}

${MODE_INTRO[c.mode]}

## 1. Contexto do projeto
${context(c)}

## 2. Objetivo da aplicação
${or(c.goal, "[objetivo principal]")}

## 3. Público-alvo
${or(c.audience, "[quem vai usar]")}

## 4. Funcionalidades esperadas
${featuresList(c)}

## 5. Referências visuais
- Estilo principal: **${doc.name}** (DesignVault). Siga as seções 6 a 10 à risca; elas trazem os valores reais.
- Não use outras referências visuais que conflitem com estes tokens.

## 6. Identidade visual
${g.atmosphere}

Objetivo do design: ${g.objective}

Princípios:
${list(g.principles)}

## 7. Design tokens
${paletteTable(doc)}

Espaçamento: ${spacingText(doc)}

${bordersText(doc)}

## 8. Tipografia
${typeTable(doc)}

Hierarquia:
${list(g.hierarchy)}

## 9. Componentes
${componentsText(doc)}

## 10. Layout e navegação
${gridText(doc)}

${motionText(doc)}

## 11. Stack tecnológica
${stackText(c)}

## 12. Responsividade
${list(g.responsive)}

## 13. Acessibilidade
${list([...g.accessibility, "Foco visível em todo elemento interativo", "Respeite prefers-reduced-motion"])}

## 14. Arquitetura sugerida
${list(ARCH[c.appType] ?? ARCH.custom)}

## 15. Segurança
${list(["Nunca exponha chaves secretas no cliente; use variáveis de ambiente no servidor", "Valide entradas no servidor e sanitize conteúdo de usuário antes de exibir", "Controle de acesso por usuário nos dados privados"])}

## 16. Estratégia de implementação
${list([...MODE_STEPS[c.mode], ...TOOL_NOTES[c.tool], ...g.implementation])}

## 17. Critérios de aceitação
${acceptance(c)}

## 18. Restrições e boas práticas
${list([...g.donts, "Não invente dados, depoimentos ou números; use conteúdo de exemplo marcado como tal", "Não adicione dependências pagas sem aprovação"])}
`;
}
