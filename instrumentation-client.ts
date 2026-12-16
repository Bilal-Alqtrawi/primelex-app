import { startProgress } from "./components/progress";

/** Runs at the start of every client navigation: links, router.push and back/forward. */
export function onRouterTransitionStart(url: string) {
  const { pathname, search } = new URL(url, location.href);
  // Moving to a section of the same page needs no loading state.
  if (pathname + search !== location.pathname + location.search) startProgress();
}
