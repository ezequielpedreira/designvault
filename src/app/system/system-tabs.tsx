"use client";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const TABS = [
  "Overview",
  "Live Preview",
  "Design Prompt",
  "Design System",
  "Components",
  "Code",
];

export function SystemTabs() {
  return (
    <Tabs defaultValue={TABS[0]}>
      <TabsList aria-label="Abas da página de template">
        {TABS.map((t) => (
          <TabsTrigger key={t} value={t}>
            {t}
          </TabsTrigger>
        ))}
      </TabsList>
      {TABS.map((t) => (
        <TabsContent key={t} value={t}>
          <p className="text-text-2">
            Conteúdo da aba {t}. Use as setas do teclado para trocar de aba.
          </p>
        </TabsContent>
      ))}
    </Tabs>
  );
}
