import { ComingSoon } from "@/components/page/coming-soon";
export const metadata = { title: "Collection" };
export default function Page() {
  return (
    <ComingSoon
      title="My Collection"
      module="workspace"
      version="v4"
      intro="Favoritos, coleções, anotações e estilos personalizados, salvos na sua conta."
    />
  );
}
