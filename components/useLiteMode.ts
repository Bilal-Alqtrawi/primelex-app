import { useSyncExternalStore } from "react";

/** Below about 40 frames a second, looping effects cost more than they add. */
const SLOW_FRAME_MS = 25;
/** A page that is smooth on average but often misses frames also feels slow. */
const LATE_FRAME_MS = 40;
const LATE_SHARE = 0.2;
const SAMPLE_FRAMES = 60;
/** Leaves hydration and the entrance animations out of the sample. */
const SETTLE_MS = 2500;
/** Later checks, taken while the visitor scrolls: at most this many, this far apart. */
const RECHECKS = 5;
const RECHECK_GAP_MS = 10_000;
/** Remembers a slow device for the visit, so its next page starts light. */
const KEY = "primelex-lite";

let lite: boolean | undefined;

function readLite() {
  if (lite === undefined) {
    const { deviceMemory, connection, hardwareConcurrency } = navigator as Navigator & {
      deviceMemory?: number;
      connection?: { saveData?: boolean };
    };
    let remembered = false;
    try {
      remembered = sessionStorage.getItem(KEY) === "1";
    } catch {}
    lite =
      remembered ||
      hardwareConcurrency <= 4 ||
      (deviceMemory !== undefined && deviceMemory <= 4) ||
      Boolean(connection?.saveData);
  }
  return lite;
}

/**
 * True when the browser draws without a graphics card: no driver, a remote desktop, or hardware
 * acceleration switched off. Browsers that block WebGL altogether are not judged by it.
 */
function drawsInSoftware() {
  const open = (failIfMajorPerformanceCaveat: boolean) => {
    const gl = document.createElement("canvas").getContext("webgl", {
      failIfMajorPerformanceCaveat,
    });
    gl?.getExtension("WEBGL_lose_context")?.loseContext();
    return gl !== null;
  };
  try {
    return !open(true) && open(false);
  } catch {
    return false;
  }
}

/** Browsers hide the device's real speed, so watch it work: once after load, then while scrolling. */
function subscribe(update: () => void) {
  if (readLite()) return () => {};
  let frame = 0;
  let sampling = false;
  let checks = 0;
  let lastCheck = 0;

  const slow = () => {
    lite = true;
    try {
      sessionStorage.setItem(KEY, "1");
    } catch {}
    stop();
    // Restyles the whole page once, so not in the middle of a scroll.
    if (typeof requestIdleCallback === "function") requestIdleCallback(update, { timeout: 2000 });
    else update();
  };

  const sample = () => {
    if (sampling) return;
    if (document.hidden) {
      lastCheck = performance.now();
      return;
    }
    sampling = true;
    const gaps: number[] = [];
    let last = 0;
    const step = (now: number) => {
      // A hidden tab gets no frames: its gap says nothing about the device.
      if (last && now - last < 1000) gaps.push(now - last);
      last = now;
      if (gaps.length < SAMPLE_FRAMES) {
        frame = requestAnimationFrame(step);
        return;
      }
      sampling = false;
      lastCheck = performance.now();
      const late = gaps.filter((gap) => gap > LATE_FRAME_MS).length / gaps.length;
      // The median ignores one-off stalls.
      const median = gaps.sort((a, b) => a - b)[SAMPLE_FRAMES / 2];
      if (median > SLOW_FRAME_MS || late > LATE_SHARE) slow();
    };
    frame = requestAnimationFrame(step);
  };

  const onScroll = () => {
    if (!lastCheck || performance.now() - lastCheck < RECHECK_GAP_MS) return;
    if (++checks >= RECHECKS) window.removeEventListener("scroll", onScroll);
    sample();
  };

  const timer = setTimeout(() => {
    if (drawsInSoftware()) slow();
    else sample();
  }, SETTLE_MS);
  window.addEventListener("scroll", onScroll, { passive: true });

  function stop() {
    clearTimeout(timer);
    cancelAnimationFrame(frame);
    window.removeEventListener("scroll", onScroll);
  }
  return stop;
}

/**
 * True on weak devices: few CPU cores, little memory, data saver on, no graphics card, or a low
 * measured frame rate. SiteMotion puts it on the page root as `data-lite`; the styles are in
 * app/globals.css and in each module.
 */
export function useLiteMode() {
  return useSyncExternalStore(subscribe, readLite, () => false);
}
