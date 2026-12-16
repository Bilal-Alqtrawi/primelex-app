import { useEffect, type RefObject } from "react";

/**
 * Sets `data-visible` on animated elements while they are on screen, which starts
 * `Reveal` entrances and runs the looping effects. The first section of <main> is
 * above the fold, so its `Reveal`s are skipped.
 */
export function useVisibility(root: RefObject<HTMLElement | null>) {
  useEffect(() => {
    if (!root.current || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        entry.target.toggleAttribute("data-visible", entry.isIntersecting);
        if (entry.isIntersecting && entry.target.hasAttribute("data-reveal")) {
          observer.unobserve(entry.target);
        }
      }
    });
    const observe = (selector: string) =>
      root.current
        ?.querySelectorAll(selector)
        .forEach((node) => observer.observe(node));
    if (
      matchMedia("(hover: hover) and (prefers-reduced-motion: no-preference)")
        .matches
    ) {
      observe(
        "main > section:not(:first-child) [data-reveal], footer [data-reveal], .animate-logo-aura",
      );
    }
    observe(".nash-orbit-btn, [data-loop]");
    return () => observer.disconnect();
  }, [root]);
}
