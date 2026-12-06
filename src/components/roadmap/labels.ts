import type { RoadmapStatus } from "@/lib/content/schema";

export const STATUS_ORDER: RoadmapStatus[] = [
  "backlog",
  "planned",
  "in_progress",
  "testing",
  "released",
];
export const STATUS_LABEL: Record<RoadmapStatus, string> = {
  backlog: "Backlog",
  planned: "Planned",
  in_progress: "In Progress",
  testing: "Testing",
  released: "Released",
};
export const MODULE_LABEL: Record<string, string> = {
  explore: "Explore",
  templates: "Templates",
  builder: "Prompt Builder",
  roadmap: "Roadmap",
  components: "Components",
  playground: "Playground",
  workspace: "Workspace",
  admin: "Admin Studio",
  community: "Comunidade",
};
