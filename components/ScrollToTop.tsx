"use client";

import { useEffect, useLayoutEffect } from "react";
import { usePathname } from "next/navigation";
import { takePending } from "./scroll";

/** Opens every new page at its top, and scrolls smoothly when a menu link points to the page already open. */
export default function ScrollToTop() {
  const path = usePathname();

  // Next.js sometimes keeps the previous page's scroll position.
  useLayoutEffect(() => {
    if (takePending()) window.scrollTo({ top: 0, behavior: "instant" });
  }, [path]);

  // In the capture phase, before <Link>, which skips prevented clicks. For these links Next.js
  // does not scroll at all, or scrolls to the wrong place after a visit to a #section.
  useEffect(() => {
    window.addEventListener("click", scrollWithinPage, true);
    return () => window.removeEventListener("click", scrollWithinPage, true);
  }, []);

  return null;
}

function scrollWithinPage(event: MouseEvent) {
  if (event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  // Only the menus: links inside a page, such as the article filters, decide for themselves.
  const link = (event.target as Element).closest?.<HTMLAnchorElement>(
    "header a[href], #footer a[href]",
  );
  if (!link || link.target) return;
  const { origin, pathname, search, hash, href } = link;
  if (origin + pathname + search !== location.origin + location.pathname + location.search) return;
  // A different section works with Next.js.
  if (hash && hash !== location.hash) return;

  event.preventDefault();
  if (hash) {
    document.getElementById(hash.slice(1))?.scrollIntoView();
    return;
  }
  if (href !== location.href) history.pushState(null, "", href);
  // Smooth through scroll-behavior in the styles, instant with reduced motion.
  window.scrollTo({ top: 0 });
}
