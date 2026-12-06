import type { DesignGuide } from "@/lib/content/schema";
import { colorValue, defaultMode, kebab, type StyleSource } from "./tokens";

export type StyleDoc = StyleSource & {
  description: string;
  guide: DesignGuide;
  version: string;
};

const list = (xs: string[]) => xs.map((x) => `- ${x}`).join("\n");

export function paletteTable(s: StyleDoc) {
  const both = s.theme === "both";
  const head = both
    ? "| Token | Papel | Claro | Escuro |\n|---|---|---|---|"
    : "| Token | Papel | Valor |\n|---|---|---|";
  const rows = s.tokens.colors.map((c) =>
    both
      ? `| \`--color-${kebab(c.name)}\` | ${c.role} | ${(c.light ?? c.dark)!.toUpperCase()} | ${(c.dark ?? c.light)!.toUpperCase()} |`
      : `| \`--color-${kebab(c.name)}\` | ${c.role} | ${colorValue(c, defaultMode(s)).toUpperCase()} |`,
  );
  return [head, ...rows].join("\n");
}

export function typeTable(s: StyleDoc) {
  const f = s.tokens.typography.families;
  const fam = [
    `- Display: **${f.display}**`,
    `- Texto: **${f.body}**`,
    f.mono ? `- Mono: **${f.mono}**` : "",
  ]
    .filter(Boolean)
    .join("\n");
  const rows = s.tokens.typography.scale.map(
    (x) =>
      `| ${x.name} | ${x.size}px | ${x.lineHeight} | ${x.weight} | ${x.tracking ?? "0"} |`,
  );
  return `${fam}${s.tokens.typography.import ? `\n- Carregar de: ${s.tokens.typography.import}` : ""}\n\n| Nível | Tamanho | Altura de linha | Peso | Tracking |\n|---|---|---|---|---|\n${rows.join("\n")}`;
}

export function spacingText(s: StyleDoc) {
  return `Base de ${s.tokens.spacing.base}px. Escala: ${s.tokens.spacing.scale.map((v) => `${v}px`).join(", ")}.`;
}

export function gridText(s: StyleDoc) {
  const g = s.tokens.grid;
  return `${g.columns} colunas, gutter de ${g.gutter}, largura máxima de ${g.maxWidth}.\n${list(s.guide.layout)}`;
}

export function bordersText(s: StyleDoc) {
  const r = Object.entries(s.tokens.radius)
    .map(([k, v]) => `\`${k}\` ${v}`)
    .join(", ");
  const sh = Object.entries(s.tokens.shadows)
    .map(([k, v]) => `- \`${k}\`: \`${v}\``)
    .join("\n");
  return `Raios: ${r}.\nSombras:\n${sh}`;
}

export function motionText(s: StyleDoc) {
  const d = Object.entries(s.tokens.motion.durations)
    .map(([k, v]) => `\`${k}\` ${v}`)
    .join(", ");
  return `Durações: ${d}. Curva: \`${s.tokens.motion.easing}\`.\n${list(s.guide.motion)}\n- Com \`prefers-reduced-motion: reduce\`, troque animações por mudanças instantâneas.`;
}

export function componentsText(s: StyleDoc) {
  return s.guide.components
    .map(
      (c) =>
        `- **${c.name}**: ${c.spec}${c.states ? ` Estados: ${c.states}` : ""}`,
    )
    .join("\n");
}

export { list };
