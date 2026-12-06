import { getPublishedTemplates } from "@/lib/content/loader";
import { toStyleDoc, toSummary } from "@/lib/content/summary";
import { PageHeader } from "@/components/page/page-header";
import {
  BuilderView,
  type BuilderTemplate,
} from "@/components/builder/builder-view";

export const metadata = { title: "Prompt Builder" };

export default function BuilderPage() {
  const templates: BuilderTemplate[] = getPublishedTemplates().map((t) => {
    const s = toSummary(t);
    return {
      doc: toStyleDoc(t),
      designMd: t.designMd,
      palette: s.palette,
      fonts: s.fonts,
      previews: t.previews,
    };
  });
  return (
    <>
      <PageHeader title="Design Prompt Builder">
        Escolha um estilo, conte o que vai construir e leve um prompt completo,
        com os tokens reais do estilo, para a sua ferramenta de IA.
      </PageHeader>
      <BuilderView templates={templates} />
    </>
  );
}
