import type { Metadata } from "next";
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
      <h1 className={styles.title}>Projects</h1>
    </div>
  );
}
