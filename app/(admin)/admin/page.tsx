import type { Metadata } from "next";
import { Suspense } from "react";
import { requireOwner } from "@/lib/dal";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Admin",
  robots: { index: false, follow: false },
};

export default function AdminPage() {
  return (
    <>
      <h1 className={styles.title}>Admin</h1>
      <Suspense fallback={<p className={styles.note}>Loading…</p>}>
        <SignedInAs />
      </Suspense>
    </>
  );
}

async function SignedInAs() {
  const owner = await requireOwner();
  return <p className={styles.note}>Signed in as {owner.name ?? owner.email}</p>;
}
