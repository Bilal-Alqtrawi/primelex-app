export const PROGRESS_EVENT = "primelex-navigate";

/** Shows NavigationProgress. Client navigations call it on their own; call it before a full page load. */
export const startProgress = () => window.dispatchEvent(new Event(PROGRESS_EVENT));
