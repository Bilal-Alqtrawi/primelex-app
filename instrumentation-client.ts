import { startProgress } from "./components/progress";
import { startScroll } from "./components/scroll";

/** Runs at the start of every client navigation: links, router.push and back/forward. */
export function onRouterTransitionStart(href: string, type: "push" | "replace" | "traverse") {
  const url = new URL(href, location.href);
  startScroll(url, type);
  // Moving to a section of the same page needs no loading state.
  if (url.pathname + url.search !== location.pathname + location.search) startProgress();
}
