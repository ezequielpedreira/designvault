import Link from "next/link";
import { LayoutGrid } from "lucide-react";
import { getPublishedTemplates, loadCatalog } from "@/lib/content/loader";
import { PageHeader } from "@/components/page/page-header";
import { EmptyState } from "@/components/ui/empty-state";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export const metadata = { title: "Explore" };

export default function ExplorePage() {
  const templates = getPublishedTemplates();
  const catalog = loadCatalog();
  const v1 = catalog.styles.filter((s) => s.plan === "v1");

  return (
    <>
      <PageHeader title="Explore">
        Encontre um estilo, veja funcionando e leve o prompt, o DESIGN.md e os
        tokens para o seu projeto.
      </PageHeader>

      {templates.length === 0 ? (
        <EmptyState
          icon={<LayoutGrid />}
          title="Nenhum template publicado ainda"
          action={
            <Button asChild variant="primary">
              <Link href="/roadmap">Acompanhar no roadmap</Link>
            </Button>
          }
        >
          Os templates entram aqui só quando estiverem completos, com preview
          real, DESIGN.md, prompt e tokens. A Fase 2 publica os {v1.length}{" "}
          primeiros.
        </EmptyState>
      ) : null}

      <section aria-labelledby="em-producao" className="mt-12">
        <div className="mb-4 flex items-baseline justify-between gap-4">
          <h2 id="em-producao" className="text-h2 font-semibold">
            Em produção para a V1
          </h2>
          <span className="text-small text-text-3">
            {v1.length} de {catalog.styles.length} estilos planejados
          </span>
        </div>
        <ul className="flex flex-wrap gap-2">
          {v1.map((s) => (
            <li key={s.slug}>
              <Badge tone="outline">{s.name}</Badge>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
