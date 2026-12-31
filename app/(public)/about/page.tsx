import type { Metadata } from "next";
import styles from "./about.module.css";

export const metadata: Metadata = {
    title: "About",
    description: "About Moses Abah: data analyst, Power BI developer and SQL enthusiast.",
};

// Intentionally empty for now: the projects layout is still to be designed.
export default function ProjectsPage() {
  return (
    <div className={styles.page}>
      <h1 className={styles.title}>About</h1>
    </div>
  );
} 