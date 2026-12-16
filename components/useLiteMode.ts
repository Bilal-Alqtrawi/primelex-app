import { useSyncExternalStore } from "react";

/** Below about 40 frames a second, looping effects cost more than they add. */
const SLOW_FRAME_MS = 25;
const SAMPLE_FRAMES = 60;
/** Leaves hydration and the entrance animations out of the sample. */
const SETTLE_MS = 2500;

let lite: boolean | undefined;
let measured = false;

function readLite() {
  if (lite === undefined) {
    const { deviceMemory, connection, hardwareConcurrency } = navigator as Navigator & {
      deviceMemory?: number;
      connection?: { saveData?: boolean };
    };
    lite =
      hardwareConcurrency <= 4 ||
      (deviceMemory !== undefined && deviceMemory <= 4) ||
      Boolean(connection?.saveData);
  }
  return lite;
}

/** Browsers hide the GPU's real speed, so time a few frames instead, once per visit. */
function subscribe(update: () => void) {
  if (measured || readLite()) return () => {};
  const gaps: number[] = [];
  let last = 0;
  let frame = 0;

  const sample = (now: number) => {
    if (last) gaps.push(now - last);
    last = now;
    if (gaps.length < SAMPLE_FRAMES) {
      frame = requestAnimationFrame(sample);
      return;
    }
    measured = true;
    // The median ignores one-off stalls, such as a hidden tab.
    if (gaps.sort((a, b) => a - b)[SAMPLE_FRAMES / 2] > SLOW_FRAME_MS) {
      lite = true;
      update();
    }
  };

  const timer = setTimeout(() => (frame = requestAnimationFrame(sample)), SETTLE_MS);
  return () => {
    clearTimeout(timer);
    cancelAnimationFrame(frame);
  };
}

/**
 * True on weak devices: few CPU cores, little memory, data saver on, or a low measured
 * frame rate. Put it on the page root as `data-lite`; the styles are in app/globals.css.
 */
export function useLiteMode() {
  return useSyncExternalStore(subscribe, readLite, () => false);
}
