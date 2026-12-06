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

/** DESIGN.md do template, no formato de 9 seções usado por agentes (tema, cores, tipografia, componentes, layout, profundidade, faça/não faça, responsivo, guia do agente). */
export function toDesignMd(s: StyleDoc): string {
  const g = s.guide;
  return `# DESIGN.md — ${s.name}

> Gerado de \`tokens.json\` e \`guide.json\` pelo DesignVault (versão ${s.version}). Edite as fontes, não este arquivo.

${s.description}

## 1. Tema visual e atmosfera
${g.atmosphere}

**Objetivo:** ${g.objective}

Princípios de composição:
${list(g.principles)}

## 2. Paleta e papéis das cores
${paletteTable(s)}

## 3. Tipografia
${typeTable(s)}

Hierarquia:
${list(g.hierarchy)}

## 4. Componentes
${componentsText(s)}

## 5. Layout
Espaçamento: ${spacingText(s)}

Grid: ${gridText(s)}

## 6. Profundidade, bordas e movimento
${bordersText(s)}

${motionText(s)}

## 7. Faça e não faça
Faça:
${list(g.dos)}

Não faça:
${list(g.donts)}

## 8. Comportamento responsivo e acessibilidade
${list(g.responsive)}

${list(g.accessibility)}

## 9. Guia rápido para o agente
${list(g.implementation)}
- Todas as cores, fontes, raios e sombras vêm das variáveis do \`theme.css\` deste estilo; não use valores avulsos.
`;
}
