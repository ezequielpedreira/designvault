import {
  Blocks,
  Compass,
  FolderKanban,
  Library,
  Map,
  Palette,
  SlidersHorizontal,
  Wand2,
} from "lucide-react";

export type NavItem = {
  href: string;
  label: string;
  icon: typeof Compass;
  /** Versão do produto em que o módulo chega; ausente = já disponível. */
  soon?: string;
};

export const NAV: NavItem[] = [
  { href: "/explore", label: "Explore", icon: Compass },
  { href: "/builder", label: "Prompt Builder", icon: Wand2, soon: "V1" },
  { href: "/components", label: "Components", icon: Blocks, soon: "V2" },
  {
    href: "/playground",
    label: "Playground",
    icon: SlidersHorizontal,
    soon: "V3",
  },
  { href: "/collection", label: "Collection", icon: Library, soon: "V4" },
  { href: "/projects", label: "Projects", icon: FolderKanban, soon: "V4" },
  { href: "/roadmap", label: "Roadmap", icon: Map },
];

export const NAV_FOOTER: NavItem[] = [
  { href: "/system", label: "Sistema de design", icon: Palette },
];
