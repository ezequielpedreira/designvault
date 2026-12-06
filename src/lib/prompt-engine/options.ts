export const APP_TYPES = [
  ["saas", "SaaS"],
  ["dashboard", "Dashboard analítico"],
  ["education", "Plataforma educacional"],
  ["productivity", "Aplicação de produtividade"],
  ["finance", "Gestão financeira"],
  ["ecommerce", "E-commerce"],
  ["marketplace", "Marketplace"],
  ["landing", "Landing page"],
  ["portfolio", "Portfólio"],
  ["mobile", "Aplicação mobile"],
  ["gamification", "Gamificação"],
  ["admin", "Sistema administrativo"],
  ["custom", "Aplicação personalizada"],
] as const;

export const MODES = [
  ["scratch", "Criar aplicação do zero"],
  ["redesign", "Redesenhar aplicação existente"],
  ["feature", "Criar uma nova funcionalidade"],
  ["page", "Criar uma página específica"],
  ["component", "Criar um componente"],
  ["improve", "Melhorar uma interface existente"],
] as const;

export const STACKS = [
  ["nextjs", "Next.js + React + Tailwind CSS"],
  ["react", "React + Vite + Tailwind CSS"],
  ["vue", "Vue + Vite"],
  ["angular", "Angular"],
  ["html", "HTML, CSS e JavaScript"],
  ["flutter", "Flutter"],
  ["react-native", "React Native"],
  ["shadcn", "Next.js + Tailwind CSS + shadcn/ui"],
  ["custom", "Stack personalizada"],
  ["agent", "Deixar o agente recomendar"],
] as const;

export const TOOLS = [
  ["claude-code", "Claude Code"],
  ["codex", "Codex"],
  ["cursor", "Cursor"],
  ["lovable", "Lovable"],
  ["bolt", "Bolt"],
  ["v0", "v0"],
  ["replit", "Replit"],
  ["universal", "Prompt universal"],
] as const;

export type AppType = (typeof APP_TYPES)[number][0];
export type Mode = (typeof MODES)[number][0];
export type Stack = (typeof STACKS)[number][0];
export type Tool = (typeof TOOLS)[number][0];
export type Level = "quick" | "detailed";

export type BuilderConfig = {
  projectName: string;
  description: string;
  goal: string;
  audience: string;
  language: string;
  features: string;
  appType: AppType;
  mode: Mode;
  stack: Stack;
  customStack: string;
  tool: Tool;
  level: Level;
};

export const DEFAULT_CONFIG: BuilderConfig = {
  projectName: "",
  description: "",
  goal: "",
  audience: "",
  language: "Português (Brasil)",
  features: "",
  appType: "saas",
  mode: "scratch",
  stack: "nextjs",
  customStack: "",
  tool: "claude-code",
  level: "detailed",
};

export const label = <T extends readonly (readonly [string, string])[]>(
  list: T,
  key: string,
) => list.find((x) => x[0] === key)?.[1] ?? key;
