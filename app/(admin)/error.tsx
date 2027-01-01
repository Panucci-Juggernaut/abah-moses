"use client";

import { Button } from "@/components/ui/button";
import styles from "./error.module.css";

export default function AdminError({ retry }: { error: unknown; retry: () => void }) {
  return (
    <div role="alert" className={styles.error}>
      <p>Something went wrong. Please try again.</p>
      <Button variant="outline" onClick={() => retry()}>
        Try again
      </Button>
    </div>
  );
}
