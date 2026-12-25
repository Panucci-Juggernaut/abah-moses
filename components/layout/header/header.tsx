import Link from "next/link";
import { APP_NAME } from "@/lib/constants";
import NavLinks from "@/components/layout/nav-links";
import ThemeToggle from "@/components/layout/theme-toggle";
import styles from "./header.module.css";

export default function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <Link href="/" className={styles.brand}>
          {APP_NAME}
        </Link>
        <div className={styles.links}>
          <NavLinks />
        </div>
        <ThemeToggle />
      </div>
    </header>
  );
}
