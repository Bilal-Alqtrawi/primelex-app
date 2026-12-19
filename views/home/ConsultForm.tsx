"use client";

import { useEffect, useRef, type FormEvent, type RefObject } from "react";
import { ArrowUpRight, CalendarDays, ChevronDown } from "lucide-react";
import { useLang } from "@/components/LanguageProvider";
import { takeRequest } from "@/lib/consultation";
import type { ServiceSlug } from "@/lib/routes";
import styles from "./Contact.module.css";

export const email = "info@primelexlawyers.com";

/** Position in `t.contact.services` of each service page. Intellectual property covers several, so it stays open. */
export const OPTIONS: Partial<Record<ServiceSlug, number>> = {
  "real-estate-registry": 9,
  "construction-law": 10,
  "market-entry": 11,
};

interface ConsultFormProps {
  /** Prefix for the element ids, so two forms can share a page. */
  id: string;
  /** Service whose page this form sits on; it starts chosen in the list. */
  slug?: ServiceSlug;
  /** Fill in what the visitor chose elsewhere (a service page, a review). Only the contact page does. */
  prefill?: boolean;
  /** The homepage hero version: no company field and no booking link, shorter message box. */
  compact?: boolean;
  className?: string;
}

const TYPE_MS = 45;
const ERASE_MS = 18;
const HOLD_MS = 1800;

/**
 * Types example requests into the empty message box as its placeholder, one after another,
 * like nash.ai's chat card. Stops for good once the visitor focuses the box or it has text,
 * pauses off screen, and does nothing under reduced motion or [data-lite].
 */
function useTypingExamples(box: RefObject<HTMLTextAreaElement | null>, examples: readonly string[]) {
  useEffect(() => {
    const node = box.current;
    if (!node || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let timer = 0;
    let visible = false;
    let stopped = false;
    let example = 0;
    let length = 0;
    let erasing = false;

    const stop = () => {
      stopped = true;
      clearTimeout(timer);
      node.placeholder = "";
    };
    const step = () => {
      if (stopped) return;
      if (node.value || document.activeElement === node) return stop();
      if (!visible || document.hidden || document.documentElement.hasAttribute("data-lite")) {
        timer = window.setTimeout(step, 500);
        return;
      }
      const text = examples[example];
      length += erasing ? -1 : 1;
      node.placeholder = text.slice(0, length) + (erasing ? "" : "|");
      let wait = erasing ? ERASE_MS : TYPE_MS;
      if (!erasing && length >= text.length) {
        node.placeholder = text;
        erasing = true;
        wait = HOLD_MS;
      } else if (erasing && length <= 0) {
        erasing = false;
        example = (example + 1) % examples.length;
        wait = 400;
      }
      timer = window.setTimeout(step, wait);
    };

    const observer = new IntersectionObserver(([entry]) => (visible = entry.isIntersecting));
    observer.observe(node);
    node.addEventListener("focus", stop);
    timer = window.setTimeout(step, 1200);
    return () => {
      clearTimeout(timer);
      observer.disconnect();
      node.removeEventListener("focus", stop);
      node.placeholder = "";
    };
  }, [box, examples]);
}

/** The consultation request form. It opens a prefilled email draft; there is no backend. */
export default function ConsultForm({ id, slug, prefill, compact, className = "" }: ConsultFormProps) {
  const { t } = useLang();
  const c = t.contact;
  const form = useRef<HTMLFormElement>(null);
  const message = useRef<HTMLTextAreaElement>(null);
  useTypingExamples(message, c.examples);

  useEffect(() => {
    if (!prefill) return;
    const request = takeRequest();
    if (!request || !form.current) return;
    const { service, message } = form.current.elements as unknown as {
      service: HTMLSelectElement;
      message: HTMLTextAreaElement;
    };
    service.value = String(request.service ?? (request.slug && OPTIONS[request.slug]) ?? "");
    message.value = request.message ?? "";
  }, [prefill]);

  function prepareEmail(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const fields = new FormData(event.currentTarget);
    const value = (key: string) => String(fields.get(key) ?? "").trim();
    const service = c.services[Number(value("service"))];
    const subject = encodeURIComponent(`${c.subject} — ${service}`);
    const body = [
      c.name + ": " + value("name"),
      value("company") && c.company + ": " + value("company"),
      c.email + ": " + value("email"),
      c.phone + ": " + value("code") + " " + value("phone"),
      service,
      value("message"),
    ].filter(Boolean).join("\r\n");
    window.location.href = `mailto:${email}?subject=${subject}&body=${encodeURIComponent(body)}`;
  }

  const Title = compact ? "h2" : "h3";

  return (
    <form ref={form} className={`${styles.form} ${className}`} onSubmit={prepareEmail} aria-labelledby={`${id}-title`}>
      <Title id={`${id}-title`} className={`font-semibold text-start ${compact ? "text-lg sm:text-xl mb-5" : "text-xl sm:text-2xl mb-6"}`}>
        {c.form}
      </Title>
      <div className={`grid sm:grid-cols-2 gap-x-4 text-start ${compact ? "gap-y-4" : "gap-y-5"}`}>
        <label className={compact ? "sm:col-span-2" : undefined}>{c.name}
          <input name="name" autoComplete="name" required pattern=".*\S.*" maxLength={80} />
        </label>
        {!compact && (
          <label>{c.company} <small>({c.optional})</small>
            <input name="company" autoComplete="organization" maxLength={100} />
          </label>
        )}
        <label>{c.email}
          <input name="email" type="email" autoComplete="email" dir="ltr" required maxLength={150} />
        </label>
        <div>
          <label htmlFor={`${id}-phone`} className="block">{c.phone}</label>
          <div dir="ltr" className="flex gap-2">
            <input name="code" type="tel" className="max-w-18 text-center" aria-label={c.code}
              autoComplete="tel-country-code" defaultValue="+966" required pattern="[+][1-9][0-9]{0,2}" />
            <input id={`${id}-phone`} name="phone" type="tel" autoComplete="tel-national"
              required pattern="(?: *[0-9٠-٩۰-۹]){6,15} *" maxLength={19} />
          </div>
        </div>
        <label className="sm:col-span-2">{c.area}
          <span className={styles.select}>
            <select name="service" required defaultValue={slug && OPTIONS[slug] !== undefined ? String(OPTIONS[slug]) : ""}>
              <option value="" disabled>{c.choose}</option>
              {c.services.map((service, i) => <option key={i} value={i}>{service}</option>)}
            </select>
            <ChevronDown aria-hidden="true" />
          </span>
        </label>
        <label className="sm:col-span-2">{c.message} <small>({c.optional})</small>
          <textarea ref={message} name="message" rows={compact ? 2 : 4} maxLength={600} dir="auto" className={compact ? styles.short : undefined} />
        </label>
      </div>
      <button type="submit" className={`${compact ? "mt-5" : "mt-6"} flex w-full items-center justify-center gap-2 rounded-full bg-primary text-primary-foreground py-3.5 font-semibold text-sm`}>
        {c.submit}<ArrowUpRight className="size-4 rtl:-scale-x-100" />
      </button>
      <p className="text-center text-xs leading-5 mt-3 text-muted-foreground">{c.note}</p>
      {!compact && (
        <a
          href="https://calendly.com/primelexlawyers-info/30min"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 flex w-full items-center justify-center gap-2 rounded-full border border-border py-3 text-sm font-semibold transition-colors hover:border-primary hover:text-primary"
        >
          <CalendarDays size={16} aria-hidden="true" />{c.book}
        </a>
      )}
    </form>
  );
}
