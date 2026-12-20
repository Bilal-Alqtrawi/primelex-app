import { createLucideIcon } from "lucide-react";

/** Lucide has no trademark or registered sign, so these are drawn on Lucide's 24px grid
 *  (circle of radius 10, like its Copyright icon) and inherit its stroke and size props. */

/** ™ in a circle. */
export const Trademark = createLucideIcon("trademark", [
  ["circle", { cx: "12", cy: "12", r: "10", key: "circle" }],
  ["path", { d: "M6.5 9.5h5", key: "t-bar" }],
  ["path", { d: "M9 9.5v5.5", key: "t-stem" }],
  ["path", { d: "M13 15V9.5l2.25 3 2.25-3V15", key: "m" }],
]);

/** ® in a circle. */
export const Registered = createLucideIcon("registered", [
  ["circle", { cx: "12", cy: "12", r: "10", key: "circle" }],
  ["path", { d: "M9.5 17V7h3a3 3 0 0 1 0 6h-3", key: "r-bowl" }],
  ["path", { d: "m12.5 13 3 4", key: "r-leg" }],
]);
