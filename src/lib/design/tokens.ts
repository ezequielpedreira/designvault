import type { DesignTokens, TemplateMetadata } from "@/lib/content/schema";

/** Tudo que os exportadores precisam: tokens + tema padrão. Funciona no servidor e no cliente. */
export type StyleSource = {
  slug: string;
  name: string;
  theme: TemplateMetadata["theme"];
  tokens: DesignTokens;
};

export const kebab = (s: string) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

export function defaultMode(src: StyleSource): "light" | "dark" {
  if (src.theme === "dark") return "dark";
  return "light";
}

export function colorValue(
  c: DesignTokens["colors"][number],
  mode: "light" | "dark",
) {
  return (
    mode === "dark" ? (c.dark ?? c.light) : (c.light ?? c.dark)
  ) as string;
}

export function hasMode(src: StyleSource, mode: "light" | "dark") {
  return src.theme === "both" || src.theme === mode;
}
