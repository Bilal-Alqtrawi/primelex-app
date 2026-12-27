"use client";

import type { CSSProperties } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Banknote,
  CalendarClock,
  Clock,
  Coins,
  Copyright,
  Languages,
  Layers,
  Star,
  type LucideIcon,
} from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import Logo from "@/components/Logo";
import WordCycle from "@/components/ui/WordCycle";
import { Patent, Registered, Trademark } from "@/components/icons/LegalMarks";
import { useLang } from "@/components/LanguageProvider";
import ConsultForm from "@/views/home/ConsultForm";
import HeroSkyline from "@/views/home/HeroSkyline";
import styles from "./Hero.module.css";

interface HeroSectionProps {
  onOpenConsult: () => void;
}

/** Same order as `t.hero.metrics`. */
const METRIC_ICONS: LucideIcon[] = [CalendarClock, Trademark, Clock, Languages];

/**
 * Signs that drift in and out around the text (the marks the firm pointed to: ™ and ® in a circle, the patent
 * certificate; with money and stars from the meeting notes. No scales or gavel, at the firm's request). `label` is a position in `t.hero.signs`; the ones without it are smaller and dimmer.
 * x and y are percentages of the hero: the band above the columns and the gap before the form, clear of the text.
 */
const SIGNS: { Icon: LucideIcon; x: number; y: number; d: number; t: number; label?: number }[] = [
  { Icon: Trademark, x: 2, y: 7, d: 13, t: 0, label: 0 },
  { Icon: Copyright, x: 22, y: 2, d: 12, t: 5.5 },
  { Icon: Patent, x: 38, y: 8, d: 15, t: 3.5, label: 1 },
  { Icon: Registered, x: 58, y: 2, d: 14, t: 7, label: 2 },
  { Icon: Banknote, x: 76, y: 7, d: 16, t: 9.5, label: 3 },
  { Icon: Coins, x: 50.5, y: 48, d: 13, t: 1.5 },
  { Icon: Star, x: 92, y: 13, d: 14, t: 11, label: 4 },
];
const STARS = [
  { x: 14, y: 4, d: 3.6, t: 0 },
  { x: 31, y: 12, d: 4.4, t: 1.2 },
  { x: 51, y: 30, d: 3.2, t: 2 },
  { x: 69, y: 11, d: 5, t: 0.6 },
  { x: 97, y: 58, d: 4, t: 1.8 },
];

export default function Hero({ onOpenConsult }: HeroSectionProps) {
  const { t } = useLang();

  return (
    <section
      id="hero"
      className="relative bg-nash-hero pt-14 sm:pt-24 px-4 sm:px-6 overflow-hidden"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-[38rem] h-[22rem] rounded-full ambient-light" />
        {/* Behind the text column, turning all the time it is on screen. */}
        <div
          data-loop
          className={`${styles.mark} absolute top-10 start-[-6rem] lg:start-[8%] size-[34rem] opacity-[0.045]`}
        >
          <Logo className="size-full text-primary" />
        </div>
      </div>

      <div
        data-loop
        aria-hidden="true"
        className={`${styles.signs} pointer-events-none absolute inset-x-0 top-0 h-[44rem] hidden md:block`}
      >
        <div className="relative mx-auto h-full max-w-7xl">
          {SIGNS.map(({ Icon, x, y, d, t: delay, label }) => (
            <span
              key={`${x}-${y}`}
              style={
                {
                  insetInlineStart: `${x}%`,
                  top: `${y}%`,
                  "--d": `${d}s`,
                  "--t": `${delay}s`,
                } as CSSProperties
              }
              className={`${styles.sign} ${label === undefined ? styles.far : ""}`}
            >
              <Icon className="size-5" strokeWidth={1.6} />
              {label !== undefined && (
                <span className="hidden xl:inline">{t.hero.signs[label]}</span>
              )}
            </span>
          ))}
          {STARS.map(({ x, y, d, t: delay }) => (
            <span
              key={`${x}-${y}`}
              style={
                {
                  insetInlineStart: `${x}%`,
                  top: `${y}%`,
                  "--d": `${d}s`,
                  "--t": `${delay}s`,
                } as CSSProperties
              }
              className={styles.star}
            >
              <Logo className="size-full" />
            </span>
          ))}
        </div>
      </div>

      <div className="max-w-6xl mx-auto relative">
        {/* Text on the start side, the request form on the end side; stacked on phones and tablets. */}
        <div className="grid items-center gap-10 lg:grid-cols-[1.08fr_1fr] lg:gap-14">
          <div className="min-w-0 text-center lg:text-start">
            <Reveal delay={0}>
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-primary/25 bg-primary/5 text-xs font-mono text-primary mb-7">
                <Logo className="size-3.5" />
                <span>{t.hero.badge}</span>
              </div>
            </Reveal>

            <Reveal delay={80}>
              <h1 className="text-4xl sm:text-5xl lg:text-[2.75rem] font-semibold tracking-tight leading-[1.1] rtl:leading-[1.4] text-balance max-w-4xl mx-auto lg:mx-0">
                {t.hero.titleTop} <br className="hidden sm:inline" />
                <span className="italic rtl:not-italic rtl:block font-normal text-primary">
                  {/* Word by word in both languages: splitting letters loses kerning and pushed "fees." to a line of its own. */}
                  <WordCycle phrases={[t.hero.titleAccent]} byWord />
                </span>
              </h1>
            </Reveal>

            <Reveal delay={160}>
              <p className="mt-6 text-base sm:text-lg max-w-2xl mx-auto lg:mx-0 leading-relaxed text-muted-foreground">
                {t.hero.subtitle}
              </p>
            </Reveal>

            <Reveal delay={220}>
              <div className="mt-9 flex flex-wrap items-center justify-center lg:justify-start gap-3.5">
                <button
                  type="button"
                  onClick={onOpenConsult}
                  className="group inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold bg-primary text-primary-foreground transition-all hover:shadow-[0_0_26px_-4px_var(--brand-glow)] active:scale-95"
                >
                  <span>{t.hero.ctaPrimary}</span>
                  <ArrowRight className="w-4 h-4 rtl:rotate-180 transition-transform group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5" />
                </button>

                <Link href="#services" className="nash-orbit-btn inline-flex">
                  <span className="nash-orbit-btn-inner px-6 py-3 text-sm font-medium">
                    <span>{t.hero.ctaSecondary}</span>
                    <Layers className="w-4 h-4 text-primary" />
                  </span>
                </Link>
              </div>
              {/* The promise of the v2 copy: a dial with its first two hours marked, the hand sweeping them. */}
              <div className="mt-7 flex items-center justify-center gap-3.5 lg:justify-start">
                <ResponseDial />
                <div className="text-start">
                  <p className="text-sm font-semibold leading-snug">{t.hero.trust}</p>
                  <p className="mt-0.5 text-xs font-medium uppercase tracking-wider text-primary">
                    {t.hero.hours}
                  </p>
                </div>
              </div>
            </Reveal>
          </div>

          <Reveal delay={160}>
            <ConsultForm
              id="hero-request"
              compact
              className="mx-auto w-full max-w-xl lg:max-w-none"
            />
          </Reveal>
        </div>

        <dl className="relative z-10 mt-14 grid grid-cols-2 lg:grid-cols-4 gap-3.5 text-start">
          {t.hero.metrics.map((item, idx) => {
            const Icon = METRIC_ICONS[idx];
            return (
              <Reveal key={item.label} delay={280 + idx * 70}>
                <div
                  data-spotlight
                  className="nash-card nash-surface-hover relative flex h-full items-start gap-4 rounded-2xl p-5"
                >
                  <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary">
                    <Icon aria-hidden="true" className="size-5" strokeWidth={1.7} />
                  </span>
                  <div className="flex min-w-0 flex-col-reverse">
                    <dt className="mt-1 text-sm leading-snug text-muted-foreground">
                      {item.label}
                    </dt>
                    <dd className="text-xl sm:text-2xl font-semibold tracking-tight text-primary">
                      <bdi dir={idx === 2 ? "auto" : "ltr"} data-count={idx < 2 ? "" : undefined}>
                        {item.value}
                      </bdi>
                    </dd>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </dl>
      </div>

      {/* No divider below: the towers and the dot grid dissolve into the next section. */}
      <div className="relative -mx-4 sm:-mx-6 mt-4">
        <HeroSkyline />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[48%] bg-linear-to-b from-transparent via-background/40 to-background"
        />
      </div>
    </section>
  );
}

/**
 * A clock face whose first two hours are shaded: the response promise, drawn rather than said.
 * The hand is an svg of its own: a part moving inside an svg makes the browser lay the page out
 * again on every frame, a whole svg does not.
 */
function ResponseDial() {
  return (
    <span data-loop aria-hidden="true" className="relative size-12 shrink-0 text-primary">
      <svg viewBox="0 0 48 48" className="size-full">
        <circle
          cx="24"
          cy="24"
          r="21"
          fill="var(--card)"
          stroke="currentColor"
          strokeOpacity=".35"
        />
        {/* 12 to 2 o'clock: 60 degrees of the dial. */}
        <path d="M24 24V6A18 18 0 0 1 39.6 15Z" fill="currentColor" fillOpacity=".18" />
        {[0, 90, 180, 270].map((angle) => (
          <path
            key={angle}
            d="M24 5.5V8.5"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            transform={`rotate(${angle} 24 24)`}
          />
        ))}
        <path
          d="M24 24L31 18"
          stroke="currentColor"
          strokeOpacity=".5"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </svg>
      <svg viewBox="0 0 48 48" className={`${styles.hand} absolute inset-0 size-full`}>
        <path d="M24 24V9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        <circle cx="24" cy="24" r="2.2" fill="currentColor" />
      </svg>
    </span>
  );
}
