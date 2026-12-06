import { ComingSoon } from "@/components/page/coming-soon";
export const metadata = { title: "Prompt Builder" };
export default function Page() {
  return (
    <ComingSoon
      title="Design Prompt Builder"
      module="builder"
      version="v1"
      intro="Combine um estilo da biblioteca com o objetivo do seu projeto e gere um prompt pronto para Claude Code, Cursor, Lovable e outros. A versão básica chega na Fase 2, ainda dentro da V1."
    />
  );
}
