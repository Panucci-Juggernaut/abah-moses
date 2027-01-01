import type { Metadata } from "next";
import { redirect, unstable_rethrow } from "next/navigation";
import { Suspense } from "react";
import LoginForm from "@/components/admin/login-form";
import { getCurrentOwner } from "@/lib/dal";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Sign in",
  robots: { index: false, follow: false },
};

export default function LoginPage() {
  return (
    <main className={styles.page}>
      <LoginForm />
      <Suspense fallback={null}>
        <RedirectIfSignedIn />
      </Suspense>
    </main>
  );
}

/** Uses the full session check: trusting the cookie alone could loop with /admin after a password reset. */
async function RedirectIfSignedIn() {
  try {
    if (await getCurrentOwner()) redirect("/admin");
  } catch (error) {
    unstable_rethrow(error); // Redirects and other Next.js control flow
    console.error("Could not check the session on the login page", error);
  }
  return null;
}
