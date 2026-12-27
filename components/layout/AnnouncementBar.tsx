"use client";

import { useEffect, useRef, useSyncExternalStore, type CSSProperties } from "react";
import Link from "next/link";
import { Banknote, House, MessageSquareText, X, type LucideIcon } from "lucide-react";
import { Patent, Registered, Trademark } from "@/components/icons/LegalMarks";
import { useCatalog } from "@/components/CatalogProvider";
import { useLang } from "@/components/LanguageProvider";
import Logo from "@/components/Logo";

import styles from "./AnnouncementBar.module.css";

/** Change the version when the announcement changes, so visitors who closed the old one see the new one. */
const KEY = "primelex-banner-v2";
const EVENT = "primelex-banner";

function subscribe(onChange: () => void) {
  window.addEventListener("storage", onChange);
  window.addEventListener(EVENT, onChange);
  return () => {
    window.removeEventListener("storage", onChange);
    window.removeEventListener(EVENT, onChange);
  };
}

function isOpen() {
  try {
    return localStorage.getItem(KEY) !== "closed";
  } catch {
    return true;
  }
}

/** Icons of the firm's work beside the logo, in the order of t.banner.signs. */
const SIGNS: LucideIcon[] = [Banknote, Trademark, Registered, Patent, MessageSquareText, House];

/** Buildings of one skyline tile: [x, width, height], on a 600×40 canvas with the ground at y=40. */
const BUILDINGS: [number, number, number][] = [
  [0, 18, 14],
  [20, 12, 22],
  [34, 22, 12],
  [58, 14, 28],
  [74, 26, 16],
  [102, 12, 20],
  [146, 20, 18],
  [168, 14, 26],
  [184, 28, 12],
  [214, 16, 22],
  [232, 22, 15],
  [256, 12, 30],
  [272, 22, 18],
  [326, 18, 20],
  [346, 26, 13],
  [374, 12, 24],
  [388, 20, 17],
  [410, 16, 27],
  [428, 28, 12],
  [458, 14, 21],
  [474, 22, 16],
  [498, 12, 25],
  [512, 26, 14],
  [540, 16, 22],
  [558, 22, 13],
  [582, 18, 19],
];

/** Car lights on the road: color, seconds to cross, delay, and whether it drives the other way. */
const CARS: { car: string; time: number; delay: number; back?: boolean }[] = [
  { car: "#fdba74", time: 9, delay: 0 },
  { car: "#ffffff", time: 12, delay: 3, back: true },
  { car: "#f96b2b", time: 7, delay: 5 },
  { car: "#ffffff", time: 14, delay: 1.5 },
  { car: "#fdba74", time: 11, delay: 7, back: true },
];

/** The blinking windows blink in this many groups, each on a layer of its own. */
const LIGHTS = [0, 1, 2];
/** Four identical tiles fill the widest screens. */
const TILES = [0, 1, 2, 3];

/** The windows on the taller blocks: every third one, some of them lit and blinking. */
const WINDOWS = BUILDINGS.flatMap(([x, width, height], building) =>
  height <= 15
    ? []
    : Array.from({ length: Math.floor((height - 6) / 6) }, (_, row) =>
        Array.from({ length: Math.floor((width - 2) / 5) }, (_, col) => ({
          key: `${x}-${row}-${col}`,
          x: x + 2 + col * 5,
          y: 40 - height + 4 + row * 6,
          shown: (building + row * 2 + col) % 3 === 0,
          lit: (building + row + col) % 4 === 0,
          group: (building * 7 + row * 3 + col) % LIGHTS.length,
        })),
      )
        .flat()
        .filter(({ shown }) => shown),
);

/** The lit windows of one group; the first also holds the glowing sphere of Al Faisaliah. */
function LightsTile({ group }: { group: number }) {
  return (
    <svg viewBox="0 0 600 40" className={styles.tile} aria-hidden="true">
      {WINDOWS.filter((item) => item.lit && item.group === group).map(({ key, x, y }) => (
        <rect key={key} x={x} y={y} width={2} height={2} className={styles.lit} />
      ))}
      {group === 0 && (
        <>
          <circle cx={130} cy={20} r={5.5} className={styles.sphere} opacity={0.3} />
          <circle cx={130} cy={20} r={3} className={styles.sphere} />
        </>
      )}
    </svg>
  );
}

/** One tile of the Riyadh skyline, with Kingdom Centre and Al Faisaliah among the blocks. */
function SkylineTile() {
  return (
    <svg viewBox="0 0 600 40" className={styles.tile} aria-hidden="true">
      {BUILDINGS.map(([x, width, height]) => (
        <rect
          key={x}
          x={x}
          y={40 - height}
          width={width}
          height={height}
          className={styles.building}
        />
      ))}
      {WINDOWS.filter(({ lit }) => !lit).map(({ key, x, y }) => (
        <rect key={key} x={x} y={y} width={2} height={2} className={styles.window} />
      ))}
      {/* Al Faisaliah: the pyramid; its sphere is in LightsTile. */}
      <path d="M118 40 L130 5 L142 40 Z" className={styles.building} />
      {/* Kingdom Centre: the tall tower with the opening at the top. */}
      <path
        fillRule="evenodd"
        d="M298 40 L303 5 Q310 -1 317 5 L322 40 Z M306 8 Q310 4 314 8 L313 15 L307 15 Z"
        className={styles.building}
      />
    </svg>
  );
}

/**
 * Announcement band above the site header, with a moving skyline behind it.
 * It sits in the page flow, so the sticky header starts below it, and it folds away when closed.
 */
export default function AnnouncementBar() {
  const { areas } = useCatalog();
  const { href, t, lang } = useLang();
  const b = t.banner;
  // Hidden on the server and on first paint, then it unfolds unless the visitor closed it before.
  const open = useSyncExternalStore(subscribe, isOpen, () => false);
  const bar = useRef<HTMLDivElement>(null);

  // Its animations run only while the bar is on screen.
  useEffect(() => {
    const node = bar.current;
    if (!node || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(([entry]) =>
      node.toggleAttribute("data-visible", entry.isIntersecting),
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  function close() {
    try {
      localStorage.setItem(KEY, "closed");
    } catch {}
    window.dispatchEvent(new Event(EVENT));
  }

  if (areas && !areas.some((area) => area.slug === "intellectual-property")) return null;
  return (
    <div
      inert={!open}
      className={`grid transition-[grid-template-rows] duration-500 ease-out motion-reduce:transition-none ${
        open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
      }`}
    >
      <div className="min-h-0 overflow-hidden">
        <div ref={bar} role="region" aria-label={b.label} className={styles.bar}>
          <div aria-hidden="true" className={styles.dots} />
          <div aria-hidden="true" className={styles.sweep} />
          <div aria-hidden="true" className={styles.skyline}>
            <div className={styles.track}>
              {TILES.map((tile) => (
                <SkylineTile key={tile} />
              ))}
              {LIGHTS.map((group) => (
                <div
                  key={group}
                  className={styles.lights}
                  style={{ animationDelay: `${-group * 1.1}s` }}
                >
                  {TILES.map((tile) => (
                    <LightsTile key={tile} group={group} />
                  ))}
                </div>
              ))}
            </div>
            <span className={styles.road} />
            {CARS.map(({ car, time, delay, back }) => (
              <span
                key={`${car}-${time}`}
                className={`${styles.car} ${back ? styles.back : ""}`}
                style={
                  {
                    "--car": car,
                    "--time": `${time}s`,
                    "--delay": `${delay}s`,
                  } as CSSProperties
                }
              />
            ))}
          </div>

          <div className="mx-auto flex max-w-[90rem] items-center gap-3 px-4 pt-3 pb-6 sm:px-6">
            {/* Balances the close button, so the message stays centered. */}
            <span aria-hidden="true" className="size-8 shrink-0" />
            <div className="flex flex-1 flex-wrap items-center justify-center gap-x-3 gap-y-1.5 text-center text-sm lg:flex-nowrap lg:whitespace-nowrap">
              {/* The site logo in its own colors (the dark theme's, as the bar is always dark), set large like an event wordmark. */}
              <span
                dir={lang === "ar" ? "rtl" : "ltr"}
                className="inline-flex items-center gap-2 text-xl font-bold leading-none tracking-tight sm:text-2xl [--logo-mark:#f96b2b]"
              >
                <Logo className="size-7 sm:size-8" />

                {lang === "ar" ? (
                  <>
                    <span>
                      برايم <span className="text-[#f96b2b]">ليكس</span>
                    </span>
                  </>
                ) : (
                  <span>
                    Prime<span className="text-[#f96b2b]">Lex</span>
                  </span>
                )}
              </span>
              {/*              <ul
                aria-label={b.signsLabel}
                className="hidden shrink-0 items-center gap-1.5 lg:flex"
              >
                {SIGNS.map((Icon, index) => (
                  <li
                    key={index}
                    title={b.signs[index]}
                    style={{ "--i": index } as CSSProperties}
                    className={styles.sign}
                  >
                    <Icon aria-hidden="true" className="size-3.5" strokeWidth={1.8} />
                    <span className="sr-only">{b.signs[index]}</span>
                  </li>
                ))}
              </ul> */}
              <span
                className={`${styles.badge} rounded-full px-3 py-1 font-semibold text-[#1c0f0a]`}
              >
                {b.title}
              </span>
              <Link
                href={href("/services/intellectual-property")}
                className="group inline-flex items-center gap-1.5 font-semibold underline-offset-4 hover:underline decoration-[#fdba74]"
              >
                <span className={styles.cta}>
                  {b.cta}
                  <span aria-hidden="true" className={styles.glint}>
                    <span>{b.cta}</span>
                  </span>
                </span>
                <span className="inline-block rtl:-scale-x-100">
                  <span aria-hidden="true" className={styles.arrow}>
                    →
                  </span>
                </span>
              </Link>
            </div>

            <button
              type="button"
              onClick={close}
              aria-label={b.close}
              className="grid size-8 shrink-0 place-items-center rounded-full text-white/70 transition-colors hover:bg-white/10 hover:text-white"
            >
              <X aria-hidden="true" className="size-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
