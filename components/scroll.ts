/** Whether the page being opened should start at its top. Read once by ScrollToTop. */
let pending = false;

/** Runs at the start of every client navigation. */
export function startScroll(url: URL, type: "push" | "replace" | "traverse") {
  // Back and forward return to where the visitor was, and Next.js scrolls to a section on its own.
  pending = type !== "traverse" && url.pathname !== location.pathname && !url.hash;
}

export function takePending() {
  const value = pending;
  pending = false;
  return value;
}
