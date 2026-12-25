import { ArrowUpRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import type { Project } from "@/types/project";
import styles from "./project-card.module.css";

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <a href={project.href} target="_blank" rel="noreferrer" className={styles.link}>
      <Card className={styles.card}>
        <CardHeader>
          <p className={styles.year}>{project.year}</p>
          <CardTitle className={styles.title}>{project.title}</CardTitle>
          <CardDescription>{project.body}</CardDescription>
        </CardHeader>
        <CardFooter className={styles.footer}>
          {project.tools.map((t) => (
            <Badge key={t} variant="secondary">
              {t}
            </Badge>
          ))}
        </CardFooter>
        <ArrowUpRight className={styles.arrow} />
      </Card>
    </a>
  );
}
