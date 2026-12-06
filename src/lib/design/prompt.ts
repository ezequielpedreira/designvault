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
} from "./sections";
import { colorValue, defaultMode } from "./tokens";

/** As 15 seções exigidas para um prompt de design (PRD, seção 7). */
export function styleSpec(s: StyleDoc): string {
  const g = s.guide;
  return `### 1. Contexto visual
${g.atmosphere}

### 2. Objetivo do design
${g.objective}

### 3. Princípios de composição
${list(g.principles)}

### 4. Paleta de cores
${paletteTable(s)}

### 5. Tipografia e tamanhos
${typeTable(s)}

### 6. Hierarquia visual
${list(g.hierarchy)}

### 7. Espaçamentos
${spacingText(s)}

### 8. Sistema de grid
${gridText(s)}

### 9. Componentes
${componentsText(s)}

### 10. Bordas e sombras
${bordersText(s)}

### 11. Animações
${motionText(s)}

### 12. Responsividade
${list(g.responsive)}

### 13. Acessibilidade
${list(g.accessibility)}

### 14. Restrições visuais
${list(g.donts)}

### 15. Instruções de implementação
${list(g.implementation)}
- Declare os tokens como variáveis CSS (\`--color-*\`, \`--font-*\`, \`--text-*\`, \`--space-*\`, \`--radius-*\`, \`--shadow-*\`) e use só elas.`;
}

export function shortPrompt(s: StyleDoc): string {
  const m = defaultMode(s);
  const cores = s.tokens.colors
    .slice(0, 6)
    .map((c) => `${c.role.toLowerCase()} ${colorValue(c, m).toUpperCase()}`)
    .join(", ");
  const f = s.tokens.typography.families;
  const r = Object.values(s.tokens.radius)[0];
  return `Use o estilo "${s.name}": ${s.guide.atmosphere.split(". ")[0].replace(/\.$/, "")}. Cores: ${cores}. Fontes: ${f.display === f.body ? `${f.display} em tudo` : `${f.display} nos títulos e ${f.body} no texto`}. Raio principal ${r}, espaçamento em múltiplos de ${s.tokens.spacing.base}px. Regras: ${s.guide.principles.slice(0, 3).join("; ")}. Evite: ${s.guide.donts.slice(0, 2).join("; ")}.`;
}

export function scratchPrompt(s: StyleDoc): string {
  return `Crie uma aplicação nova usando o estilo visual "${s.name}" descrito abaixo.

Aplicação: [descreva o que ela faz, para quem e as funcionalidades principais]
Stack: [ex.: Next.js + Tailwind CSS, ou deixe o agente recomendar]

Antes de escrever telas, crie um theme.css com os tokens abaixo e um DESIGN.md com este conteúdo na raiz do projeto. Depois construa as páginas usando só esses tokens.

${styleSpec(s)}`;
}

export function restylePrompt(s: StyleDoc): string {
  return `Aplique o estilo visual "${s.name}" a este projeto existente **sem alterar funcionalidades, rotas, dados, textos ou regras de negócio**.

Passos:
1. Leia a estrutura atual (componentes, estilos globais, tema) antes de mudar qualquer coisa.
2. Crie um theme.css com os tokens abaixo e troque cores, fontes, raios e sombras avulsos por essas variáveis.
3. Ajuste os componentes existentes para seguir as regras da seção 9, sem renomear props nem mudar comportamento.
4. Confira desktop e mobile (390 px), navegação por teclado e contraste.
5. Liste no fim o que foi alterado e o que ficou fora por depender de mudança funcional.

${styleSpec(s)}`;
}

export function toPromptMd(s: StyleDoc): string {
  return `# PROMPT.md — ${s.name}

> Gerado de \`tokens.json\` e \`guide.json\` pelo DesignVault (versão ${s.version}). Edite as fontes, não este arquivo.

## Prompt resumido
${shortPrompt(s)}

## Prompt completo
${styleSpec(s)}

## Build from scratch
${scratchPrompt(s)}

## Restyle existing project
${restylePrompt(s)}
`;
}
