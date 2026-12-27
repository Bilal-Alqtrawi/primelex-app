"use client";

import Image from "next/image";
import { useLang } from "@/components/LanguageProvider";
import type { ApiLogo } from "@/lib/api";
import Reveal from "@/components/ui/Reveal";
import styles from "./TrustedBy.module.css";

/**
 * Circuit lines framing the logo wall, as on nash.ai: dotted traces that turn at 45°, with a
 * light running along each one to a node. Drawn at a fixed size and centred on the rows, so
 * nothing stretches; the ends run off screen. Shown from md up. The lights are elements over the
 * drawing, moved by the trace0 to trace3 keyframes in TrustedBy.module.css, which repeat these
 * corners: change both together.
 */
const TRACES = [
  "M1000 4 H480 L444 40 V160 L480 196 H700",
  "M1000 196 H1520 L1556 160 V40 L1520 4 H1300",
  "M0 100 H444",
  "M2000 100 H1556",
];
const NODES = [
  [700, 196],
  [1300, 4],
  [444, 100],
  [1556, 100],
];

function Circuit() {
  return (
    <div aria-hidden="true" data-loop className={styles.circuit}>
      <svg viewBox="0 0 2000 200">
        {TRACES.map((d) => (
          <path key={d} d={d} className={styles.trace} />
        ))}
        {NODES.map(([x, y]) => (
          <circle key={x} cx={x} cy={y} r="3.5" className={styles.node} />
        ))}
      </svg>
      {TRACES.map((d) => (
        <span key={d} className={styles.spark} />
      ))}
      {NODES.map(([x, y], index) => (
        <span
          key={x}
          className={styles.ring}
          style={{ left: `${x / 16}rem`, top: `${y / 16}rem`, animationDelay: index * 0.6 + "s" }}
        />
      ))}
    </div>
  );
}

/** Two identical lists, each at least a viewport wide, keep the loop seamless. */
function Row({ logos, reverse = false }: { logos: ApiLogo[]; reverse?: boolean }) {
  const repeats = Math.ceil(8 / logos.length);
  return (
    <div data-loop data-no-reveal aria-hidden={reverse || undefined} className={styles.row}>
      <div className={`${styles.track} ${reverse ? styles.reverse : ""}`}>
        {[0, 1].map((copy) => (
          <ul key={copy} aria-hidden={copy === 1 || undefined} className={styles.sequence}>
            {Array.from({ length: repeats }, (_, repeat) =>
              logos.map(({ uuid, title, image_url }) => (
                <li
                  key={`${repeat}-${uuid}`}
                  aria-hidden={repeat > 0 || undefined}
                  className={styles.item}
                >
                  <Image
                    src={image_url}
                    alt={title ?? ""}
                    width={160}
                    height={40}
                    className={`${styles.logo} h-8 w-24 object-contain sm:h-10 sm:w-32`}
                  />
                  <span aria-hidden="true">{title}</span>
                </li>
              )),
            )}
          </ul>
        ))}
      </div>
    </div>
  );
}

export default function TrustedBy({ logos }: { logos: ApiLogo[] }) {
  const { t } = useLang();
  const half = Math.ceil(logos.length / 2);
  const shifted = [...logos.slice(half), ...logos.slice(0, half)];

  return (
    <section
      id="clients"
      aria-labelledby="clients-heading"
      className={`${styles.section} scroll-mt-28 border-b border-border py-12 sm:py-16`}
    >
      <Reveal className="mx-auto max-w-2xl px-4 text-center">
        <p className="nash-eyebrow">{t.trusted.eyebrow}</p>
        <h2
          id="clients-heading"
          className="mt-3 text-2xl font-semibold tracking-tight text-balance sm:text-3xl"
        >
          {t.trusted.title}
        </h2>
        <p className="mt-4 leading-relaxed text-muted-foreground">{t.trusted.intro}</p>
      </Reveal>
      {logos.length > 0 && (
        <div className="relative mt-8 flex flex-col gap-4 sm:mt-10 sm:gap-6">
          <Circuit />
          <Row logos={logos} />
          <Row logos={shifted} reverse />
        </div>
      )}
    </section>
  );
}
