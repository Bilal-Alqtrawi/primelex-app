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

/** A patent: a certificate with a rosette and ribbons, the sign the firm pointed to for patents. */
export const Patent = createLucideIcon("patent", [
  ["path", { d: "M11 21H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h8l5 5v2", key: "sheet" }],
  ["path", { d: "M14 3v5h5", key: "fold" }],
  ["path", { d: "M8 9h3", key: "line-1" }],
  ["path", { d: "M8 13h2", key: "line-2" }],
  ["circle", { cx: "16.5", cy: "14.5", r: "3.5", key: "rosette" }],
  ["path", { d: "m14.6 17.4-.9 4.1 2.8-1.4 2.8 1.4-.9-4.1", key: "ribbon" }],
]);
