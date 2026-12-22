"use client";

import { useEffect, useRef, useState, type FormEvent, type RefObject } from "react";
import { ArrowUpRight, CalendarDays, ChevronDown, Clock, FileCheck2, LoaderCircle, Mail, RotateCcw } from "lucide-react";
import { useLang } from "@/components/LanguageProvider";
import { useCatalog } from "@/components/CatalogProvider";
import { sendConsultation, SERVICE_TOPICS, takeRequest, TOPICS } from "@/lib/consultation";
import type { ServiceSlug } from "@/lib/routes";
import styles from "./Contact.module.css";

export const email = "info@primelexlawyers.com";

/** The topic each service page's form starts with (lib/consultation.ts). */
export const OPTIONS = SERVICE_TOPICS;

/** The backend's field names, and the form's. */
const FIELDS: Record<string, string> = { full_name: "name", email: "email", phone: "phone", topic: "service", company: "company", description: "message" };

/** Arabic and Persian digits as Latin ones: the backend accepts digits, spaces and + - ( ) only. */
const latin = (text: string) => text.replace(/[٠-٩۰-۹]/g, d => String(d.charCodeAt(0) & 0xf));

type Status = { state: "idle" | "sending" } | { state: "sent"; message: string; email: string } | { state: "error"; message: string; fields: Record<string, string> };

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

/**
 * The consultation request form. sendConsultation (lib/consultation.ts) posts it to the backend,
 * which saves it and emails the team. When the backend cannot be reached (an origin it does not
 * allow, such as localhost or a preview, or an outage) the form opens the prefilled email draft
 * instead, so no request is lost.
 */
/** The v2 choices with the dashboard's slugs, by position. */
const c_services = (names: readonly string[]) => names.map((name, i) => ({ slug: TOPICS[i] ?? "other-matter", name }));

export default function ConsultForm({ id, slug, prefill, compact, className = "" }: ConsultFormProps) {
  const { t, lang } = useLang();
  const { topics } = useCatalog();
  /** The dashboard's choices; the v2 copy with its known slugs if the backend was unreachable. */
  const choices = topics.length ? topics : c_services(t.contact.services);
  const [status, setStatus] = useState<Status>({ state: "idle" });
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
    service.value = (request.service !== undefined ? TOPICS[request.service] : request.slug && OPTIONS[request.slug]) ?? "";
    message.value = request.message ?? "";
  }, [prefill]);

  function emailDraft(fields: FormData) {
    const value = (key: string) => String(fields.get(key) ?? "").trim();
    const service = choices.find(choice => choice.slug === value("service"))?.name ?? "";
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

  async function send(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status.state === "sending") return;
    const target = event.currentTarget;
    const fields = new FormData(target);
    const value = (key: string) => String(fields.get(key) ?? "").trim();
    const topic = value("service");
    const label = choices.find(choice => choice.slug === topic)?.name ?? "";
    setStatus({ state: "sending" });
    const result = await sendConsultation({
      full_name: value("name"),
      email: value("email"),
      phone: latin(value("code") + " " + value("phone")),
      topic,
      company: value("company"),
      description: value("message"),
      source: window.location.pathname,
      website: value("website"),
    }, lang, c.area + ": " + label);

    if (result.ok) {
      target.reset();
      setStatus({ state: "sent", message: result.message || c.sent, email: value("email") });
    } else if (result.reason === "invalid") {
      const fields = Object.fromEntries(Object.entries(result.fields).map(([key, text]) => [FIELDS[key] ?? key, text]));
      setStatus({ state: "error", message: result.message, fields });
    } else if (result.reason === "busy") {
      setStatus({ state: "error", message: c.later, fields: {} });
    } else {
      // The backend is not reachable from here: open the email draft instead.
      setStatus({ state: "idle" });
      emailDraft(fields);
    }
  }

  /** The backend's message for a field, under it. */
  const fieldError = (name: string) => {
    const text = status.state === "error" ? status.fields[name] : undefined;
    return text ? <span id={`${id}-${name}-error`} className="mt-1.5 block text-xs font-medium text-primary">{text}</span> : null;
  };
  const invalid = (name: string) =>
    status.state === "error" && status.fields[name] ? { "aria-invalid": true, "aria-describedby": `${id}-${name}-error` } : {};

  const Title = compact ? "h2" : "h3";

  return (
    <form ref={form} className={`${styles.form} relative ${className}`} onSubmit={send} aria-labelledby={`${id}-title`} aria-busy={status.state === "sending"}>
      <Title id={`${id}-title`} className={`font-semibold text-start ${compact ? "text-lg sm:text-xl mb-5" : "text-xl sm:text-2xl mb-6"}`}>
        {c.form}
      </Title>
      <div className={`grid sm:grid-cols-2 gap-x-4 text-start ${compact ? "gap-y-4" : "gap-y-5"}`}>
        <label>{c.name}
          <input name="name" autoComplete="name" required pattern=".*\S.*" maxLength={120} {...invalid("name")} />
          {fieldError("name")}
        </label>
        <label>{c.company} <small>({c.optional})</small>
          <input name="company" autoComplete="organization" maxLength={160} {...invalid("company")} />
          {fieldError("company")}
        </label>
        <label>{c.email}
          <input name="email" type="email" autoComplete="email" dir="ltr" required maxLength={190} {...invalid("email")} />
          {fieldError("email")}
        </label>
        <div>
          <label htmlFor={`${id}-phone`} className="block">{c.phone}</label>
          <div dir="ltr" className="flex gap-2">
            <input name="code" type="tel" className="max-w-18 text-center" aria-label={c.code}
              autoComplete="tel-country-code" defaultValue="+966" required pattern="[+][1-9][0-9]{0,2}" />
            <input id={`${id}-phone`} name="phone" type="tel" autoComplete="tel-national"
              required pattern="(?: *[0-9٠-٩۰-۹]){6,15} *" maxLength={19} {...invalid("phone")} />
          </div>
          {fieldError("phone")}
        </div>
        <label className="sm:col-span-2">{c.area}
          <span className={styles.select}>
            <select name="service" required {...invalid("service")} defaultValue={(slug && OPTIONS[slug]) || ""}>
              <option value="" disabled>{c.choose}</option>
              {choices.map(choice => <option key={choice.slug} value={choice.slug}>{choice.name}</option>)}
            </select>
            <ChevronDown aria-hidden="true" />
          </span>
          {fieldError("service")}
        </label>
        <label className="sm:col-span-2">{c.message} <small>({c.optional})</small>
          <textarea ref={message} name="message" rows={compact ? 2 : 4} maxLength={5000} dir="auto" className={compact ? styles.short : undefined} {...invalid("message")} />
          {fieldError("message")}
        </label>
      </div>
      {/* The backend's bot trap: people never see or reach it, so it stays empty. */}
      <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="absolute inset-s-[-9999px] size-px opacity-0" />
      {status.state === "sent" && (
        <Sent message={status.message} email={status.email} compact={compact}
          onAgain={() => { setStatus({ state: "idle" }); requestAnimationFrame(() => form.current?.querySelector("input")?.focus()); }} />
      )}
      {status.state === "error" && (
        <p role="alert" className="mt-5 rounded-2xl border border-primary/30 bg-primary/8 p-4 text-sm font-medium text-primary">{status.message}</p>
      )}
      <button type="submit" disabled={status.state === "sending"}
        className={`${compact ? "mt-5" : "mt-6"} flex w-full items-center justify-center gap-2 rounded-full bg-primary text-primary-foreground py-3.5 font-semibold text-sm disabled:opacity-70`}>
        {status.state === "sending" ? (
          <><LoaderCircle aria-hidden="true" className="size-4 animate-spin" />{c.sending}</>
        ) : (
          <>{c.submit}<ArrowUpRight className="size-4 rtl:-scale-x-100" /></>
        )}
      </button>
      <p className="text-center text-xs leading-5 mt-3 text-muted-foreground">{c.note}</p>
      <a
        href="https://calendly.com/primelexlawyers-info/30min"
        target="_blank"
        rel="noopener noreferrer"
        className="mt-4 flex w-full items-center justify-center gap-2 rounded-full border border-border py-3 text-sm font-semibold transition-colors hover:border-primary hover:text-primary"
      >
        <CalendarDays size={16} aria-hidden="true" />{c.book}
      </a>
    </form>
  );
}

/**
 * Covers the form once the request is sent: a check that draws itself, the backend's message,
 * where the reply goes, and the next steps in the v2 copy's own words. Takes focus, so screen
 * readers announce it, and gives the form back with "Send another request".
 */
function Sent({ message, email: address, compact, onAgain }: { message: string; email: string; compact?: boolean; onAgain: () => void }) {
  const { t } = useLang();
  const c = t.contact;
  const panel = useRef<HTMLDivElement>(null);
  useEffect(() => panel.current?.focus(), []);
  const assessment = t.process.steps[1];
  return (
    <div ref={panel} role="status" tabIndex={-1} className={`${styles.sent} text-center`}>
      <span aria-hidden="true" className={styles.mark}>
        <svg viewBox="0 0 52 52"><path d="M15 27.5l7.5 7.5L38 18" /></svg>
      </span>
      <h3 className={`font-semibold ${compact ? "text-xl" : "text-2xl"}`}>{c.sentTitle}</h3>
      <p className="mt-2 max-w-sm text-sm leading-relaxed text-muted-foreground">{message}</p>
      {address && (
        <p className="mt-4 inline-flex max-w-full items-center gap-2 rounded-full border border-border bg-background/70 px-3.5 py-1.5 text-xs font-medium">
          <Mail aria-hidden="true" className="size-3.5 shrink-0 text-primary" />
          <span className="truncate">{c.replyTo.replace("{email}", "")}<bdi dir="ltr">{address}</bdi></span>
        </p>
      )}
      <div className="mt-6 w-full max-w-sm text-start">
        <p className="text-xs font-semibold uppercase tracking-wider text-primary rtl:normal-case rtl:tracking-normal">{c.next}</p>
        <ol className="mt-3 grid gap-3 text-sm">
          <li className={styles.step} style={{ animationDelay: "550ms" }}>
            <Clock aria-hidden="true" className="size-4 shrink-0 text-primary" />
            <span>{t.hero.trust}</span>
          </li>
          <li className={styles.step} style={{ animationDelay: "700ms" }}>
            <FileCheck2 aria-hidden="true" className="size-4 shrink-0 text-primary" />
            <span><strong className="font-semibold">{assessment.title}</strong> {assessment.desc}</span>
          </li>
        </ol>
      </div>
      <button type="button" onClick={onAgain}
        className="mt-7 inline-flex items-center gap-2 rounded-full border border-border px-5 py-2.5 text-sm font-semibold transition-colors hover:border-primary hover:text-primary">
        <RotateCcw aria-hidden="true" className="size-4" />{c.again}
      </button>
    </div>
  );
}
