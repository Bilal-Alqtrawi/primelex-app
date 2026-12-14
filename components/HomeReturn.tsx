"use client";

import { useLayoutEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import Logo from "./Logo";
import styles from "./HomeReturn.module.css";

export default function HomeReturn() {
  const path = usePathname().replace(/^\/ar(?=\/|$)/, "") || "/";
  const previous = useRef(path);
  const overlay = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const returning = path === "/" && previous.current.startsWith("/services/");
    previous.current = path;
    const node = overlay.current;
    if (!node || !returning || matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    node.classList.add(styles.play);
    return () => node.classList.remove(styles.play);
  }, [path]);

  return (
    <div ref={overlay} className={styles.overlay} aria-hidden="true">
      <div className={styles.mark}>
        <Logo className="size-14" />
      </div>
    </div>
  );
}
