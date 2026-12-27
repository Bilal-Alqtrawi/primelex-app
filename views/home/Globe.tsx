"use client";

import { useEffect, useRef } from "react";
import { DOT_ROWS, DOT_STEP, DOT_TOP } from "./globeDots";
import styles from "./ClientMap.module.css";

export interface GlobeSpot {
  lon: number;
  lat: number;
  /** Letter of the spot's country in globeDots.ts. */
  country: string;
  /** Where the name sits around the marker, so close neighbours do not overlap. */
  side: "top" | "bottom" | "left" | "right";
  /** How far its arrow bows sideways, as a share of the radius (positive is right). */
  bend: number;
}

interface GlobeProps {
  spots: readonly GlobeSpot[];
  names: readonly string[];
  active: number;
  label: string;
  onPick: (index: number) => void;
  /** The visitor started turning the globe by hand. */
  onGrab: () => void;
}

interface View {
  lon: number;
  lat: number;
}

const RAD = Math.PI / 180;
const TURN_MS = 1300;
/** Globe radius as a share of the shorter side of the space under the mark. */
const RADIUS = 0.47;
/** Space above the globe for the PrimeLex mark, and where its arrows start, in units (see unit). */
const HEADROOM = 84;
const ARROW_START = 62;
/** Below this radius, in units, the names would cover each other, so only the active one shows. */
const CROWDED = 190;
/** Land stands this far above the ball, as a share of the radius. */
const RELIEF = 1.022;
/** Where the globe faces before it first turns to a location. */
const START: View = { lon: -25, lat: 12 };
/** Dots fade towards the edge in this many steps. */
const SHADES = 4;

/** Unit vectors of the dots, [x, y, z] in turn, grouped by country letter ("L" is other land). */
let dots: Map<string, Float32Array> | undefined;

function vector(lon: number, lat: number) {
  const ring = Math.cos(lat * RAD);
  return [ring * Math.sin(lon * RAD), Math.sin(lat * RAD), ring * Math.cos(lon * RAD)] as const;
}

function loadDots() {
  if (dots) return dots;
  const groups = new Map<string, number[]>();
  DOT_ROWS.forEach((row, index) => {
    const lat = DOT_TOP - index * DOT_STEP;
    const runs = [...row.matchAll(/([A-Z_])(\d+)/g)].map(
      ([, code, length]) => [code, Number(length)] as const,
    );
    const count = runs.reduce((sum, [, length]) => sum + length, 0);
    let position = 0;
    for (const [code, length] of runs) {
      if (code !== "_") {
        const group = groups.get(code) ?? [];
        for (let i = 0; i < length; i++) {
          group.push(...vector(-180 + (360 * (position + i)) / count, lat));
        }
        groups.set(code, group);
      }
      position += length;
    }
  });
  dots = new Map([...groups].map(([code, points]) => [code, new Float32Array(points)]));
  return dots;
}

/** Turns a unit vector to the view: x to the right, y up, z towards the visitor. */
function projector({ lon, lat }: View) {
  const sinLon = Math.sin(lon * RAD);
  const cosLon = Math.cos(lon * RAD);
  const sinLat = Math.sin(lat * RAD);
  const cosLat = Math.cos(lat * RAD);
  return (x: number, y: number, z: number) => {
    const depth = x * sinLon + z * cosLon;
    return [x * cosLon - z * sinLon, y * cosLat - depth * sinLat, y * sinLat + depth * cosLat];
  };
}

const shadeAlpha = (shade: number) => 0.35 + (0.65 * (shade + 1)) / SHADES;

/** Where the ball sits in a box of this size. */
function placeBall(width: number, height: number, unit: number) {
  const headroom = HEADROOM * unit;
  const room = height - headroom;
  return { radius: Math.min(width, room) * RADIUS, cx: width / 2, cy: headroom + room / 2 };
}

/** An arrow that leaves the mark and bows down to just short of a marker. */
function arrow(startX: number, x: number, y: number, bow: number, unit: number) {
  const startY = ARROW_START * unit;
  const gap = 14 * unit;
  const controlX = (startX + x) / 2 + bow;
  const controlY = startY + (y - startY) * 0.45;
  const length = Math.hypot(x - controlX, y - controlY) || 1;
  const endX = x - ((x - controlX) / length) * gap;
  const endY = y - ((y - controlY) / length) * gap;
  return `M${startX} ${startY} Q${controlX} ${controlY} ${endX} ${endY}`;
}

/**
 * A solid dotted globe on a canvas under the PrimeLex mark, whose arrows land on the locations at
 * their real coordinates. It turns to the active one, and can be dragged. It only draws while
 * turning, so it costs nothing at rest; reduced motion and [data-lite] jump straight to the
 * location. While moving, the dots are plain squares, many times cheaper than circles; the still
 * frame at the end has the full detail.
 */
export default function Globe({ spots, names, active, label, onPick, onGrab }: GlobeProps) {
  const box = useRef<HTMLDivElement>(null);
  const sphere = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const markers = useRef<(HTMLButtonElement | null)[]>([]);
  const arrows = useRef<(SVGGElement | null)[]>([]);
  const view = useRef<View>(START);
  const seen = useRef(false);
  /** One 16th of the root font size: 1 pixel, more on large screens, where the root size grows. */
  const unit = useRef(1);
  const frame = useRef(0);
  const current = useRef(active);
  const draw = useRef<(moving?: boolean) => void>(() => {});
  const turn = useRef(() => {});
  const drag = useRef<{ x: number; y: number; from: View } | null>(null);

  useEffect(() => {
    const node = box.current;
    const surface = canvas.current;
    const context = surface?.getContext("2d");
    if (!node || !surface || !context) return;

    let width = 0;
    let height = 0;
    const shadow = "#000";
    let land = "";
    let brand = "";

    const readColors = () => {
      const style = getComputedStyle(node);
      land = style.getPropertyValue("--foreground").trim();
      brand = style.getPropertyValue("--primary").trim();
    };

    draw.current = (moving = false) => {
      if (!width) return;
      const { radius, cx, cy } = placeBall(width, height, unit.current);
      const project = projector(view.current);
      const selected = spots[current.current].country;
      const { lon, lat } = view.current;
      const sinLon = Math.sin(lon * RAD);
      const cosLon = Math.cos(lon * RAD);
      const sinLat = Math.sin(lat * RAD);
      const cosLat = Math.cos(lat * RAD);
      context.clearRect(0, 0, width, height);

      for (const [code, points] of loadDots()) {
        const isLand = code === "L";
        const strength = isLand ? 0.42 : code === selected ? 1 : 0.62;
        const size = radius * (isLand ? 0.0062 : code === selected ? 0.0092 : 0.0074);
        const color = isLand ? land : brand;
        // A square of the same area as the dot.
        const side = size * 1.77;
        const feet = new Path2D();
        const paths = Array.from({ length: SHADES }, () => new Path2D());
        let lastShade = -1;
        context.fillStyle = color;
        for (let i = 0; i < points.length; i += 3) {
          // projector() written out: this runs for every dot, and must not allocate.
          const depth = points[i] * sinLon + points[i + 2] * cosLon;
          const z = points[i + 1] * sinLat + depth * cosLat;
          if (z <= 0.02) continue;
          const x = (points[i] * cosLon - points[i + 2] * sinLon) * radius;
          const y = (points[i + 1] * cosLat - depth * sinLat) * radius;
          const px = cx + x * RELIEF;
          const py = cy - y * RELIEF;
          const shade = Math.min(SHADES - 1, Math.floor(z * SHADES));
          if (moving) {
            if (shade !== lastShade) context.globalAlpha = strength * shadeAlpha(shade);
            lastShade = shade;
            context.fillRect(px - side / 2, py - side / 2, side, side);
            continue;
          }
          // The dot's foot on the ball, seen beside its raised top.
          const footX = cx + x;
          const footY = cy - y + size * 0.5;
          feet.moveTo(footX + size, footY);
          feet.arc(footX, footY, size, 0, Math.PI * 2);
          paths[shade].moveTo(px + size, py);
          paths[shade].arc(px, py, size, 0, Math.PI * 2);
        }
        if (moving) continue;
        context.fillStyle = shadow;
        context.globalAlpha = 0.22;
        context.fill(feet);
        context.fillStyle = color;
        paths.forEach((path, shade) => {
          context.globalAlpha = strength * shadeAlpha(shade);
          context.fill(path);
        });
      }

      spots.forEach((spot, index) => {
        const marker = markers.current[index];
        if (!marker) return;
        const [x, y, z] = project(...vector(spot.lon, spot.lat));
        const left = cx + x * radius * RELIEF;
        const top = cy - y * radius * RELIEF;
        const opacity = String(Math.min(1, Math.max(0, (z - 0.08) * 6)));
        const visibility = z > 0.08 ? "visible" : "hidden";
        marker.style.transform = `translate(${left}px, ${top}px)`;
        marker.style.opacity = opacity;
        marker.style.visibility = visibility;
        const link = arrows.current[index];
        if (!link) return;
        link.style.opacity = opacity;
        link.style.visibility = visibility;
        const d = arrow(cx, left, top, spot.bend * radius, unit.current);
        for (const path of link.children) path.setAttribute("d", d);
      });
    };

    turn.current = () => {
      cancelAnimationFrame(frame.current);
      const spot = spots[current.current];
      const from = view.current;
      // A little above the equator line of the location, so the globe keeps a natural tilt.
      const to = { lon: spot.lon, lat: spot.lat * 0.85 };
      const still =
        matchMedia("(prefers-reduced-motion: reduce)").matches ||
        document.documentElement.hasAttribute("data-lite");
      if (still) {
        view.current = to;
        draw.current();
        return;
      }
      const gap = ((((to.lon - from.lon + 180) % 360) + 360) % 360) - 180;
      const start = performance.now();
      let last = 0;
      const step = (now: number) => {
        // 60 frames a second are enough, also on 120 and 144 Hz screens.
        if (now - last < 12) {
          frame.current = requestAnimationFrame(step);
          return;
        }
        last = now;
        const progress = Math.min(1, Math.max(0, (now - start) / TURN_MS));
        const eased = 1 - (1 - progress) ** 4;
        view.current = {
          lon: from.lon + gap * eased,
          lat: from.lat + (to.lat - from.lat) * eased,
        };
        draw.current(progress < 1);
        if (progress < 1) frame.current = requestAnimationFrame(step);
      };
      frame.current = requestAnimationFrame(step);
    };

    const resize = new ResizeObserver(() => {
      const ratio = Math.min(devicePixelRatio || 1, 2);
      width = node.clientWidth;
      height = node.clientHeight;
      unit.current = parseFloat(getComputedStyle(document.documentElement).fontSize) / 16;
      if (sphere.current) {
        const { radius, cy } = placeBall(width, height, unit.current);
        sphere.current.style.width = sphere.current.style.height = `${radius * 2}px`;
        sphere.current.style.top = `${cy}px`;
        node.toggleAttribute("data-crowded", radius < CROWDED * unit.current);
      }
      surface.width = Math.round(width * ratio);
      surface.height = Math.round(height * ratio);
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      draw.current();
    });
    const theme = new MutationObserver(() => {
      readColors();
      draw.current();
    });
    const visible = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        visible.disconnect();
        seen.current = true;
        turn.current();
      },
      { threshold: 0.25 },
    );

    readColors();
    resize.observe(node);
    theme.observe(document.documentElement, { attributeFilter: ["class"] });
    visible.observe(node);
    return () => {
      cancelAnimationFrame(frame.current);
      resize.disconnect();
      theme.disconnect();
      visible.disconnect();
    };
  }, [spots]);

  useEffect(() => {
    current.current = active;
    if (seen.current) turn.current();
  }, [active]);

  return (
    <div ref={box} dir="ltr" className={styles.globe}>
      <div ref={sphere} aria-hidden="true" className={styles.sphere} />
      <canvas
        ref={canvas}
        role="img"
        aria-label={label}
        className={styles.canvas}
        onPointerDown={(event) => {
          if (event.button !== 0) return;
          cancelAnimationFrame(frame.current);
          event.currentTarget.setPointerCapture(event.pointerId);
          drag.current = { x: event.clientX, y: event.clientY, from: view.current };
          onGrab();
        }}
        onPointerMove={(event) => {
          if (!drag.current || !box.current) return;
          const { x, y, from } = drag.current;
          const { radius } = placeBall(
            box.current.clientWidth,
            box.current.clientHeight,
            unit.current,
          );
          const degrees = 1 / (radius * RAD);
          view.current = {
            lon: from.lon - (event.clientX - x) * degrees,
            lat: Math.max(-60, Math.min(60, from.lat + (event.clientY - y) * degrees)),
          };
          cancelAnimationFrame(frame.current);
          frame.current = requestAnimationFrame(() => draw.current(true));
        }}
        onLostPointerCapture={() => {
          drag.current = null;
          cancelAnimationFrame(frame.current);
          draw.current();
        }}
      />
      <svg aria-hidden="true" className={styles.arrows}>
        <defs>
          <marker
            id="client-globe-arrow"
            viewBox="-1 -1 12 12"
            refX="6"
            refY="5"
            markerWidth="1rem"
            markerHeight="1rem"
            markerUnits="userSpaceOnUse"
            orient="auto"
          >
            <path d="M0 0.5 10 5 0 9.5 2.5 5Z" className={styles.arrowHead} />
          </marker>
        </defs>
        {spots.map((_, index) => (
          <g
            key={index}
            ref={(element) => {
              arrows.current[index] = element;
            }}
            data-active={index === active || undefined}
            className={styles.arrow}
          >
            <path className={styles.line} markerEnd="url(#client-globe-arrow)" />
            <path pathLength={100} className={styles.light} />
          </g>
        ))}
      </svg>
      <div aria-hidden="true" className={styles.mark}>
        <svg viewBox="0 0 100 100">
          <circle cx="50" cy="50" r="10" />
          {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => (
            <rect
              key={angle}
              x="44.5"
              y="7"
              width="11"
              height="26"
              rx="5.5"
              transform={`rotate(${angle} 50 50)`}
              opacity={angle > 0 && angle < 225 ? 0.42 : 1}
            />
          ))}
        </svg>
      </div>
      {/* The list beside the globe offers the same choice to keyboards and screen readers. */}
      <div aria-hidden="true">
        {spots.map((spot, index) => (
          <button
            key={index}
            ref={(element) => {
              markers.current[index] = element;
            }}
            type="button"
            tabIndex={-1}
            data-active={index === active || undefined}
            data-side={spot.side}
            onClick={() => {
              onPick(index);
              // Brings the globe back when the chosen location is picked again after a drag.
              if (index === active) turn.current();
            }}
            className={styles.marker}
          >
            <span className={styles.ping} />
            <span className={styles.dot} />
            <span className={styles.name}>{names[index]}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
