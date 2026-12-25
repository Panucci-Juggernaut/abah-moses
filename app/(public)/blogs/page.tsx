import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Blogs",
  description: "Writing by Moses Abah on data analysis, Power BI and SQL.",
};

export default function BlogsPage() {
  return (
    <div className={styles.page}>
      <h1 className={styles.title}>Blogs</h1>
      <p className={styles.intro}>Writing on data analysis, Power BI and SQL.</p>

      {/* Replace with the list of posts once there are some. */}
      <section className={styles.empty}>
        <h2 className={styles.emptyTitle}>No posts yet</h2>
        <p className={styles.emptyBody}>
          Until the first one is up, the case studies show how I work through a problem.
        </p>
        <Button variant="outline" nativeButton={false} render={<Link href="/projects" />}>
          See the projects
        </Button>
      </section>
    </div>
  );
}
