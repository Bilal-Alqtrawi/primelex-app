"use client";

import { useEffect, useRef, useState } from "react";
import { useCatalog } from "@/components/CatalogProvider";
import Link from "next/link";
import { ArrowRight, MapPin, MonitorSmartphone } from "lucide-react";
import { useLang } from "@/components/LanguageProvider";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import { servicePath, type ServiceSlug } from "@/lib/routes";
import Globe, { type GlobeSpot } from "./Globe";
import styles from "./ClientMap.module.css";

/**
 * Same order as `t.map.spots`: where the marker stands (a city, or the middle of a country)
 * and the service page the client card links to.
 */
const SPOTS: (GlobeSpot & { slug: ServiceSlug })[] = [
  { lon: 46.7, lat: 24.7, country: "S", side: "top", bend: 0, slug: "intellectual-property" },
  { lon: 39.2, lat: 21.5, country: "S", side: "left", bend: -0.3, slug: "construction-law" },
  { lon: 47, lat: 15.6, country: "Y", side: "bottom", bend: 0.5, slug: "market-entry" },
  { lon: 54.4, lat: 23.8, country: "U", side: "right", bend: 0.6, slug: "intellectual-property" },
  { lon: 30, lat: 26.8, country: "E", side: "left", bend: -0.45, slug: "real-estate-registry" },
  { lon: 104, lat: 35, country: "C", side: "bottom", bend: 0.3, slug: "market-entry" },
  { lon: -6.5, lat: 32, country: "M", side: "bottom", bend: -0.3, slug: "market-entry" },
  { lon: 30.5, lat: 15.5, country: "D", side: "left", bend: -0.7, slug: "litigation" },
  { lon: -1.5, lat: 52.8, country: "G", side: "left", bend: -0.15, slug: "intellectual-property" },
  { lon: 78.5, lat: 22, country: "I", side: "bottom", bend: 0.45, slug: "construction-law" },
];

const CYCLE_MS = 4200;

export default function ClientMap() {
  const { t, href } = useLang();
  const { map } = t;
  const [active, setActive] = useState(0);
  const manual = useRef(false);
  const frame = useRef<HTMLDivElement>(null);

  /* Walks through the locations while the globe is on screen, until the visitor picks one or drags it. */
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
              <p className="mx-auto mb-3 flex w-fit items-center gap-2 rounded-full border border-primary/30 bg-background/80 px-3 py-1.5 text-xs font-medium sm:text-sm">
                <MonitorSmartphone aria-hidden="true" className="size-4 text-primary" />
                {map.tagline}
              </p>

              <Globe
                spots={SPOTS}
                names={map.spots.map((item) => item.short)}
                active={active}
                label={map.label}
                onPick={pick}
                onGrab={() => (manual.current = true)}
              />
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
