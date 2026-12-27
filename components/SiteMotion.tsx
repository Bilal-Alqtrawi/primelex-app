"use client";

import { useEffect } from "react";
import { useLiteMode } from "@/components/useLiteMode";

/**
 * Site-wide motion, mounted once in the root layout so every page gets it:
 * - `data-lite` on <html> for weak devices (styles at the end of app/globals.css and in each module);
 * - scroll entrances: `Reveal` blocks, plus headings, cards, lists and forms inside <main>, which
 *   are tagged `data-reveal="auto"` here. The first section of a page is above the fold and left still;
 * - `data-visible` on looping effects (`data-loop`, orbit buttons, the turning logo) while on screen;
 * - count-up for `[data-count]` numbers;
 * - the cursor glow on `[data-spotlight]` cards (--mx, --my).
 * New content (client navigation, streamed lists) is picked up by a MutationObserver.
 * The first scan waits until the browser is idle after load: the page segment hydrates after
 * this layout, and attributes added to it before then would not match the server HTML.
 */

const LOOPS = "[data-loop], .nash-orbit-btn, .animate-logo-aura";
const AUTO =
  "main :is(h2, h3, .nash-eyebrow, article, form, figure, blockquote, details, dl, fieldset, li, [data-spotlight])";
/** Never tagged: inside these, or already animated by its own code. */
const SKIP =
  "[data-reveal], [data-no-reveal], [data-loop], nav, dialog, header, [aria-hidden='true'], main > section:first-child";
const STAGGER_MS = 70;
const COUNT_MS = 1400;

export default function SiteMotion() {
  const lite = useLiteMode();

  useEffect(() => {
    document.documentElement.toggleAttribute("data-lite", lite);
  }, [lite]);

  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    const motion = matchMedia("(prefers-reduced-motion: no-preference)").matches;
    const seen = new WeakSet<Element>();
    // Lets globals.css hide entrances until they start, so nothing flashes before it slides in.
    document.documentElement.toggleAttribute("data-motion", motion);

    const observer = new IntersectionObserver((entries) => {
      for (const { target, isIntersecting } of entries) {
        target.toggleAttribute("data-visible", isIntersecting);
        if (!isIntersecting) continue;
        if (target.hasAttribute("data-count")) countUp(target as HTMLElement);
        if (target.hasAttribute("data-reveal") || target.hasAttribute("data-count")) {
          observer.unobserve(target);
        }
      }
    });

    // Loops start a little before they scroll into view, so nobody sees them standing still.
    const loops = new IntersectionObserver(
      (entries) => {
        for (const { target, isIntersecting } of entries) {
          target.toggleAttribute("data-visible", isIntersecting);
        }
      },
      { rootMargin: "80px" },
    );

    const watch = (node: Element, by = observer) => {
      if (seen.has(node)) return;
      seen.add(node);
      by.observe(node);
    };

    const scan = () => {
      if (motion && !document.documentElement.hasAttribute("data-lite")) {
        for (const node of document.querySelectorAll<HTMLElement>(AUTO)) {
          if (node.parentElement?.closest(SKIP) || node.hasAttribute("data-reveal")) continue;
          if (node.closest("[data-no-reveal]") || node.querySelector("[data-reveal]")) continue;
          node.setAttribute("data-reveal", "auto");
          let index = 0;
          for (let s = node.previousElementSibling; s; s = s.previousElementSibling) {
            if (s.getAttribute("data-reveal") === "auto") index++;
          }
          node.style.animationDelay = Math.min(index * STAGGER_MS, 350) + "ms";
        }
        for (const node of document.querySelectorAll("[data-reveal]")) {
          if (!node.closest("main > section:first-child")) watch(node);
        }
        document.querySelectorAll("[data-count]").forEach((node) => watch(node));
      }
      document.querySelectorAll(LOOPS).forEach((node) => watch(node, loops));
    };

    let frame = 0;
    const schedule = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(scan);
    };
    const mutations = new MutationObserver(schedule);
    let idle = 0;
    const start = () => {
      const run = () => {
        scan();
        mutations.observe(document.body, { childList: true, subtree: true });
      };
      // Safari before 26 has no requestIdleCallback.
      idle =
        typeof requestIdleCallback === "function"
          ? requestIdleCallback(run, { timeout: 1500 })
          : (setTimeout(run, 300) as unknown as number);
    };
    if (document.readyState === "complete") start();
    else window.addEventListener("load", start, { once: true });

    /* Cursor glow */
    const fine = matchMedia("(pointer: fine)").matches;
    const move = (event: PointerEvent) => {
      const card = (event.target as Element | null)?.closest?.<HTMLElement>("[data-spotlight]");
      if (!card) return;
      const box = card.getBoundingClientRect();
      card.style.setProperty("--mx", event.clientX - box.left + "px");
      card.style.setProperty("--my", event.clientY - box.top + "px");
    };
    if (fine) document.addEventListener("pointermove", move, { passive: true });

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("load", start);
      if (typeof cancelIdleCallback === "function") cancelIdleCallback(idle);
      clearTimeout(idle);
      mutations.disconnect();
      observer.disconnect();
      loops.disconnect();
      document.removeEventListener("pointermove", move);
    };
  }, []);

  return null;
}

/** Counts the first number in the element's text up from zero, keeping the text around it. */
function countUp(element: HTMLElement) {
  const walker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT);
  let node = walker.nextNode() as Text | null;
  while (node && !/\d/.test(node.nodeValue ?? "")) node = walker.nextNode() as Text | null;
  if (!node) return;
  const text = node.nodeValue!;
  const match = text.match(/\d+/);
  if (!match) return;
  const target = Number(match[0]);
  const textNode = node;
  let last = text;
  const start = performance.now();
  const step = (now: number) => {
    // React changed the text (for example, the language switch): stop and keep its value.
    if (textNode.nodeValue !== last) return;
    const progress = Math.min((now - start) / COUNT_MS, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    last = text.replace(match[0], String(Math.round(target * eased)));
    textNode.nodeValue = last;
    if (progress < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}
