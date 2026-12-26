"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { NAV_LINKS } from "@/lib/constants";
import styles from "./nav-links.module.css";

type NavLinksProps = {
  orientation?: "horizontal" | "vertical";
  /** Called on every link click, including the current page's link. */
  onLinkClick?: () => void;
};

export default function NavLinks({ orientation = "horizontal", onLinkClick }: NavLinksProps) {
  const pathname = usePathname();

  return (
    <nav aria-label="Main" data-orientation={orientation} className={styles.nav}>
      {NAV_LINKS.map(({ href, label }) => {
        const isCurrent = pathname === href || pathname.startsWith(`${href}/`);
        return (
          <Link
            key={href}
            href={href}
            className={styles.link}
            aria-current={isCurrent ? "page" : undefined}
            onClick={onLinkClick}
          >
            {label}
          </Link>
        );
      })}
    </nav>
  );
}
