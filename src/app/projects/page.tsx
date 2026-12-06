import { ComingSoon } from "@/components/page/coming-soon";
export const metadata = { title: "Projects" };
export default function Page() {
  return (
    <ComingSoon
      title="My Projects"
      module="workspace"
      version="v4"
      intro="Cada projeto guarda o template escolhido, a stack, as referências, os prompts gerados e a documentação."
    />
  );
}
