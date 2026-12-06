import {
  colorValue,
  defaultMode,
  shortPrompt,
  type StyleDoc,
} from "@/lib/design";
import type { Template } from "./schema";

export function toStyleDoc(t: Template): StyleDoc {
  return {
    slug: t.slug,
    name: t.name,
    theme: t.theme,
    description: t.description,
    version: t.version,
    tokens: t.tokens,
    guide: t.guide,
  };
}

/** O que o Explore precisa de cada template (sem os Markdown inteiros). */
export type TemplateSummary = {
  slug: string;
  name: string;
  description: string;
  category: string;
  tags: string[];
  appTypes: string[];
  visualStyles: string[];
  theme: Template["theme"];
  createdAt: string;
  updatedAt: string;
  palette: string[];
  fonts: string;
  variants: string[];
  shortPrompt: string;
};

export function toSummary(t: Template): TemplateSummary {
  const doc = toStyleDoc(t);
  const m = defaultMode(doc);
  const f = t.tokens.typography.families;
  return {
    slug: t.slug,
    name: t.name,
    description: t.description,
    category: t.category,
    tags: t.tags,
    appTypes: t.appTypes,
    visualStyles: t.visualStyles,
    theme: t.theme,
    createdAt: t.createdAt,
    updatedAt: t.updatedAt,
    palette: t.tokens.colors.slice(0, 6).map((c) => colorValue(c, m)),
    fonts: f.display === f.body ? f.display : `${f.display} + ${f.body}`,
    variants: t.previews.map((p) => p.variant),
    shortPrompt: shortPrompt(doc),
  };
}
