import SignOutButton from "@/components/admin/sign-out-button";
import Logo from "@/components/layout/logo";
import ThemeToggle from "@/components/layout/theme-toggle";
import styles from "./layout.module.css";

// No session check here: layouts don't re-run on every navigation. Pages call
// requireOwner() themselves.
export default function AdminLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <header className={styles.header}>
        <div className={styles.inner}>
          <Logo />
          <div className={styles.controls}>
            <ThemeToggle />
            <SignOutButton />
          </div>
        </div>
      </header>
      <main className={styles.main}>{children}</main>
    </>
  );
}
