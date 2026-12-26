import HeaderMenus from "@/components/layout/header-menus";
import Logo from "@/components/layout/logo";
import NavLinks from "@/components/layout/nav-links";
import ThemeToggle from "@/components/layout/theme-toggle";
import styles from "./header.module.css";

export default function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <div className={styles.brand}>
          <Logo />
        </div>
        <div className={styles.wide}>
          <NavLinks />
          <ThemeToggle />
        </div>
        <div className={styles.compact}>
          <HeaderMenus />
        </div>
      </div>
    </header>
  );
}
