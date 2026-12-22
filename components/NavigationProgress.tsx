"use client";

import { useEffect, useRef } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import { useLang } from "./LanguageProvider";
import Logo from "./Logo";
import styles from "./NavigationProgress.module.css";
import { PROGRESS_EVENT } from "./progress";

/** A navigation that never finishes, such as a lost connection, should not load forever. */
const GIVE_UP = 15_000;

/** Bar at the top of every page while the next one loads, joined by the turning logo if it takes a moment. */
export default function NavigationProgress() {
  const { t } = useLang();
  const label = t.loading;
  const path = usePathname();
  const params = useSearchParams();
  const root = useRef<HTMLDivElement>(null);
  const status = useRef<HTMLSpanElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => {
    const finish = () => stop(root.current, status.current, timer);
    function start() {
      const node = root.current;
      if (!node) return;
      clearTimeout(timer.current);
      node.dataset.state = "idle";
      node.getBoundingClientRect(); // Restart from zero if the last run is still fading out.
      node.dataset.state = "loading";
      if (status.current) status.current.textContent = label;
      timer.current = setTimeout(finish, GIVE_UP);
    }
    window.addEventListener(PROGRESS_EVENT, start);
    // The browser can bring this page back exactly as it was left.
    window.addEventListener("pageshow", finish);
    return () => {
      window.removeEventListener(PROGRESS_EVENT, start);
      window.removeEventListener("pageshow", finish);
      clearTimeout(timer.current);
    };
  }, [label]);

  // The new page is on screen.
  useEffect(() => stop(root.current, status.current, timer), [path, params]);

  return (
    <div ref={root} data-state="idle" className={styles.progress}>
      <div aria-hidden="true" className={styles.bar} />
      <div aria-hidden="true" className={styles.mark}>
        <Logo className="size-7" />
      </div>
      <span ref={status} role="status" className="sr-only" />
    </div>
  );
}

function stop(
  node: HTMLElement | null,
  status: HTMLElement | null,
  timer: { current: ReturnType<typeof setTimeout> | undefined },
) {
  clearTimeout(timer.current);
  if (node?.dataset.state === "loading") node.dataset.state = "done";
  if (status) status.textContent = "";
}
