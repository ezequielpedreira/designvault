"use client";
import { Moon, Sun } from "lucide-react";
import { Button } from "@/components/ui/button";

type Theme = "dark" | "light";
const KEY = "dv-theme";

export function ThemeToggle() {
  // Sem estado: o tema vive em <html data-theme>; os ícones trocam por CSS (variante dark).
  function toggle() {
    const el = document.documentElement;
    const next: Theme = el.dataset.theme === "light" ? "dark" : "light";
    el.dataset.theme = next;
    try {
      localStorage.setItem(KEY, next);
    } catch {}
  }
  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={toggle}
      aria-label="Alternar tema claro e escuro"
      title="Alternar tema"
    >
      <Sun aria-hidden className="hidden dark:block" />
      <Moon aria-hidden className="dark:hidden" />
    </Button>
  );
}

/** Script inline: aplica o tema salvo antes da primeira pintura (sem piscar). */
export const themeScript = `try{var t=localStorage.getItem('${KEY}');document.documentElement.dataset.theme=(t==='light'||t==='dark')?t:'dark'}catch(e){document.documentElement.dataset.theme='dark'}`;
