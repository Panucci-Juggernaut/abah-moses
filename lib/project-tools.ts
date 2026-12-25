import type { Project } from "@/types/project";

export type ToolUsage = {
  tool: string;
  /** Projects that use the tool. */
  total: number;
  /** Of those, projects that also use the selected tool (all of them if none is selected). */
  highlighted: number;
};

export function usesTool(project: Project, tool: string | null) {
  return tool === null || project.tools.includes(tool);
}

/** Tool counts across projects, most used first, cross-highlighted by the selected tool. */
export function getToolUsage(projects: Project[], selected: string | null): ToolUsage[] {
  const tools = [...new Set(projects.flatMap((p) => p.tools))];
  return tools
    .map((tool) => {
      const using = projects.filter((p) => usesTool(p, tool));
      return {
        tool,
        total: using.length,
        highlighted: using.filter((p) => usesTool(p, selected)).length,
      };
    })
    .sort((a, b) => b.total - a.total);
}
