import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import {
  catalogSchema,
  metadataSchema,
  roadmapSchema,
  tokensSchema,
  guideSchema,
  type Catalog,
  type Roadmap,
  type Template,
} from "./schema";

/** Leituras síncronas de propósito: rodam no prerender do build (ver ARCHITECTURE.md). */
const ROOT = process.cwd();

export class ContentError extends Error {}

function readJson(path: string): unknown {
  try {
    return JSON.parse(readFileSync(path, "utf8"));
  } catch (e) {
    throw new ContentError(`JSON inválido em ${path}: ${(e as Error).message}`);
  }
}

export type LoadResult = {
  templates: Template[];
  skipped: { slug: string; reason: string }[];
};

/**
 * Lê content/templates/<slug>/. Um template só entra como `published` se tiver
 * metadata, tokens, DESIGN.md, PROMPT.md e todos os previews existirem em /public.
 * Erro de schema derruba o build (para não publicar coisa quebrada).
 */
export function loadTemplates(
  contentDir = join(ROOT, "content"),
  publicDir = join(ROOT, "public"),
): LoadResult {
  const dir = join(contentDir, "templates");
  const out: LoadResult = { templates: [], skipped: [] };
  if (!existsSync(dir)) return out;
  for (const slug of readdirSync(dir, { withFileTypes: true })
    .filter((d) => d.isDirectory())
    .map((d) => d.name)
    .sort()) {
    const base = join(dir, slug);
    const need = [
      "metadata.json",
      "tokens.json",
      "DESIGN.md",
      "PROMPT.md",
    ].filter((f) => !existsSync(join(base, f)));
    if (need.length) {
      out.skipped.push({ slug, reason: `faltam: ${need.join(", ")}` });
      continue;
    }
    const meta = metadataSchema.safeParse(
      readJson(join(base, "metadata.json")),
    );
    if (!meta.success)
      throw new ContentError(
        `${slug}/metadata.json: ${meta.error.issues.map((i) => `${i.path.join(".")} ${i.message}`).join("; ")}`,
      );
    if (meta.data.slug !== slug)
      throw new ContentError(
        `${slug}: slug do metadata (${meta.data.slug}) difere da pasta`,
      );
    const tokens = tokensSchema.safeParse(readJson(join(base, "tokens.json")));
    if (!tokens.success)
      throw new ContentError(
        `${slug}/tokens.json: ${tokens.error.issues.map((i) => `${i.path.join(".")} ${i.message}`).join("; ")}`,
      );
    const guide = guideSchema.safeParse(readJson(join(base, "guide.json")));
    if (!guide.success)
      throw new ContentError(
        `${slug}/guide.json: ${guide.error.issues.map((i) => `${i.path.join(".")} ${i.message}`).join("; ")}`,
      );
    if (meta.data.status !== "published") {
      out.skipped.push({ slug, reason: `status ${meta.data.status}` });
      continue;
    }
    const missingPreview = meta.data.previews.filter(
      (p) => !existsSync(join(/*turbopackIgnore: true*/ publicDir, p.path)),
    );
    if (!meta.data.previews.length || missingPreview.length) {
      out.skipped.push({ slug, reason: "preview ausente" });
      continue;
    }
    out.templates.push({
      ...meta.data,
      tokens: tokens.data,
      guide: guide.data,
      designMd: readFileSync(join(base, "DESIGN.md"), "utf8"),
      promptMd: readFileSync(join(base, "PROMPT.md"), "utf8"),
    });
  }
  return out;
}

export function getPublishedTemplates(): Template[] {
  return loadTemplates().templates;
}

export function getTemplate(slug: string): Template | undefined {
  return getPublishedTemplates().find((t) => t.slug === slug);
}

export function loadRoadmap(contentDir = join(ROOT, "content")): Roadmap {
  return roadmapSchema.parse(
    readJson(join(contentDir, "roadmap", "roadmap.json")),
  );
}

export function loadCatalog(contentDir = join(ROOT, "content")): Catalog {
  return catalogSchema.parse(readJson(join(contentDir, "catalog.json")));
}

export function versionProgress(v: Roadmap["versions"][number]) {
  const released = v.features.filter((f) => f.status === "released").length;
  return { released, total: v.features.length };
}
