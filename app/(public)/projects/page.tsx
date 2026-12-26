import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Power BI dashboards and SQL analyses by Moses Abah: credit risk, customer intelligence, revenue leakage, churn and more.",
};

// Intentionally empty for now: the projects layout is still to be designed.
export default function ProjectsPage() {
  return (
    <div className={styles.page}>
      <Button variant="ghost" nativeButton={false} render={<Link href="/" />} className={styles.back}>
        <ArrowLeft data-icon="inline-start" /> Home
      </Button>

      <h1 className={styles.title}>Projects</h1>
    </div>
  );
}
