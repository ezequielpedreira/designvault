import { ComingSoon } from "@/components/page/coming-soon";
export const metadata = { title: "Playground" };
export default function Page() {
  return (
    <ComingSoon
      title="Design Playground"
      module="playground"
      version="v3"
      intro="Ajuste cores, fontes, raios, espaçamentos e sombras de um template e veja o resultado em tempo real."
    />
  );
}
