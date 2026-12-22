"use client";

import {
  BadgeCheck,
  ChevronDown,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";
import { useLang } from "@/components/LanguageProvider";
import Logo from "@/components/Logo";
import type { ServiceSlug } from "@/lib/routes";
import ConsultForm, { email } from "./ConsultForm";
import styles from "./Contact.module.css";

export { email, OPTIONS } from "./ConsultForm";
const number = "966530028660";

interface ContactProps {
  /** Service whose page this form sits on; it starts chosen in the list. */
  slug?: ServiceSlug;
  /** The contact page has no heading above the form, so this one is the h1. */
  page?: boolean;
}

export default function Contact({ slug, page }: ContactProps) {
  const Title = page ? "h1" : "h2";
  const { t } = useLang();
  const c = t.contact;
  return (
    <section
      id="contact"
      tabIndex={-1}
      aria-labelledby="contact-heading"
      className={`${styles.contact} scroll-mt-20 outline-none px-4 sm:px-6`}
    >
      <div className="max-w-6xl mx-auto grid items-center gap-10 lg:grid-cols-[1fr_1.12fr] lg:gap-16">
        <div className="min-w-0">
          <p className="nash-eyebrow flex items-center gap-3">
            <Logo className="size-6" />
            {c.eyebrow}
          </p>
          <Title
            id="contact-heading"
            className="mt-5 text-4xl sm:text-5xl font-semibold leading-[1.15] rtl:leading-relaxed"
          >
            {c.title}
            <span className="block text-primary font-medium ltr:italic">
              {c.accent}
            </span>
          </Title>
          <p className="mt-5 leading-7 text-muted-foreground max-w-md">
            {c.intro}
          </p>
          <div className="mt-8 grid gap-5">
            <div className={styles.row}>
              {/* The icons repeat the link beside them, so keyboards and screen readers skip them. */}
              <a
                href={`tel:+${number}`}
                tabIndex={-1}
                aria-hidden="true"
                className={styles.icon}
              >
                <Phone />
              </a>
              <div>
                <span>{c.phone}</span>
                <div className="flex flex-wrap gap-x-4 gap-y-2 items-center">
                  <a dir="ltr" href={`tel:+${number}`}>
                    +966 53 002 8660
                  </a>
                  <a
                    href={`https://wa.me/${number}`}
                    className="inline-flex items-center gap-1.5 text-sm text-primary"
                  >
                    <MessageCircle size={16} />
                    {c.whatsapp}
                  </a>
                </div>
              </div>
            </div>
            <div className={styles.row}>
              <a
                href={`mailto:${email}`}
                tabIndex={-1}
                aria-hidden="true"
                className={styles.icon}
              >
                <Mail />
              </a>
              <div>
                <span>{c.email}</span>
                <a dir="ltr" className="wrap-anywhere" href={`mailto:${email}`}>
                  {email}
                </a>
              </div>
            </div>
            <div className={styles.row}>
              <span aria-hidden="true" className={styles.icon}>
                <MapPin />
              </span>
              <div>
                <span>{c.location}</span>
                {t.footer.address}
                <p className="mt-2">{t.footer.hours}</p>
              </div>
            </div>
          </div>
          <details className="mt-7 max-w-md">
            <summary className="flex items-center gap-2 text-sm font-medium">
              <BadgeCheck className="text-primary" size={18} />
              {c.credentials}
              <ChevronDown size={16} />
            </summary>
            <ul className="mt-3 ps-6 list-disc space-y-2 text-sm text-muted-foreground">
              {c.licences.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </details>
        </div>

        <ConsultForm id="contact" slug={slug} prefill={page} />
      </div>
    </section>
  );
}
