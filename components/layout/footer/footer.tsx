import { getCurrentYear } from "@/lib/date";
import styles from "./footer.module.css";

export default async function Footer() {
  return (
    <footer className={styles.footer}>
      © {await getCurrentYear()} Abah Moses. All rights reserved.
    </footer>
  );
}
