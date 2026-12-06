import { z } from "zod";

const hex = z
  .string()
  .regex(/^#([0-9a-fA-F]{6}|[0-9a-fA-F]{8})$/, "cor em hex de 6 ou 8 dígitos");
const isoDate = z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "data AAAA-MM-DD");

export const referenceSchema = z.object({
  title: z.string().min(1),
  url: z.url().optional(),
  purpose: z.string().min(1),
});

export const previewSchema = z.object({
  variant: z.enum(["landing", "dashboard", "mobile"]),
  /** Caminho a partir de /public, ex.: /previews/swiss-international/landing.html */
  path: z.string().startsWith("/previews/"),
});

export const metadataSchema = z.object({
  id: z.string().min(1),
  slug: z.string().regex(/^[a-z0-9]+(-[a-z0-9]+)*$/),
  name: z.string().min(1),
  description: z.string().min(20),
  category: z.string().min(1),
  tags: z.array(z.string()).min(1),
  appTypes: z.array(z.string()).min(1),
  visualStyles: z.array(z.string()).min(1),
  theme: z.enum(["light", "dark", "both"]),
  status: z.enum(["draft", "published", "backlog"]),
  version: z.string().regex(/^\d+\.\d+\.\d+$/),
  createdAt: isoDate,
  updatedAt: isoDate,
  license: z.string().min(1),
  features: z.array(z.string()).min(1),
  recommendedFor: z.array(z.string()).min(1),
  references: z.array(referenceSchema),
  previews: z.array(previewSchema),
  popularity: z.number().int().nonnegative().default(0),
});

export const tokensSchema = z.object({
  colors: z
    .array(
      z.object({
        name: z.string(),
        role: z.string(),
        light: hex.optional(),
        dark: hex.optional(),
      }),
    )
    .min(3)
    .refine(
      (cs) => cs.every((c) => c.light || c.dark),
      "cada cor precisa de valor claro ou escuro",
    ),
  typography: z.object({
    families: z.object({
      display: z.string(),
      body: z.string(),
      mono: z.string().optional(),
    }),
    /** URL de Google Fonts (ou outra CDN de fontes livres) usada pelos previews e pelo prompt. */
    import: z.url().optional(),
    scale: z
      .array(
        z.object({
          name: z.string(),
          size: z.number(),
          lineHeight: z.number(),
          weight: z.number(),
          tracking: z.string().optional(),
        }),
      )
      .min(3),
  }),
  spacing: z.object({ base: z.number(), scale: z.array(z.number()).min(4) }),
  radius: z.record(z.string(), z.string()),
  shadows: z.record(z.string(), z.string()),
  motion: z.object({
    durations: z.record(z.string(), z.string()),
    easing: z.string(),
  }),
  grid: z.object({
    columns: z.number(),
    gutter: z.string(),
    maxWidth: z.string(),
  }),
});

export const guideSchema = z.object({
  atmosphere: z.string().min(40),
  objective: z.string().min(20),
  principles: z.array(z.string()).min(3),
  hierarchy: z.array(z.string()).min(2),
  layout: z.array(z.string()).min(2),
  components: z
    .array(
      z.object({
        name: z.string(),
        spec: z.string(),
        states: z.string().optional(),
      }),
    )
    .min(4),
  motion: z.array(z.string()).min(1),
  responsive: z.array(z.string()).min(2),
  accessibility: z.array(z.string()).min(2),
  dos: z.array(z.string()).min(2),
  donts: z.array(z.string()).min(2),
  implementation: z.array(z.string()).min(2),
});

export type TemplateMetadata = z.infer<typeof metadataSchema>;
export type DesignGuide = z.infer<typeof guideSchema>;
export type DesignTokens = z.infer<typeof tokensSchema>;

export type Template = TemplateMetadata & {
  tokens: DesignTokens;
  guide: DesignGuide;
  designMd: string;
  promptMd: string;
};

export const roadmapStatus = z.enum([
  "backlog",
  "planned",
  "in_progress",
  "testing",
  "released",
]);
export const roadmapSchema = z.object({
  versions: z.array(
    z.object({
      id: z.string(),
      title: z.string(),
      goal: z.string(),
      features: z.array(
        z.object({
          id: z.string(),
          module: z.string(),
          title: z.string(),
          status: roadmapStatus,
        }),
      ),
    }),
  ),
  changelog: z.array(
    z.object({
      date: isoDate,
      version: z.string(),
      title: z.string(),
      body: z.string(),
    }),
  ),
});
export type Roadmap = z.infer<typeof roadmapSchema>;
export type RoadmapStatus = z.infer<typeof roadmapStatus>;

export const catalogSchema = z.object({
  categories: z.array(z.object({ slug: z.string(), name: z.string() })),
  styles: z.array(
    z.object({
      n: z.number(),
      slug: z.string(),
      name: z.string(),
      category: z.string(),
      plan: z.enum(["v1", "backlog"]),
    }),
  ),
});
export type Catalog = z.infer<typeof catalogSchema>;
