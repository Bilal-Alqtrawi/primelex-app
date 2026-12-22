"use client";

import { createContext, useContext, useRef, useState, useTransition, type ReactNode } from "react";
import { useRouter } from "next/navigation";

interface ListNavigationValue {
  /** The list URL being loaded, so controls can show the new choice at once. */
  target: string | null;
  /** Opens another list URL and keeps the current articles in place until the new ones are ready. */
  go: (url: string, options?: { replace?: boolean; toTop?: boolean }) => void;
}

const ListNavigationContext = createContext<ListNavigationValue | null>(null);

/** Marks the start of the list, where changing page scrolls to. */
export const LIST_ID = "articles";

export function ListNavigation({ children }: { children: ReactNode }) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [scrolling, setScrolling] = useState(false);
  const [url, setUrl] = useState<string | null>(null);
  const latest = useRef(0);

  const go: ListNavigationValue["go"] = async (next, { replace, toTop } = {}) => {
    const id = ++latest.current;
    setUrl(next);
    if (toTop) {
      setScrolling(true);
      router.prefetch(next);
      await scrollToList();
      // A later click took over.
      if (id !== latest.current) return;
    }
    setScrolling(false);
    startTransition(() => router[replace ? "replace" : "push"](next, { scroll: false }));
  };

  return (
    <ListNavigationContext value={{ target: scrolling || isPending ? url : null, go }}>
      {children}
    </ListNavigationContext>
  );
}

export function useListNavigation() {
  const value = useContext(ListNavigationContext);
  if (!value) throw new Error("useListNavigation must be used inside ListNavigation");
  return value;
}

/** Resolves when the scroll ends. Swapping a long list for a short one before that would make the page jump. */
function scrollToList() {
  return new Promise<void>((resolve) => {
    const list = document.getElementById(LIST_ID);
    if (!list) return resolve();
    // Already there: no scroll would start, so no scrollend would come.
    const distance =
      list.getBoundingClientRect().top - parseFloat(getComputedStyle(list).scrollMarginTop);
    if (Math.abs(distance) < 2) return resolve();
    const done = () => {
      clearTimeout(timer);
      document.removeEventListener("scrollend", done);
      resolve();
    };
    const timer = setTimeout(done, 900);
    document.addEventListener("scrollend", done);
    list.scrollIntoView({ block: "start" });
  });
}
