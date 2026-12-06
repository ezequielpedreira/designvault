import { loadRoadmap } from "@/lib/content/loader";
import { PageHeader } from "@/components/page/page-header";
import { RoadmapView } from "@/components/roadmap/roadmap-view";

export const metadata = { title: "Roadmap" };

export default function RoadmapPage() {
  const rm = loadRoadmap();
  return (
    <>
      <PageHeader title="Roadmap">
        Para onde o DesignVault vai, versão por versão. O progresso conta só
        entregas lançadas; a mesma fonte gera o PRODUCT_ROADMAP.md.
      </PageHeader>
      <RoadmapView data={rm} />
    </>
  );
}
