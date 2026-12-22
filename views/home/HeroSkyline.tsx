import { useId } from "react";
import Logo from "@/components/Logo";
import styles from "./HeroSkyline.module.css";

/** Low-rise blocks between the landmarks: [x, width, height], on the 1200 × 260 canvas. */
const BLOCKS: [number, number, number][] = [
  [0, 46, 38],
  [44, 30, 62],
  [78, 52, 44],
  [134, 34, 78],
  [172, 40, 52],
  [430, 44, 70],
  [478, 30, 46],
  [512, 40, 88],
  [650, 44, 96],
  [698, 34, 58],
  [736, 50, 74],
  [790, 28, 48],
  [890, 46, 66],
  [940, 34, 104],
  [978, 54, 58],
  [1036, 30, 84],
  [1070, 48, 50],
  [1122, 36, 72],
  [1160, 40, 42],
];

/** Kingdom Centre: the tapering tower with the parabolic opening and its sky bridge. */
const KINGDOM =
  "M566 260L572 72C574 46 580 28 586 14H590C592 40 596 58 600 66C604 58 608 40 610 14H614C620 28 626 46 628 72L634 260Z" +
  "M593 37H607V41H593Z";
/** Al Faisaliah: the pyramid tower, its glass globe and the spire. */
const FAISALIAH = "M824 260L847 98H853L876 260Z M848.6 76L850 30L851.4 76Z";
/** KAFD: the faceted crown of the PIF tower among its angular neighbours. */
const KAFD =
  "M300 260L302 62L316 30L324 50L333 38L338 260Z" +
  "M238 260V112L262 98V260Z M268 260V142L292 128V260Z M346 260V122L370 104L380 120V260Z M390 260V156H418L424 144V260Z";

/** The Riyadh skyline at the foot of the hero: a beam from the PrimeLex mark sweeps across it,
 *  lighting each tower as it passes. Only transforms move (styles.window and styles.lit), so it
 *  costs no repaints; it pauses off screen and stands still under [data-lite] and reduced motion. */
export default function HeroSkyline() {
  const id = useId().replace(/:/g, "");
  const towers = `${id}-towers`;

  return (
    <div data-loop aria-hidden="true" className={styles.skyline}>
      <svg className={styles.base} viewBox="0 0 1200 260" preserveAspectRatio="xMidYMax slice">
        <defs>
          <linearGradient id={`${id}-fade`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="currentColor" stopOpacity=".16" />
            <stop offset="1" stopColor="currentColor" stopOpacity=".04" />
          </linearGradient>
          <linearGradient id={`${id}-lit`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" style={{ stopColor: "var(--primary)" }} stopOpacity=".95" />
            <stop offset=".55" style={{ stopColor: "var(--primary)" }} stopOpacity=".35" />
            <stop offset="1" style={{ stopColor: "var(--primary)" }} stopOpacity=".08" />
          </linearGradient>
          <pattern id={`${id}-windows`} width="8" height="10" patternUnits="userSpaceOnUse">
            <rect x="2" y="3" width="2.4" height="3" fill="#fff" opacity=".7" />
          </pattern>
          <g id={towers}>
            <path d={KINGDOM} />
            <path d={FAISALIAH} />
            <circle cx="850" cy="86" r="9" />
            <path d={KAFD} />
            {BLOCKS.map(([x, w, h]) => (
              <rect key={x} x={x} y={260 - h} width={w} height={h} />
            ))}
          </g>
        </defs>
        <use href={`#${towers}`} fill={`url(#${id}-fade)`} />
      </svg>

      {/* The beam: a window that crosses the skyline, holding a lit copy of it that moves the other way. */}
      <div className={styles.window}>
        <div className={styles.lit}>
          <span className={styles.ray} />
          <svg viewBox="0 0 1200 260" preserveAspectRatio="xMidYMax slice">
            <use href={`#${towers}`} fill={`url(#${id}-lit)`} />
            <use href={`#${towers}`} fill={`url(#${id}-windows)`} />
          </svg>
        </div>
      </div>

      <span className={styles.beacon}>
        <Logo className="size-full" />
      </span>
    </div>
  );
}
