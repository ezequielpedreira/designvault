import { getPublishedTemplates, loadCatalog } from "@/lib/content/loader";
import { toSummary } from "@/lib/content/summary";
import { PageHeader } from "@/components/page/page-header";
import { ExploreView } from "@/components/catalog/explore-view";

export const metadata = { title: "Explore" };

export default function ExplorePage() {
  const templates = getPublishedTemplates();
  const catalog = loadCatalog();
  const published = new Set(templates.map((t) => t.slug));
  const backlog = catalog.styles.filter((s) => !published.has(s.slug)).length;

  return (
    <>
      <PageHeader title="Explore">
        Encontre um estilo, veja funcionando e leve o prompt, o DESIGN.md e os
        tokens para o seu projeto.
      </PageHeader>
      <ExploreView
        items={templates.map(toSummary)}
        categories={catalog.categories}
        backlog={backlog}
      />
    </>
  );
}
