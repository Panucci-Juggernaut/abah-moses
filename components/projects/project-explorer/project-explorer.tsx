"use client";

import { useState, type CSSProperties } from "react";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { getToolUsage, usesTool } from "@/lib/project-tools";
import type { Project } from "@/types/project";
import styles from "./project-explorer.module.css";

/** Project list cross-highlighted by a bar chart of tools, like visuals in a Power BI report. */
export default function ProjectExplorer({ projects }: { projects: Project[] }) {
  const [selected, setSelected] = useState<string | null>(null);
  const usage = getToolUsage(projects, selected);
  const matches = projects.filter((p) => usesTool(p, selected)).length;

  return (
    <div className={styles.explorer}>
      <div className={styles.chart}>
        <h3 className={styles.chartTitle}>Projects by tool</h3>
        <ToggleGroup
          aria-label="Highlight projects by tool"
          className={styles.bars}
          value={selected ? [selected] : []}
          onValueChange={(v) => setSelected(v[0] ?? null)}
        >
          {usage.map(({ tool, total, highlighted }) => (
            <ToggleGroupItem
              key={tool}
              value={tool}
              aria-label={`${tool}, ${total} of ${projects.length} projects`}
              className={styles.bar}
              style={
                {
                  "--total": total / projects.length,
                  "--highlighted": highlighted / projects.length,
                } as CSSProperties
              }
            >
              <span className={styles.barLabel}>{tool}</span>
              <span className={styles.barValue}>{selected ? highlighted : total}</span>
              <span className={styles.track} />
            </ToggleGroupItem>
          ))}
        </ToggleGroup>
        <p className={styles.status} aria-live="polite">
          {selected
            ? `${matches} of ${projects.length} projects use ${selected}. Select it again to clear.`
            : "Select a tool to see where I've used it."}
        </p>
      </div>

      <ul className={styles.list}>
        {projects.map((p) => (
          <li key={p.href} className={styles.item} data-dimmed={!usesTool(p, selected)}>
            <a href={p.href} target="_blank" rel="noreferrer" className={styles.link}>
              <h3 className={styles.title}>{p.title}</h3>
              <p className={styles.body}>{p.body}</p>
              <p className={styles.tools}>{p.tools.join(", ")}</p>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
