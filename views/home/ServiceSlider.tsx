"use client";

import { useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  BadgeCheck,
  ClipboardCheck,
  Copyright,
  Handshake,
  Languages,
  Lightbulb,
  Package,
  Radar,
  Scale,
  type LucideIcon,
} from "lucide-react";
import { useLang } from "@/components/LanguageProvider";
import { LOCALES, servicePath } from "@/lib/routes";
import styles from "./ServiceSlider.module.css";

/** Same order as `t.services.list`. */
const ICONS: LucideIcon[] = [
  BadgeCheck,
  Copyright,
  Lightbulb,
  Package,
  Handshake,
  Scale,
  Radar,
  ClipboardCheck,
  Languages,
];

const COUNT = ICONS.length;

/** Legal translation, the last card, has no page of its own, so it leads to the contact form. */
const TRANSLATION = COUNT - 1;

/** Distance between neighbouring cards as a share of the card width. */
const STEP = 0.7;

const wrap = (index: number) => ((index % COUNT) + COUNT) % COUNT;
/**
 * Where a card sits, by its distance from the active one (fractional during a drag).
 * Written as plain transforms: driving them through CSS variables made each drag step about 13 times slower.
 */
function pose(at: number, dir: number) {
  const far = Math.abs(at);
  return {
    transform: `perspective(1400px) translateX(${dir * at * STEP * 100}%) translateZ(${far * -150}px) rotateY(${dir * at * -14}deg)`,
    opacity: Math.max(0, Math.min(1, 3 - far)),
  };
}

/** Moves the cards straight in the DOM, so a drag never re-renders React. */
function place(stage: HTMLElement, cards: number, dir: number) {
  for (const slide of stage.children as HTMLCollectionOf<HTMLElement>) {
    const { transform, opacity } = pose(Number(slide.dataset.offset) + cards, dir);
    slide.style.transform = transform;
    slide.style.opacity = String(opacity);
  }
}

const pad = (value: number) => String(value).padStart(2, "0");

/** Looping 3D coverflow: drag, swipe, arrow keys, buttons, or a click on a side card. */
export default function ServiceSlider() {
  const { home, href, lang, t } = useLang();
  const { list, more, next, previous, title } = t.services;
  const dir = LOCALES[lang].dir === "rtl" ? -1 : 1;
  const [active, setActive] = useState(0);
  const drag = useRef({ down: false, moved: false, x: 0, time: 0, cards: 0, width: 1, frame: 0 });

  const move = (by: number) => setActive((index) => wrap(index + by));

  function start(event: PointerEvent<HTMLUListElement>) {
    if (event.button !== 0) return;
    drag.current = {
      down: true,
      moved: false,
      x: event.clientX,
      time: event.timeStamp,
      cards: 0,
      // Measured once here: reading layout on every move would force extra work.
      width: (event.currentTarget.firstElementChild as HTMLElement).offsetWidth * STEP,
      frame: 0,
    };
  }

  function track(event: PointerEvent<HTMLUListElement>) {
    const state = drag.current;
    if (!state.down) return;
    if (!event.buttons) {
      state.down = false;
      return;
    }
    const stage = event.currentTarget;
    const distance = event.clientX - state.x;
    if (!state.moved) {
      if (Math.abs(distance) < 8) return;
      state.moved = true;
      stage.setPointerCapture(event.pointerId);
      stage.toggleAttribute("data-dragging", true);
    }
    state.cards = Math.max(-2, Math.min(2, (dir * distance) / state.width));
    // Mice can report several moves per frame; draw only the latest.
    state.frame ||= requestAnimationFrame(() => {
      state.frame = 0;
      place(stage, state.cards, dir);
    });
  }

  function stop(event: PointerEvent<HTMLUListElement>) {
    const state = drag.current;
    if (!state.down) return;
    state.down = false;
    if (!state.moved) return;
    const stage = event.currentTarget;
    cancelAnimationFrame(state.frame);
    stage.toggleAttribute("data-dragging", false);
    place(stage, 0, dir);
    if (event.type === "pointercancel") return;
    // A quick flick moves one card even when it is short.
    const flick = event.timeStamp - state.time < 250 && Math.abs(state.cards) > 0.08;
    move(-(Math.round(state.cards) || (flick ? Math.sign(state.cards) : 0)));
  }

  function press(event: KeyboardEvent) {
    if (event.key === "ArrowRight") move(dir);
    if (event.key === "ArrowLeft") move(-dir);
  }

  const arrow =
    "grid size-12 shrink-0 place-items-center rounded-full border border-border bg-card transition-colors hover:border-primary hover:bg-primary hover:text-primary-foreground";

  return (
    <div role="group" aria-roledescription="carousel" aria-label={title} onKeyDown={press}>
      <ul
        className={styles.stage}
        onPointerDown={start}
        onPointerMove={track}
        onPointerUp={stop}
        onPointerCancel={stop}
        onDragStart={(event) => event.preventDefault()}
        onClickCapture={(event) => {
          // Ignore the click that ends a drag; keyboard clicks have no detail.
          if (drag.current.moved && event.detail) {
            event.preventDefault();
            event.stopPropagation();
          }
        }}
      >
        {list.map((service, index) => {
          const Icon = ICONS[index];
          const half = Math.floor(COUNT / 2);
          const offset = wrap(index - active + half) - half;
          const current = offset === 0;
          return (
            <li
              key={service.title}
              className={styles.slide}
              data-offset={offset}
              data-active={current || undefined}
              data-hidden={Math.abs(offset) > 2 || undefined}
              style={{ ...pose(offset, dir), zIndex: COUNT - Math.abs(offset) }}
              onClick={current ? undefined : () => setActive(index)}
            >
              <article inert={!current} className={`${styles.card} flex flex-col p-7 sm:p-9`}>
                <div className="relative flex items-start justify-between">
                  <span
                    className={`grid size-14 place-items-center rounded-2xl border transition-colors duration-500 ${
                      current
                        ? "border-primary bg-primary text-primary-foreground"
                        : "border-primary/25 bg-primary/10 text-primary"
                    }`}
                  >
                    <Icon aria-hidden="true" className="size-6" />
                  </span>
                  <span aria-hidden="true" className="font-mono text-5xl font-semibold leading-none text-foreground/10">
                    {pad(index + 1)}
                  </span>
                </div>
                <h3 className="relative mt-8 text-xl font-semibold leading-snug text-balance sm:text-2xl">
                  {service.title}
                </h3>
                <p className="relative mt-3 mb-8 text-sm leading-relaxed text-muted-foreground sm:text-base">
                  {service.desc}
                </p>
                <Link
                  href={index === TRANSLATION ? home + "#contact" : href(servicePath("intellectual-property"))}
                  className={`group relative mt-auto inline-flex w-fit items-center gap-2 rounded-full border px-5 py-2.5 text-sm font-semibold transition-colors duration-500 ${
                    current
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-border text-muted-foreground"
                  }`}
                >
                  {more}
                  <span className="sr-only">: {service.title}</span>
                  <ArrowRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-0.5 rtl:rotate-180 rtl:group-hover:-translate-x-0.5" />
                </Link>
              </article>
            </li>
          );
        })}
      </ul>

      <div className="mt-10 flex items-center justify-center gap-4 sm:gap-6">
        <button type="button" aria-label={previous} onClick={() => move(-1)} className={arrow}>
          <ArrowLeft aria-hidden="true" className="size-5 rtl:rotate-180" />
        </button>
        <div className="flex items-center">
          {list.map((service, index) => (
            <button
              key={service.title}
              type="button"
              aria-label={service.title}
              aria-current={index === active || undefined}
              onClick={() => setActive(index)}
              className="group grid h-8 place-items-center px-[3px] sm:px-1"
            >
              <span
                className={`block h-1.5 rounded-full transition-all duration-500 ${
                  index === active ? "w-9 bg-primary" : "w-2.5 bg-foreground/20 group-hover:bg-foreground/45"
                }`}
              />
            </button>
          ))}
        </div>
        <button type="button" aria-label={next} onClick={() => move(1)} className={arrow}>
          <ArrowRight aria-hidden="true" className="size-5 rtl:rotate-180" />
        </button>
      </div>
      <p className="sr-only" aria-live="polite">
        {active + 1} / {COUNT}: {list[active].title}
      </p>
    </div>
  );
}
