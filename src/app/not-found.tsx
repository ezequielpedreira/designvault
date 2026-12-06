import Link from "next/link";
import { SearchX } from "lucide-react";
import { EmptyState } from "@/components/ui/empty-state";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <EmptyState
      icon={<SearchX />}
      title="Página não encontrada"
      action={
        <Button asChild variant="primary">
          <Link href="/explore">Voltar ao Explore</Link>
        </Button>
      }
    >
      O endereço pode ter mudado, ou o template ainda não foi publicado.
    </EmptyState>
  );
}
