"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import styles from "./WordCycle.module.css";

interface WordCycleProps {
  /** The first phrase is the one rendered on the server and shown without motion. */
  phrases: readonly string[];
  /** Arabic letters join, so Arabic dissolves word by word instead of letter by letter. */
  byWord?: boolean;
  intervalMs?: number;
}

/**
 * With a single phrase (the v2 hero, whose headline is fixed copy) the text is never swapped:
 * its letters form out of a blur on load, then a dissolve wave runs across them every few seconds
 * while the phrase stays readable (styles.wave). The wave pauses off screen ([data-loop]).
 *
 * Headline text that dissolves into a blur and re-forms as the next phrase, like nash.ai's
 * hero. Every phrase sits in the same grid cell, so the heading keeps the size of the longest
 * and nothing below it moves. Only opacity, transform and a short blur change. It cycles only
 * while on screen and the tab is visible; reduced motion and [data-lite] keep the first phrase.
 */
export default function WordCycle({ phrases, byWord = false, intervalMs = 3400 }: WordCycleProps) {
  const [index, setIndex] = useState(0);
  const root = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const node = root.current;
    if (!node || phrases.length < 2 || matchMedia("(prefers-reduced-motion: reduce)").matches)
      return;
    let visible = false;
    const observer = new IntersectionObserver(([entry]) => (visible = entry.isIntersecting));
    observer.observe(node);
    const timer = setInterval(() => {
      if (!visible || document.hidden || document.documentElement.hasAttribute("data-lite")) return;
      setIndex((current) => (current + 1) % phrases.length);
    }, intervalMs);
    return () => {
      clearInterval(timer);
      observer.disconnect();
    };
  }, [phrases.length, intervalMs]);

  return (
    <span
      ref={root}
      className={phrases.length < 2 ? `${styles.cycle} ${styles.wave}` : styles.cycle}
      data-loop={phrases.length < 2 || undefined}
    >
      {phrases.map((phrase, p) => {
        let unit = 0;
        return (
          <span
            key={phrase}
            className={styles.phrase}
            data-active={p === index || undefined}
            aria-hidden={p === index ? undefined : true}
          >
            {phrase.split(" ").map((word, w) => (
              <span key={w}>
                {w > 0 && " "}
                {byWord ? (
                  <span className={styles.unit} style={{ "--i": unit++ } as CSSProperties}>
                    {word}
                  </span>
                ) : (
                  <span className={styles.word}>
                    {[...word].map((letter, l) => (
                      <span
                        key={l}
                        className={styles.unit}
                        style={{ "--i": unit++ } as CSSProperties}
                      >
                        {letter}
                      </span>
                    ))}
                  </span>
                )}
              </span>
            ))}
          </span>
        );
      })}
    </span>
  );
}
