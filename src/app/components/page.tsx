import { ComingSoon } from "@/components/page/coming-soon";
export const metadata = { title: "Components" };
export default function Page() {
  return (
    <ComingSoon
      title="Component Library"
      module="components"
      version="v2"
      intro="Componentes reutilizáveis com preview funcional, documentação, código e prompt de implementação."
    />
  );
}
