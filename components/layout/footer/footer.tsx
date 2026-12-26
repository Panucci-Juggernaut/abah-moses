import { getCurrentYear } from "@/lib/date";
import styles from "./footer.module.css";

export default async function Footer() {
  return (
    <footer className={styles.footer}>
      © {await getCurrentYear()} Moses Abah. All rights reserved.
    </footer>
  );
}
