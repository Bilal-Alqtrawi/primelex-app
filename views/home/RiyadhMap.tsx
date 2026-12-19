"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, Globe2, MapPin } from "lucide-react";
import { useLang } from "@/components/LanguageProvider";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import { servicePath, type ServiceSlug } from "@/lib/routes";
import styles from "./RiyadhMap.module.css";

/** The office, in the map's 640 × 480 drawing. */
const HQ = { x: 350, y: 215 };

/**
 * Same order as `t.map.spots`: position on the map, label offset (below the dot when
 * positive), and the service page the district card links to.
 */
const SPOTS: { x: number; y: number; ly: number; slug: ServiceSlug }[] = [
  { x: 462, y: 140, ly: -16, slug: "market-entry" },
  { x: 292, y: 282, ly: 24, slug: "intellectual-property" },
  { x: 282, y: 92, ly: -16, slug: "intellectual-property" },
  { x: 168, y: 214, ly: 24, slug: "market-entry" },
  { x: 476, y: 288, ly: 24, slug: "construction-law" },
  { x: 300, y: 384, ly: 24, slug: "real-estate-registry" },
];

/** A gentle curve from the office to a district. */
function route(x: number, y: number) {
  const dx = x - HQ.x;
  const dy = y - HQ.y;
  const cx = HQ.x + dx / 2 - dy * 0.22;
  const cy = HQ.y + dy / 2 + dx * 0.22;
  return `M${HQ.x} ${HQ.y} Q${cx.toFixed(1)} ${cy.toFixed(1)} ${x} ${y}`;
}

/** Stylised Riyadh: main roads, ring roads and Wadi Hanifa. Not to scale. */
const ROADS = [
  "M330 18 C326 160 318 300 302 470",
  "M40 302 C200 288 420 282 622 272",
  "M58 190 C240 180 430 178 612 186",
];
const RINGS = [
  "M72 122 C220 96 420 96 584 126",
  "M522 58 C542 180 548 300 522 442",
  "M92 402 C250 432 400 432 562 396",
];
const WADI = "M128 8 C92 120 168 196 116 300 S150 418 122 480";
const ROAD_LABELS = [
  { x: 340, y: 40, anchor: "start" },
  { x: 120, y: 98, anchor: "start" },
  { x: 610, y: 262, anchor: "end" },
  { x: 134, y: 452, anchor: "start" },
] as const;

const CYCLE_MS = 3600;

export default function RiyadhMap() {
  const { t, href } = useLang();
  const { map } = t;
  const [active, setActive] = useState(0);
  const manual = useRef(false);
  const frame = useRef<HTMLDivElement>(null);

  /* Walks through the districts while the map is on screen, until the visitor picks one. */
  useEffect(() => {
    const node = frame.current;
    if (!node || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let timer: ReturnType<typeof setInterval> | undefined;
    const stop = () => clearInterval(timer);
    const observer = new IntersectionObserver(([entry]) => {
      stop();
      if (entry.isIntersecting && !manual.current && !node.closest("[data-lite]")) {
        timer = setInterval(() => {
          if (manual.current) return stop();
          setActive((index) => (index + 1) % SPOTS.length);
        }, CYCLE_MS);
      }
    });
    observer.observe(node);
    return () => {
      stop();
      observer.disconnect();
    };
  }, []);

  function pick(index: number) {
    manual.current = true;
    setActive(index);
  }

  const spot = map.spots[active];

  return (
    <section
      id="riyadh"
      aria-labelledby="riyadh-heading"
      className="relative scroll-mt-12 overflow-hidden border-b border-border px-4 py-20 sm:px-6 sm:py-28"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading id="riyadh-heading" eyebrow={map.eyebrow} title={map.title} subtitle={map.subtitle} />

        <div className="grid items-stretch gap-5 lg:grid-cols-[1.45fr_1fr]">
          <Reveal variant="scale" className="h-full">
            <div ref={frame} data-loop className={`nash-card relative h-full overflow-hidden rounded-[1.75rem] p-3 sm:p-5 ${styles.frame}`}>
              <svg
                viewBox="0 0 640 480"
                role="img"
                aria-label={map.label}
                className={styles.map}
                direction="ltr"
              >
                <defs>
                  <pattern id="riyadh-dots" width="16" height="16" patternUnits="userSpaceOnUse">
                    <circle cx="2" cy="2" r="1" className={styles.gridDot} />
                  </pattern>
                  <radialGradient id="riyadh-glow">
                    <stop offset="0" stopColor="var(--primary)" stopOpacity="0.22" />
                    <stop offset="1" stopColor="var(--primary)" stopOpacity="0" />
                  </radialGradient>
                </defs>

                <rect width="640" height="480" fill="url(#riyadh-dots)" />
                <ellipse cx={HQ.x} cy={HQ.y + 20} rx="250" ry="200" fill="url(#riyadh-glow)" className={styles.glow} />

                <path d={WADI} className={styles.wadi} />
                {RINGS.map((d) => (
                  <path key={d} d={d} className={styles.ring} />
                ))}
                {ROADS.map((d) => (
                  <path key={d} d={d} className={styles.road} />
                ))}
                {ROAD_LABELS.map(({ x, y, anchor }, index) => (
                  <text key={index} x={x} y={y} textAnchor={anchor} className={styles.roadLabel}>
                    {map.roads[index]}
                  </text>
                ))}

                {SPOTS.map(({ x, y }, index) => {
                  const d = route(x, y);
                  return (
                    <g key={index} className={styles.link} data-active={index === active || undefined}>
                      <path d={d} pathLength={100} className={styles.route} style={{ animationDelay: index * 120 + "ms" }} />
                      <path d={d} pathLength={100} className={styles.comet} style={{ animationDelay: -index * 0.45 + "s" }} />
                    </g>
                  );
                })}

                {SPOTS.map(({ x, y, ly }, index) => (
                  <g
                    key={index}
                    className={styles.spot}
                    data-active={index === active || undefined}
                    transform={`translate(${x} ${y})`}
                    onMouseEnter={() => pick(index)}
                    onClick={() => pick(index)}
                  >
                    <circle r="18" className={styles.hit} />
                    <circle r="6" className={styles.ping} style={{ animationDelay: index * 0.3 + "s" }} />
                    <circle r="5.5" className={styles.dot} />
                    <text y={ly} textAnchor="middle" className={styles.label}>
                      {map.spots[index].short}
                    </text>
                  </g>
                ))}

                <g transform={`translate(${HQ.x} ${HQ.y})`} className={styles.hq}>
                  {[0, 1, 2].map((ring) => (
                    <circle key={ring} r="14" className={styles.radar} style={{ animationDelay: ring * 1.1 + "s" }} />
                  ))}
                  <circle r="17" className={styles.hqBase} />
                  <g transform="translate(-13 -13) scale(0.26)" className={styles.hqMark}>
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
                  </g>
                  <text y="36" textAnchor="middle" className={styles.hqLabel}>
                    {map.hq}
                  </text>
                </g>
              </svg>

              <p className="mt-2 flex w-fit sm:absolute sm:bottom-6 sm:start-6 sm:mt-0 items-center gap-2 rounded-full border border-border bg-background/80 px-3 py-1.5 text-xs text-muted-foreground">
                <span className={styles.live} aria-hidden="true" />
                <Globe2 aria-hidden="true" className="size-3.5 text-primary" />
                {map.kingdom}
              </p>
            </div>
          </Reveal>

          <Reveal delay={120} className="flex flex-col gap-4">
            <ul className="grid grid-cols-2 gap-2">
              {map.spots.map((item, index) => (
                <li key={item.name}>
                  <button
                    type="button"
                    aria-pressed={index === active}
                    onClick={() => pick(index)}
                    onFocus={() => pick(index)}
                    className="flex w-full items-center gap-2 rounded-2xl border border-border bg-card px-3 py-2.5 text-start text-sm transition-colors hover:border-primary/50 aria-pressed:border-primary aria-pressed:bg-primary/10 aria-pressed:text-primary"
                  >
                    <MapPin aria-hidden="true" className="size-4 shrink-0" />
                    <span className="truncate">{item.short}</span>
                  </button>
                </li>
              ))}
            </ul>

            <article
              key={active}
              aria-live="polite"
              className="nash-card animate-panel flex flex-1 flex-col rounded-[1.75rem] p-6 sm:p-7"
            >
              <p className="nash-eyebrow">{map.district}</p>
              <h3 className="mt-3 text-2xl font-semibold leading-snug tracking-tight text-balance">{spot.name}</h3>
              <p className="mt-3 w-fit rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
                {spot.service}
              </p>
              <p className="mt-4 leading-relaxed text-muted-foreground">{spot.note}</p>
              <Link
                href={href(servicePath(SPOTS[active].slug))}
                className="group mt-auto inline-flex w-fit items-center gap-2 border-b-2 border-primary pb-1 pt-6 text-sm font-semibold transition-colors hover:text-primary"
              >
                {map.cta}
                <ArrowRight
                  aria-hidden="true"
                  className="size-4 text-primary transition-transform group-hover:translate-x-0.5 rtl:rotate-180 rtl:group-hover:-translate-x-0.5"
                />
              </Link>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
