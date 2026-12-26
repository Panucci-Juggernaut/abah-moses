"use client";

import { EllipsisVertical, Menu } from "lucide-react";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import NavLinks from "@/components/layout/nav-links";
import ThemeToggle from "@/components/layout/theme-toggle";
import { Button } from "@/components/ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { NAV_LINKS } from "@/lib/constants";
import styles from "./header-menus.module.css";

type HeaderMenu = "nav" | "theme";

/** Tailwind's `sm` breakpoint, where the header shows everything inline. */
const WIDE_SCREEN = "(min-width: 40rem)";

/** Small-screen header controls: navigation side panel and theme popover. */
export default function HeaderMenus() {
  const pathname = usePathname();
  const [lastPathname, setLastPathname] = useState(pathname);
  const [openMenu, setOpenMenu] = useState<HeaderMenu | null>(null);

  // Close on any page change, including browser back and forward.
  if (pathname !== lastPathname) {
    setLastPathname(pathname);
    setOpenMenu(null);
  }

  // Hiding with CSS alone would leave the side panel's scroll lock on.
  useEffect(() => {
    const query = window.matchMedia(WIDE_SCREEN);
    const onChange = () => query.matches && setOpenMenu(null);
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, []);

  // A closing menu must not clear the other one if that has just opened.
  const handleOpenChange = (menu: HeaderMenu) => (open: boolean) =>
    setOpenMenu((current) => (open ? menu : current === menu ? null : current));

  return (
    <div className={styles.menus}>
      {NAV_LINKS.length > 0 && (
        <Sheet open={openMenu === "nav"} onOpenChange={handleOpenChange("nav")}>
          <SheetTrigger
            render={<Button variant="ghost" size="icon" className={styles.trigger} />}
            aria-label="Open menu"
          >
            <Menu />
          </SheetTrigger>
          <SheetContent side="right" className={styles.sheet}>
            <SheetHeader>
              <SheetTitle>Menu</SheetTitle>
            </SheetHeader>
            <div className={styles.links}>
              <NavLinks orientation="vertical" onLinkClick={() => setOpenMenu(null)} />
            </div>
          </SheetContent>
        </Sheet>
      )}

      <Popover open={openMenu === "theme"} onOpenChange={handleOpenChange("theme")}>
        <PopoverTrigger
          render={<Button variant="ghost" size="icon" className={styles.trigger} />}
          aria-label="More options"
        >
          <EllipsisVertical />
        </PopoverTrigger>
        <PopoverContent align="end" aria-label="More options" className={styles.panel}>
          <ThemeToggle />
        </PopoverContent>
      </Popover>
    </div>
  );
}
