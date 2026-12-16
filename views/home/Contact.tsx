"use client";

import { useEffect, useRef, type FormEvent } from "react";
import { ArrowUpRight, BadgeCheck, CalendarDays, ChevronDown, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { useLang } from "@/components/LanguageProvider";
import Logo from "@/components/Logo";
import { takeRequest } from "@/lib/consultation";
import type { ServiceSlug } from "@/lib/routes";
import styles from "./Contact.module.css";

const email = "info@primelexlawyers.com";
const number = "966530028660";

/** Position in `t.contact.services` of each service page. Intellectual property covers several, so it stays open. */
const OPTIONS: Partial<Record<ServiceSlug, number>> = {
  "real-estate-registry": 9,
  "construction-law": 10,
  "market-entry": 11,
};

export default function Contact() {
  const { t } = useLang();
  const c = t.contact;
  const form = useRef<HTMLFormElement>(null);

  // Fill in what the visitor chose on a service page.
  useEffect(() => {
    const request = takeRequest();
    if (!request || !form.current) return;
    const { service, message } = form.current.elements as unknown as {
      service: HTMLSelectElement;
      message: HTMLTextAreaElement;
    };
    service.value = String(OPTIONS[request.slug] ?? "");
    message.value = request.message ?? "";
  }, []);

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

  return (
    <section id="contact" tabIndex={-1} aria-labelledby="contact-heading"
      className={`${styles.contact} scroll-mt-20 outline-none px-4 sm:px-6`}>
      <div className="max-w-6xl mx-auto grid items-center gap-10 lg:grid-cols-[1fr_1.12fr] lg:gap-16">
        <div className="min-w-0">
          <p className="nash-eyebrow flex items-center gap-3"><Logo className="size-6" />{c.eyebrow}</p>
          <h2 id="contact-heading" className="mt-5 text-4xl sm:text-5xl font-semibold leading-[1.15] rtl:leading-relaxed">
            {c.title}
            <span className="block text-primary font-medium ltr:italic">{c.accent}</span>
          </h2>
          <p className="mt-5 leading-7 text-muted-foreground max-w-md">{c.intro}</p>
          <div className="mt-8 grid gap-5">
            <div className={styles.row}>
              {/* The icons repeat the link beside them, so keyboards and screen readers skip them. */}
              <a href={`tel:+${number}`} tabIndex={-1} aria-hidden="true" className={styles.icon}><Phone /></a>
              <div>
                <span>{c.phone}</span>
                <div className="flex flex-wrap gap-x-4 gap-y-2 items-center">
                  <a dir="ltr" href={`tel:+${number}`}>+966 53 002 8660</a>
                  <a href={`https://wa.me/${number}`} className="inline-flex items-center gap-1.5 text-sm text-primary">
                    <MessageCircle size={16} />{c.whatsapp}
                  </a>
                </div>
              </div>
            </div>
            <div className={styles.row}>
              <a href={`mailto:${email}`} tabIndex={-1} aria-hidden="true" className={styles.icon}><Mail /></a>
              <div><span>{c.email}</span><a dir="ltr" className="wrap-anywhere" href={`mailto:${email}`}>{email}</a></div>
            </div>
            <div className={styles.row}>
              <span aria-hidden="true" className={styles.icon}><MapPin /></span>
              <div><span>{c.location}</span>{t.footer.address}</div>
            </div>
          </div>
          <details className="mt-7 max-w-md">
            <summary className="flex items-center gap-2 text-sm font-medium">
              <BadgeCheck className="text-primary" size={18} />{c.credentials}
              <ChevronDown size={16} />
            </summary>
            <ul className="mt-3 ps-6 list-disc space-y-2 text-sm text-muted-foreground">
              {c.licences.map(item => <li key={item}>{item}</li>)}
            </ul>
          </details>
        </div>

        <form ref={form} className={styles.form} onSubmit={prepareEmail} aria-labelledby="request-title">
          <h3 id="request-title" className="text-xl sm:text-2xl font-semibold mb-6">{c.form}</h3>
          <div className="grid sm:grid-cols-2 gap-x-4 gap-y-5">
            <label>{c.name}
              <input name="name" autoComplete="name" required pattern=".*\S.*" maxLength={80} />
            </label>
            <label>{c.company} <small>({c.optional})</small>
              <input name="company" autoComplete="organization" maxLength={100} />
            </label>
            <label>{c.email}
              <input name="email" type="email" autoComplete="email" dir="ltr" required maxLength={150} />
            </label>
            <div>
              <label htmlFor="contact-phone" className="block">{c.phone}</label>
              <div dir="ltr" className="flex gap-2">
                <input name="code" type="tel" className="max-w-18 text-center" aria-label={c.code}
                  autoComplete="tel-country-code" defaultValue="+966" required pattern="[+][1-9][0-9]{0,2}" />
                <input id="contact-phone" name="phone" type="tel" autoComplete="tel-national"
                  required pattern="(?: *[0-9٠-٩۰-۹]){6,15} *" maxLength={19} />
              </div>
            </div>
            <label className="sm:col-span-2">{c.area}
              <span className={styles.select}>
                <select name="service" required defaultValue="">
                  <option value="" disabled>{c.choose}</option>
                  {c.services.map((service,i) => <option key={i} value={i}>{service}</option>)}
                </select>
                <ChevronDown aria-hidden="true" />
              </span>
            </label>
            <label className="sm:col-span-2">{c.message} <small>({c.optional})</small>
              <textarea name="message" rows={4} maxLength={600} dir="auto" />
            </label>
          </div>
          <button type="submit" className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-primary text-primary-foreground py-3.5 font-semibold text-sm">
            {c.submit}<ArrowUpRight className="size-4 rtl:-scale-x-100" />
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
      </div>
    </section>
  );
}
