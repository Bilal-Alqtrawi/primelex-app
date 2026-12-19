"use client";

import Image from "next/image";
import type { ReactNode } from "react";
import { useLang } from "@/components/LanguageProvider";
import Reveal from "@/components/ui/Reveal";
import styles from "./TrustedBy.module.css";

/**
 * Client logos, shown only with each client's permission.
 * 1. Put the file in public/clients (SVG is best; a PNG with a transparent background works too).
 * 2. Add it here: { name: "Client name", src: "/clients/client.svg", width: 160, height: 48 },
 *    with width and height in the file's own proportions (any size; it is scaled to the row height).
 * Logos of any color are shown in one muted color that matches the theme.
 * While this is empty, the rows show the client groups from the live site as text.
 */
const LOGOS: { name: string; src: string; width: number; height: number }[] = [];

/** Same order as `t.trusted.groups`. Each placeholder gets its own type style. */
const MARKS: string[] = [
  "text-xl font-black uppercase italic tracking-tight",
  "text-xl font-semibold",
  "font-serif text-2xl italic",
  "text-sm font-bold uppercase tracking-[0.2em]",
  "text-2xl font-light",
  "font-mono text-lg font-bold",
];

/** One moving row: four copies of the list, so moving by half of them loops without a seam. */
function Row({ items, reverse }: { items: ReactNode[]; reverse?: boolean }) {
  return (
    <div className={styles.row}>
      <div data-loop className={`${styles.track} ${reverse ? styles.reverse : ""}`}>
        {[0, 1, 2, 3].map((copy) => (
          <ul key={copy} aria-hidden={copy > 0 || undefined} className="flex shrink-0 items-center">
            {items.map((item, index) => (
              <li key={index} className={styles.item}>
                {item}
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}

export default function TrustedBy() {
  const { t } = useLang();

  let items: ReactNode[] = LOGOS.length
    ? LOGOS.map(({ name, src, width, height }) => (
        <Image
          key={name}
          src={src}
          alt={name}
          width={width}
          height={height}
          className={`${styles.logo} h-8 w-auto max-w-40 object-contain sm:h-10`}
        />
      ))
    : t.trusted.groups.map((group, index) => (
        <span key={group} className={`whitespace-nowrap rtl:font-semibold rtl:tracking-normal rtl:not-italic ${MARKS[index]}`}>
          {group}
        </span>
      ));
  // With only a few logos, repeat them so each row is long enough to look full.
  while (items.length < 6) items = [...items, ...items];

  // The second row starts halfway through the list, so the two rows never line up.
  const half = Math.ceil(items.length / 2);
  const shifted = [...items.slice(half), ...items.slice(0, half)];

  return (
    <section
      id="clients"
      aria-labelledby="clients-heading"
      className={`${styles.section} scroll-mt-28 border-b border-border py-12 sm:py-16`}
    >
      <Reveal className="mx-auto mb-8 max-w-2xl px-4 text-center sm:mb-10">
        <p className="nash-eyebrow">{t.trusted.eyebrow}</p>
        <h2 id="clients-heading" className="mt-3 text-2xl font-semibold tracking-tight text-balance sm:text-3xl">
          {t.trusted.title}
        </h2>
      </Reveal>
      <div className="relative flex flex-col gap-4 sm:gap-6">
        <Row items={items} />
        <Row items={shifted} reverse />
      </div>
    </section>
  );
}
