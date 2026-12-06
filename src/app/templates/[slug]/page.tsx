import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Wand2 } from "lucide-react";
import {
  getPublishedTemplates,
  getTemplate,
  loadCatalog,
} from "@/lib/content/loader";
import { toStyleDoc } from "@/lib/content/summary";
import {
  restylePrompt,
  scratchPrompt,
  shortPrompt,
  styleSpec,
  toCssVariables,
  toReactButton,
  toTailwindTheme,
  toTokensJson,
} from "@/lib/design";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { CopyButton } from "@/components/ui/copy-button";
import { TemplateTabs } from "@/components/template/template-tabs";
import { THEME_LABEL } from "@/lib/content/labels";


export function generateStaticParams() {
  return getPublishedTemplates().map((t) => ({ slug: t.slug }));
}

export async function generateMetadata(props: PageProps<"/templates/[slug]">) {
  const { slug } = await props.params;
  const t = getTemplate(slug);
  return t ? { title: t.name, description: t.description } : {};
}

export default async function TemplatePage(
  props: PageProps<"/templates/[slug]">,
) {
  const { slug } = await props.params;
  const t = getTemplate(slug);
  if (!t) notFound();
  const doc = toStyleDoc(t);
  const categoryName =
    loadCatalog().categories.find((c) => c.slug === t.category)?.name ??
    t.category;
  const short = shortPrompt(doc);
  const { tokens, guide, designMd, promptMd, ...meta } = t;

  return (
    <>
      <Link
        href="/explore"
        className="mb-6 inline-flex items-center gap-2 text-small text-text-2 hover:text-text"
      >
        <ArrowLeft className="size-4" aria-hidden />
        Explore
      </Link>
      <header className="mb-8 grid gap-4 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end">
        <div className="grid gap-3">
          <div className="flex flex-wrap gap-2">
            <Badge tone="accent">{categoryName}</Badge>
            <Badge>{THEME_LABEL[t.theme]}</Badge>
            <Badge tone="outline">v{t.version}</Badge>
          </div>
          <h1 className="text-[clamp(32px,4.4vw,48px)] font-semibold leading-[1.05]">
            {t.name}
          </h1>
          <p className="max-w-[70ch] text-[16px] text-text-2">
            {t.description}
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <CopyButton
            text={short}
            label="Copy Prompt"
            copiedLabel="Prompt copiado"
            variant="primary"
          />
          <Button asChild>
            <Link href={`/builder?template=${t.slug}`}>
              <Wand2 aria-hidden />
              Usar no Builder
            </Link>
          </Button>
        </div>
      </header>
      <TemplateTabs
        d={{
          meta,
          categoryName,
          tokens,
          guide,
          files: {
            designMd,
            promptMd,
            tokensJson: toTokensJson(doc),
            css: toCssVariables(doc),
            tailwind: toTailwindTheme(doc),
            react: toReactButton(doc),
          },
          prompts: {
            full: styleSpec(doc),
            short,
            scratch: scratchPrompt(doc),
            restyle: restylePrompt(doc),
          },
        }}
      />
    </>
  );
}
