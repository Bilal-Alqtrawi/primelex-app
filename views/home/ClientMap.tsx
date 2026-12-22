"use client";

import { useEffect, useRef, useState } from "react";
import { useCatalog } from "@/components/CatalogProvider";
import Link from "next/link";
import { ArrowRight, MapPin, MonitorSmartphone } from "lucide-react";
import { useLang } from "@/components/LanguageProvider";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import { servicePath, type ServiceSlug } from "@/lib/routes";
import styles from "./ClientMap.module.css";

/** The PrimeLex mark, in the map's 640 × 480 drawing. Every line hangs from it. */
const HQ = { x: 320, y: 104 };

/**
 * Same order as `t.map.spots`: where the pin's tip stands (roughly west to east, Yemen
 * further south) and the service page the client card links to.
 */
const SPOTS: { x: number; y: number; slug: ServiceSlug }[] = [
  { x: 330, y: 318, slug: "intellectual-property" },
  { x: 200, y: 300, slug: "construction-law" },
  { x: 262, y: 410, slug: "market-entry" },
  { x: 440, y: 340, slug: "intellectual-property" },
  { x: 88, y: 332, slug: "real-estate-registry" },
  { x: 560, y: 290, slug: "market-entry" },
];

/** Height of a pin from its tip to the top of its head. */
const PIN = 30;

/** A line that drops from the mark and bends out to the top of a pin, like a hanging string. */
function line(x: number, y: number) {
  const top = y - PIN;
  return `M${HQ.x} ${HQ.y + 22} C${HQ.x} ${HQ.y + 110} ${x} ${top - 120} ${x} ${top}`;
}

/** Faint arcs of a globe under the pins. */
const GLOBE = [
  "M-20 470 A700 700 0 0 1 660 470",
  "M-20 480 A620 520 0 0 1 660 480",
  "M40 480 A420 300 0 0 1 600 480",
];

/** A map pin with its tip at 0 0. */
const PIN_PATH = "M0 0C-3-7-11-12-11-19a11 11 0 1 1 22 0C11-12 3-7 0 0Z";

const CYCLE_MS = 3600;

export default function ClientMap() {
  const { t, href } = useLang();
  const { map } = t;
  const [active, setActive] = useState(0);
  const manual = useRef(false);
  const frame = useRef<HTMLDivElement>(null);

  /* Walks through the locations while the map is on screen, until the visitor picks one. */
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
  const { areas } = useCatalog();
  const slug = SPOTS[active].slug;
  const available = !areas || areas.some((area) => area.slug === slug);

  return (
    <section
      id="clients-map"
      aria-labelledby="clients-map-heading"
      className="relative scroll-mt-12 overflow-hidden border-b border-border px-4 py-20 sm:px-6 sm:py-28"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          id="clients-map-heading"
          eyebrow={map.eyebrow}
          title={map.title}
          subtitle={map.subtitle}
        />

        <div className="grid items-stretch gap-5 lg:grid-cols-[1.45fr_1fr]">
          <Reveal variant="scale" className="h-full">
            <div
              ref={frame}
              data-loop
              className={`nash-card relative h-full overflow-hidden rounded-[1.75rem] p-3 sm:p-5 ${styles.frame}`}
            >
              <p className="mx-auto mb-2 flex w-fit items-center gap-2 rounded-full border border-primary/30 bg-background/80 px-3 py-1.5 text-xs font-medium sm:absolute sm:inset-x-0 sm:top-6 sm:mb-0 sm:text-sm">
                <MonitorSmartphone aria-hidden="true" className="size-4 text-primary" />
                {map.tagline}
              </p>

              <svg
                viewBox="0 0 640 480"
                role="img"
                aria-label={map.label}
                className={styles.map}
                direction="ltr"
              >
                <defs>
                  <pattern
                    id="client-map-dots"
                    width="16"
                    height="16"
                    patternUnits="userSpaceOnUse"
                  >
                    <circle cx="2" cy="2" r="1" className={styles.gridDot} />
                  </pattern>
                  <radialGradient id="client-map-glow">
                    <stop offset="0" stopColor="var(--primary)" stopOpacity="0.24" />
                    <stop offset="1" stopColor="var(--primary)" stopOpacity="0" />
                  </radialGradient>
                </defs>

                <rect width="640" height="480" fill="url(#client-map-dots)" />
                <ellipse
                  cx={HQ.x}
                  cy={HQ.y + 40}
                  rx="230"
                  ry="150"
                  fill="url(#client-map-glow)"
                  className={styles.glow}
                />
                {GLOBE.map((d) => (
                  <path key={d} d={d} className={styles.globe} />
                ))}

                {SPOTS.map(({ x, y }, index) => {
                  const d = line(x, y);
                  return (
                    <g
                      key={index}
                      className={styles.link}
                      data-active={index === active || undefined}
                    >
                      <path
                        d={d}
                        pathLength={100}
                        className={styles.route}
                        style={{ animationDelay: index * 120 + "ms" }}
                      />
                      <path
                        d={d}
                        pathLength={100}
                        className={styles.comet}
                        style={{ animationDelay: -index * 0.45 + "s" }}
                      />
                    </g>
                  );
                })}

                {SPOTS.map(({ x, y }, index) => (
                  <g
                    key={index}
                    className={styles.spot}
                    data-active={index === active || undefined}
                    transform={`translate(${x} ${y})`}
                    onMouseEnter={() => pick(index)}
                    onClick={() => pick(index)}
                  >
                    <circle cy="-14" r="24" className={styles.hit} />
                    <ellipse
                      rx="7"
                      ry="2.5"
                      className={styles.ping}
                      style={{ animationDelay: index * 0.3 + "s" }}
                    />
                    <ellipse rx="5" ry="1.8" className={styles.shadow} />
                    <g className={styles.pin}>
                      <path d={PIN_PATH} className={styles.pinBody} />
                      <circle cy="-19" r="4" className={styles.pinDot} />
                    </g>
                    <text y="22" textAnchor="middle" className={styles.label}>
                      {map.spots[index].short}
                    </text>
                  </g>
                ))}

                <g transform={`translate(${HQ.x} ${HQ.y})`} className={styles.hq}>
                  {[0, 1, 2].map((ring) => (
                    <circle
                      key={ring}
                      r="18"
                      className={styles.radar}
                      style={{ animationDelay: ring * 1.1 + "s" }}
                    />
                  ))}
                  <circle r="22" className={styles.hqBase} />
                  <g transform="translate(-17 -17) scale(0.34)" className={styles.hqMark}>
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
                  <text x="32" y="5" className={styles.hqLabel}>
                    {map.hq}
                  </text>
                </g>
              </svg>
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
              <p className="nash-eyebrow">{map.client}</p>
              <h3 className="mt-3 text-2xl font-semibold leading-snug tracking-tight text-balance">
                {spot.name}
              </h3>
              <p className="mt-3 w-fit rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
                {spot.service}
              </p>
              <p className="mt-4 leading-relaxed text-muted-foreground">{spot.note}</p>
              <Link
                href={href(
                  slug === "real-estate-registry"
                    ? "/services#registry"
                    : available
                      ? servicePath(slug)
                      : "/services",
                )}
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
