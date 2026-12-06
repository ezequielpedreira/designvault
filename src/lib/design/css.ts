import {
  colorValue,
  defaultMode,
  hasMode,
  kebab,
  type StyleSource,
} from "./tokens";

const quoteFont = (f: string) =>
  /[\s]/.test(f) && !f.includes(",") ? `"${f}"` : f;

/** theme.css: variáveis CSS do estilo. Tema padrão em :root; o outro em [data-theme]. */
export function toCssVariables(src: StyleSource): string {
  const t = src.tokens;
  const main = defaultMode(src);
  const other = main === "light" ? "dark" : "light";
  const L: string[] = [
    `/* ${src.name} — gerado de tokens.json pelo DesignVault */`,
  ];
  if (t.typography.import) L.push(`@import url("${t.typography.import}");`, "");
  L.push(":root {");
  L.push(`  color-scheme: ${main};`);
  for (const c of t.colors)
    L.push(`  --color-${kebab(c.name)}: ${colorValue(c, main)};`);
  L.push(
    `  --font-display: ${quoteFont(t.typography.families.display)}, system-ui, sans-serif;`,
  );
  L.push(
    `  --font-body: ${quoteFont(t.typography.families.body)}, system-ui, sans-serif;`,
  );
  if (t.typography.families.mono)
    L.push(
      `  --font-mono: ${quoteFont(t.typography.families.mono)}, ui-monospace, monospace;`,
    );
  for (const s of t.typography.scale) {
    L.push(`  --text-${kebab(s.name)}: ${s.size}px;`);
    L.push(`  --leading-${kebab(s.name)}: ${s.lineHeight};`);
    L.push(`  --weight-${kebab(s.name)}: ${s.weight};`);
    if (s.tracking) L.push(`  --tracking-${kebab(s.name)}: ${s.tracking};`);
  }
  t.spacing.scale.forEach((v, i) => L.push(`  --space-${i + 1}: ${v}px;`));
  for (const [k, v] of Object.entries(t.radius))
    L.push(`  --radius-${kebab(k)}: ${v};`);
  for (const [k, v] of Object.entries(t.shadows))
    L.push(`  --shadow-${kebab(k)}: ${v};`);
  for (const [k, v] of Object.entries(t.motion.durations))
    L.push(`  --duration-${kebab(k)}: ${v};`);
  L.push(`  --ease: ${t.motion.easing};`);
  L.push(
    `  --grid-columns: ${t.grid.columns};`,
    `  --grid-gutter: ${t.grid.gutter};`,
    `  --container: ${t.grid.maxWidth};`,
  );
  L.push("}");
  if (hasMode(src, other) && src.theme === "both") {
    L.push("", `[data-theme="${other}"] {`, `  color-scheme: ${other};`);
    for (const c of t.colors)
      L.push(`  --color-${kebab(c.name)}: ${colorValue(c, other)};`);
    L.push("}");
  }
  L.push(
    "",
    "@media (prefers-reduced-motion: reduce) {",
    "  *, *::before, *::after { animation-duration: .01ms !important; transition-duration: .01ms !important; }",
    "}",
  );
  return L.join("\n") + "\n";
}

/** Bloco @theme do Tailwind CSS 4, apontando para as variáveis do theme.css. */
export function toTailwindTheme(src: StyleSource): string {
  const t = src.tokens;
  const L = [
    `/* ${src.name} — Tailwind CSS v4. Importe o theme.css antes deste bloco. */`,
    "@theme inline {",
  ];
  for (const c of t.colors)
    L.push(`  --color-${kebab(c.name)}: var(--color-${kebab(c.name)});`);
  L.push(
    "  --font-display: var(--font-display);",
    "  --font-body: var(--font-body);",
  );
  if (t.typography.families.mono) L.push("  --font-mono: var(--font-mono);");
  for (const s of t.typography.scale) {
    L.push(
      `  --text-${kebab(s.name)}: ${s.size}px;`,
      `  --text-${kebab(s.name)}--line-height: ${s.lineHeight};`,
    );
  }
  for (const [k, v] of Object.entries(t.radius))
    L.push(`  --radius-${kebab(k)}: ${v};`);
  for (const [k, v] of Object.entries(t.shadows))
    L.push(`  --shadow-${kebab(k)}: ${v};`);
  L.push("}");
  return L.join("\n") + "\n";
}

export function toTokensJson(src: StyleSource): string {
  return (
    JSON.stringify(
      {
        $schema: "designvault/tokens@1",
        name: src.name,
        slug: src.slug,
        theme: src.theme,
        ...src.tokens,
      },
      null,
      2,
    ) + "\n"
  );
}
