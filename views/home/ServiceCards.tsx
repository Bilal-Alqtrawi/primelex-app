"use client";

import { useRef, useState, type MouseEvent, type SyntheticEvent } from "react";
import {
  ArrowRight,
  BadgeCheck,
  ClipboardCheck,
  Copyright,
  Handshake,
  Languages,
  Lightbulb,
  Package,
  Plus,
  Radar,
  Scale,
  X,
  type LucideIcon,
} from "lucide-react";
import { useLang } from "@/components/LanguageProvider";
import Reveal from "@/components/ui/Reveal";
import styles from "./ServiceCards.module.css";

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

const EASE = "cubic-bezier(.22, 1, .36, 1)";

/** The transform that lays the dialog exactly over its card. */
function over(card: HTMLElement, dialog: HTMLElement) {
  const from = card.getBoundingClientRect();
  const to = dialog.getBoundingClientRect();
  return `translate(${from.left - to.left}px, ${from.top - to.top}px) scale(${from.width / to.width}, ${from.height / to.height})`;
}

const still = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

interface ServiceCardsProps {
  /** Receives the position of a service in `t.services.list`. */
  onAsk: (service: number) => void;
}

/** Grid of services. A card grows into a dialog with its details, and shrinks back when closed. */
export default function ServiceCards({ onAsk }: ServiceCardsProps) {
  const { t } = useLang();
  const { list, more } = t.services;
  const cards = useRef<(HTMLElement | null)[]>([]);
  const dialogs = useRef<(HTMLDialogElement | null)[]>([]);
  /** The card whose dialog is open: it stays hidden while its dialog stands in for it. */
  const [open, setOpen] = useState<number | null>(null);

  function show(index: number) {
    const card = cards.current[index];
    const dialog = dialogs.current[index];
    if (!card || !dialog || dialog.open) return;
    dialog.showModal();
    setOpen(index);
    if (still()) return;
    dialog.animate(
      { transform: [over(card, dialog), "none"] },
      { duration: 260, easing: EASE },
    );
    dialog.firstElementChild?.animate(
      { opacity: [0, 1], transform: ["translateY(8px)", "none"] },
      { duration: 160, delay: 50, easing: "ease-out", fill: "backwards" },
    );
  }

  async function hide(index: number) {
    const card = cards.current[index];
    const dialog = dialogs.current[index];
    if (!card || !dialog?.open || dialog.hasAttribute("data-closing")) return;
    if (!still()) {
      dialog.toggleAttribute("data-closing", true);
      dialog.firstElementChild?.animate({ opacity: [1, 0] }, { duration: 80, fill: "forwards" });
      const shrink = dialog.animate(
        { transform: ["none", over(card, dialog)] },
        { duration: 200, easing: EASE, fill: "forwards" },
      );
      // Rejects if the animation is cancelled, for example when the page changes.
      await shrink.finished.catch(() => {});
    }
    dialog.close();
  }

  function closed(index: number) {
    const dialog = dialogs.current[index];
    dialog?.getAnimations({ subtree: true }).forEach((animation) => animation.cancel());
    dialog?.removeAttribute("data-closing");
    setOpen(null);
  }

  return (
    <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {list.map((service, index) => {
        const Icon = ICONS[index];
        return (
          // Nine cards leave one alone in a two-column row, so it takes the full row there.
          <li key={service.title} className="sm:max-lg:last:col-span-2">
            <Reveal delay={(index % 3) * 70} className="h-full">
              <article
                ref={(node) => { cards.current[index] = node; }}
                data-open={open === index || undefined}
                className={`${styles.card} nash-surface-hover group relative flex h-full flex-col rounded-3xl border border-border bg-card p-6 sm:p-7`}
              >
                <span className="grid size-13 place-items-center rounded-2xl border border-primary/25 bg-primary/10 text-primary transition-colors duration-300 group-hover:bg-primary group-hover:text-primary-foreground">
                  <Icon aria-hidden="true" className="size-6" />
                </span>
                <h3 className="mt-6 text-xl font-semibold leading-snug text-balance">{service.title}</h3>
                <p className="mt-3 mb-7 text-sm leading-relaxed text-muted-foreground">{service.desc}</p>
                {/* The button covers the whole card, so a click anywhere on it opens the details. */}
                <button
                  type="button"
                  aria-haspopup="dialog"
                  onClick={() => show(index)}
                  className="mt-auto inline-flex w-fit items-center gap-3 rounded-full text-sm font-semibold transition-colors after:absolute after:inset-0 after:rounded-3xl group-hover:text-primary"
                >
                  <span className="grid size-9 place-items-center rounded-full border border-border transition duration-300 group-hover:rotate-90 group-hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground">
                    <Plus aria-hidden="true" className="size-4" />
                  </span>
                  {more}
                  <span className="sr-only">: {service.title}</span>
                </button>
              </article>
            </Reveal>
            <Details
              index={index}
              ref={(node) => { dialogs.current[index] = node; }}
              onHide={() => hide(index)}
              onClosed={() => closed(index)}
              onAsk={() => {
                // Closed at once, so the page can scroll and focus the form.
                dialogs.current[index]?.close();
                onAsk(index);
              }}
            />
          </li>
        );
      })}
    </ul>
  );
}

interface DetailsProps {
  index: number;
  ref: (node: HTMLDialogElement | null) => void;
  onHide: () => void;
  onClosed: () => void;
  onAsk: () => void;
}

function Details({ index, ref, onHide, onClosed, onAsk }: DetailsProps) {
  const { t } = useLang();
  const { ask, close, how, list } = t.services;
  const service = list[index];
  const Icon = ICONS[index];
  const title = `service-${index}-title`;

  return (
    <dialog
      ref={ref}
      aria-labelledby={title}
      className={styles.dialog}
      onCancel={(event: SyntheticEvent) => {
        event.preventDefault();
        onHide();
      }}
      onClose={onClosed}
      onClick={(event: MouseEvent) => {
        // The content fills the dialog, so only a click on the backdrop targets the dialog itself.
        if (event.target === event.currentTarget) onHide();
      }}
    >
      <div className={`${styles.content} p-6 sm:p-9`}>
        <div className="flex items-start justify-between gap-4">
          <span className="grid size-14 place-items-center rounded-2xl bg-primary text-primary-foreground">
            <Icon aria-hidden="true" className="size-6" />
          </span>
          <button
            type="button"
            aria-label={close}
            onClick={onHide}
            className="grid size-11 place-items-center rounded-full border border-border transition hover:rotate-90 hover:border-primary hover:text-primary"
          >
            <X aria-hidden="true" className="size-5" />
          </button>
        </div>
        <h3 id={title} className="mt-6 text-2xl font-semibold leading-snug text-balance sm:text-3xl">
          {service.title}
        </h3>
        <p className="mt-4 leading-relaxed text-muted-foreground">{service.details}</p>

        <h4 className="mt-7 text-sm font-semibold text-primary">{how}</h4>
        <ol className="mt-3 grid gap-2.5">
          {service.steps.map((step, position) => (
            <li key={step} className="flex items-center gap-3.5 rounded-2xl border border-border bg-background/60 p-3.5 text-sm font-medium leading-snug">
              <span aria-hidden="true" className="grid size-7 shrink-0 place-items-center rounded-full bg-primary/10 text-xs font-semibold text-primary">
                {position + 1}
              </span>
              {step}
            </li>
          ))}
        </ol>

        <button
          type="button"
          onClick={onAsk}
          className="group mt-8 inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-transform active:scale-95"
        >
          {ask}
          <ArrowRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-0.5 rtl:rotate-180 rtl:group-hover:-translate-x-0.5" />
        </button>
      </div>
    </dialog>
  );
}
