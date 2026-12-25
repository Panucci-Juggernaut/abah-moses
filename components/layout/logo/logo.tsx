import Link from "next/link";
import { APP_NAME } from "@/lib/constants";
import styles from "./logo.module.css";

/** "MA" monogram inside a donut-chart ring. Links home. */
export default function Logo() {
  return (
    <Link href="/" aria-label={`${APP_NAME}, home`} className={styles.logo}>
      <svg viewBox="0 0 48 48" fill="none" aria-hidden="true" className={styles.mark}>
        <circle cx="24" cy="24" r="22" className={styles.track} />
        <circle cx="24" cy="24" r="22" pathLength="100" className={styles.arc} />
        <path d="M28 27H33.5" className={styles.crossbar} />
        {/* M and A drawn as one line, joined at the foot. */}
        <path d="M11.5 31V17L18 26L24.5 17V31L30.5 17L36.5 31" className={styles.letters} />
      </svg>
    </Link>
  );
}
