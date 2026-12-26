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
    </div>
  );
}
