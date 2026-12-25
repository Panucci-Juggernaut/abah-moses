import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import ProjectCard from "@/components/projects/project-card";
import { GITHUB_URL } from "@/lib/constants";
import { projects } from "@/lib/constants/projects";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Power BI dashboards and SQL analyses by Moses Abah: credit risk, customer intelligence, revenue leakage, churn and more.",
};

export default function ProjectsPage() {
  return (
    <div className={styles.page}>
      <Button variant="ghost" nativeButton={false} render={<Link href="/" />} className={styles.back}>
        <ArrowLeft data-icon="inline-start" /> Home
      </Button>

      <header className={styles.header}>
        <p className={styles.eyebrow}>All work</p>
        <h1 className={styles.title}>Projects</h1>
        <p className={styles.intro}>
          Analytics case studies across finance, retail and telecom, built with Power BI, DAX and
          SQL. Each one links to its repository with the full write-up and files.
        </p>
      </header>

      <div className={styles.grid}>
        {projects.map((p) => (
          <ProjectCard key={p.href} project={p} />
        ))}
      </div>

      <div className={styles.more}>
        <Button
          variant="outline"
          nativeButton={false}
          render={<a href={GITHUB_URL} target="_blank" rel="noreferrer" />}
        >
          More on GitHub <ExternalLink data-icon="inline-end" />
        </Button>
      </div>
    </div>
  );
}
