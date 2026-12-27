"use client";

import {
  memo,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type Ref,
  type RefObject,
} from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowDown,
  Search,
  Plus,
  CalendarDays,
  ArrowUpRight,
  Check,
  Ellipsis,
  Mail,
  MessageCircle,
} from "lucide-react";
import { useCatalog } from "@/components/CatalogProvider";
import { useLang } from "@/components/LanguageProvider";
import Logo from "@/components/Logo";
import ThemeSwitcher from "@/components/ThemeSwitcher";
import SiteHeader from "@/components/layout/Header";
import SiteFooter from "@/components/layout/Footer";
import Breadcrumb from "@/components/ui/Breadcrumb";
import { SERVICE_TOPICS, TOPICS } from "@/lib/consultation";
import type { ConsultationHandle } from "@/views/home/ConsultForm";
import Contact from "@/views/home/Contact";
import type { ServiceSlug } from "@/lib/routes";
import type { Catalogue, Overview, Service } from "@/lib/services";
import { PRESENTATION } from "./presentation";
import ExaminationFile from "./ExaminationFile";
import HeroViewSwitcher, { useHeroView } from "./HeroViewSwitcher";
import RegistryFeature from "./RegistryFeature";
import styles from "./service.module.css";

const Header = memo(SiteHeader);
const Footer = memo(SiteFooter);
const container = "max-w-6xl mx-auto px-4 sm:px-6";
const phone = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.replace(/\D/g, "");

interface ServiceDetailsProps {
  slug: ServiceSlug;
  data: Catalogue | Overview;
}

/**
 * Marks the elements with data-visible while on screen, which runs their CSS animations (the
 * orbit ring on the hero button, the light tracing the closing card): they stay paused otherwise.
 */
function useVisible(refs: RefObject<HTMLElement | null>[]) {
  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        entry.target.toggleAttribute("data-visible", entry.isIntersecting);
      }
    });
    for (const ref of refs) {
      if (ref.current) observer.observe(ref.current);
    }
    return () => observer.disconnect();
    // The refs are stable objects; their elements are set before effects run.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
}

/** The detail page shared by every service: copy comes from lib/services, icons from presentation.ts. */
export default function ServiceDetails({ slug, data }: ServiceDetailsProps) {
  if ("items" in data) return <OverviewPage slug={slug} data={data} />;
  return <CataloguePage slug={slug} data={data} />;
}

function ServiceBody({ slug }: { slug?: string }) {
  const { lang } = useLang();
  // Reload the expanded detail when a server refresh replaces the catalog.
  const { areas } = useCatalog();
  const [body, setBody] = useState("");
  useEffect(() => {
    if (!slug) return;
    const controller = new AbortController();
    fetch("/api/service?" + new URLSearchParams({ lang, slug }), {
      cache: "no-store",
      signal: controller.signal,
    })
      .then((response) => (response.ok ? response.json() : null))
      .then((data) => {
        if (!controller.signal.aborted) setBody(data?.body ?? "");
      })
      .catch(() => {
        /* The service summary remains available. */
      });
    return () => controller.abort();
  }, [areas, lang, slug]);
  return body ? <p className="mt-3 whitespace-pre-line leading-relaxed">{body}</p> : null;
}

function OverviewPage({ slug, data }: { slug: ServiceSlug; data: Overview }) {
  const { lang, t } = useLang();
  const heroButton = useRef<HTMLButtonElement>(null);
  const booking = useRef<HTMLElement>(null);
  const bookingButton = useRef<HTMLButtonElement>(null);
  useVisible([heroButton, booking, bookingButton]);
  const { itemIcons = [], peopleIcons } = PRESENTATION[slug];
  const number = (i: number) =>
    String(i + 1)
      .padStart(2, "0")
      .replace(/\d/g, (d) => (lang === "ar" ? "٠١٢٣٤٥٦٧٨٩"[+d] : d));
  function consult() {
    document.getElementById("contact")?.scrollIntoView({ block: "start" });
  }
  return (
    <div className={styles.page}>
      <Header active="#services" onOpenConsult={consult} />
      <main className={styles.registry}>
        <ServiceHero
          slug={slug}
          data={data}
          standalone={false}
          consult={consult}
          heroButton={heroButton}
        />
        <div className={`${container} ${styles.sections}`}>
          <section id="finder" className="scroll-mt-28">
            <h2>{data.choose}</h2>
            {!data.items.length && <p>{t.service.empty}</p>}
            <ol className="grid gap-5 md:grid-cols-2">
              {data.items.map(({ title, desc, slug: serviceId }, i) => {
                const Icon = itemIcons[i] ?? Check;
                return (
                  <li
                    key={serviceId ?? title}
                    className={
                      i === data.items.length - 1 && data.items.length % 2
                        ? "md:col-span-2"
                        : undefined
                    }
                  >
                    <article
                      data-spotlight
                      className={`${styles.panel} ${styles.item} group h-full`}
                    >
                      <div className="flex items-start justify-between gap-4">
                        <span className={styles.itemIcon}>
                          <Icon aria-hidden="true" className="size-6" strokeWidth={1.7} />
                        </span>
                        <span aria-hidden="true" className={styles.itemNumber}>
                          {number(i)}
                        </span>
                      </div>
                      <h3 className="mt-5 text-xl font-semibold leading-snug">{title}</h3>
                      {desc && <p className="mt-3 leading-relaxed text-muted-foreground">{desc}</p>}
                      <ServiceBody key={serviceId} slug={serviceId} />
                    </article>
                  </li>
                );
              })}
            </ol>
          </section>
          {data.people.length > 0 && (
            <section>
              <h2>{data.audience}</h2>
              <ul className="grid gap-4 sm:grid-cols-2">
                {data.people.map((person, i) => {
                  const Icon = peopleIcons[i] ?? Check;
                  return (
                    <li className={`${styles.audienceCard} ${styles.person}`} key={person}>
                      <Icon className="text-primary" />
                      {person}
                    </li>
                  );
                })}
              </ul>
            </section>
          )}
          <section ref={booking} className={styles.booking}>
            <h2>{data.booking}</h2>
            <button
              ref={bookingButton}
              className={`${styles.action} ${styles.orbit}`}
              onClick={consult}
            >
              {data.bookingCta}
              <CalendarDays className="size-4.5" />
            </button>
          </section>
        </div>
        <Contact slug={slug} />
      </main>
      <Footer />
      <ThemeSwitcher />
    </div>
  );
}

function CataloguePage({ slug, data }: { slug: ServiceSlug; data: Catalogue }) {
  const { t } = useLang();
  const r = t.service;
  const { typeIcons } = PRESENTATION[slug];
  /** The registry keeps its own dark gold palette; other services follow the site theme. */
  const gold = slug === "real-estate-registry";
  /** The registry also stands on its own, without the site header and footer. */
  const standalone = gold;
  const heroButton = useRef<HTMLButtonElement>(null);
  const booking = useRef<HTMLElement>(null);
  const bookingButton = useRef<HTMLButtonElement>(null);

  useVisible([heroButton, booking, bookingButton]);

  const services = useMemo(() => data.groups.flatMap((group) => group.services), [data]);
  const [type, setType] = useState(0);
  const [index, setIndex] = useState(0);
  const current = services[index] ?? services[0];
  const originalIndex = current?.originalIndex ?? index;
  const formRef = useRef<ConsultationHandle>(null);
  /** Every request fills in the contact form at the bottom of this page, then scrolls to it. */
  const consult = useCallback(
    (message?: string) => {
      const form = document.getElementById("contact");
      if (message) {
        const topic =
          slug === "intellectual-property"
            ? TOPICS[[0, 1, 0, 2, 2, 2, 3, 3, 3][originalIndex] ?? 11]
            : SERVICE_TOPICS[slug];
        formRef.current?.select(topic ?? "", message);
      }
      form?.scrollIntoView({ block: "start" });
      form?.focus({ preventScroll: true });
    },
    [slug, originalIndex],
  );
  const ask = useCallback(() => consult(), [consult]);

  const TypeIcon = typeIcons[type];

  const selectService = useCallback((id: number) => {
    setIndex(id);
    const result = document.getElementById("result");
    result?.focus({ preventScroll: true });
    result?.scrollIntoView({ block: "start" });
  }, []);

  if (!current)
    return (
      <>
        <Header active="#services" onOpenConsult={ask} />
        <main>
          <h1 className="pt-36 text-center text-3xl">{data.title}</h1>
          <p className="my-8 text-center">{r.empty}</p>
          <Contact slug={slug} formRef={formRef} />
        </main>
        <Footer />
      </>
    );
  const subject = data.types[type] + " — " + current.title;
  return (
    <div className={gold ? `${styles.page} ${styles.gold} registry-theme` : styles.page}>
      {!standalone && <Header active="#services" onOpenConsult={ask} />}
      <main className={styles.registry}>
        <ServiceHero
          slug={slug}
          data={data}
          standalone={standalone}
          consult={ask}
          heroButton={heroButton}
        />
        <div className={`${container} ${styles.sections}`}>
          <section id="finder" className="scroll-mt-28">
            <h2>{data.choose}</h2>
            <fieldset className="mb-6">
              <legend className="mb-3 font-semibold">{data.type}</legend>
              <div className={styles.properties}>
                {data.types.map((label, i) => {
                  const Icon = typeIcons[i];
                  return (
                    <button
                      key={label}
                      aria-pressed={type === i}
                      onClick={() => {
                        setType(i);
                        if (slug === "intellectual-property") {
                          const target = [0, 0, 4, 4, 3, 4, 4, 5, 0][i];
                          const match = services.findIndex(
                            (item, pos) => (item.originalIndex ?? pos) === target,
                          );
                          if (match >= 0) setIndex(match);
                        }
                      }}
                    >
                      <Icon size={23} strokeWidth={1.6} />
                      {label}
                      {type === i && <Check size={14} className="absolute end-2 top-2" />}
                    </button>
                  );
                })}
              </div>
            </fieldset>
            <div className="grid lg:grid-cols-[2fr_3fr] gap-5 items-start">
              <ServiceSearch
                key={index}
                data={data}
                services={services}
                current={current}
                selectService={selectService}
              />
              <article
                id="result"
                tabIndex={-1}
                aria-live="polite"
                className={styles.panel + " scroll-mt-28 lg:sticky lg:top-28"}
              >
                <div key={index} className={styles.result}>
                  <p className="text-primary text-sm font-semibold">{subject}</p>
                  <h3 className="text-2xl font-semibold my-4">
                    {current.headline ?? current.title}
                  </h3>
                  <p className="leading-7 text-muted-foreground">{current.description}</p>
                  <ServiceBody key={current.slug} slug={current.slug} />
                  {current.steps?.length && data.help && (
                    <h4 className="font-semibold mt-6">{data.help}</h4>
                  )}
                  <ul className="space-y-3 mt-3 mb-7">
                    {current.steps?.map((step) => (
                      <li key={step} className="flex gap-3">
                        <Check className="size-5 shrink-0 text-primary mt-1" />
                        {step}
                      </li>
                    ))}
                  </ul>
                  <button type="button" className={styles.action} onClick={() => consult(subject)}>
                    {current.cta}
                    <ArrowUpRight className="shrink-0 size-4 rtl:-scale-x-100" />
                  </button>
                </div>
              </article>
            </div>
          </section>
          <ServiceInfo
            slug={slug}
            data={data}
            services={services}
            consult={ask}
            selectService={selectService}
          />
          <section ref={booking} className={styles.booking}>
            <svg
              className={styles.parcels}
              viewBox="0 0 480 360"
              aria-hidden="true"
              fill="none"
              stroke="currentColor"
            >
              <defs>
                <pattern id="registry-lots" width="120" height="90" patternUnits="userSpaceOnUse">
                  <path d="M5 5H115V85H5Z M5 45H115 M38 5V85 M78 5V85" />
                </pattern>
              </defs>
              <g transform="rotate(-28 240 180)">
                <rect
                  x="-120"
                  y="-90"
                  width="720"
                  height="540"
                  fill="url(#registry-lots)"
                  opacity=".5"
                />
                <path
                  d="M245 95H355V175H245Z"
                  fill="currentColor"
                  fillOpacity=".12"
                  strokeWidth="2"
                />
                <g fill="currentColor">
                  <circle cx="245" cy="95" r="3" />
                  <circle cx="355" cy="95" r="3" />
                  <circle cx="245" cy="175" r="3" />
                  <circle cx="355" cy="175" r="3" />
                </g>
              </g>
            </svg>
            <div>
              <div className={styles.bookingLabel}>
                <Logo className="size-5" />
                {data.title}
              </div>
              <h2>{data.booking}</h2>
              <p className="leading-7 text-muted-foreground">{data.bookingNote}</p>
            </div>
            <div className={styles.bookingSummary}>
              <div className="flex justify-between gap-3 text-sm">
                <span className="inline-flex items-center gap-2">
                  <TypeIcon className="size-5 shrink-0 text-primary" />
                  {data.types[type]}
                </span>
                <a href="#finder" className="underline underline-offset-4">
                  {r.change}
                </a>
              </div>
              <h3 className="font-semibold text-xl my-4">{current.title}</h3>
              <button
                ref={bookingButton}
                className={`${styles.action} ${styles.orbit}`}
                onClick={() => consult(subject)}
              >
                <CalendarDays className="size-4.5" />
                {data.bookingCta ?? t.footer.ctaBtn}
              </button>
            </div>
          </section>
        </div>
        <Contact slug={slug} formRef={formRef} />
      </main>
      {!standalone && <Footer registry />}
      {!gold && <ThemeSwitcher />}
    </div>
  );
}

const ServiceHero = memo(function ServiceHero({
  slug,
  data,
  standalone,
  consult,
  heroButton,
}: {
  slug: ServiceSlug;
  data: Catalogue | Overview;
  standalone: boolean;
  consult: () => void;
  heroButton: Ref<HTMLButtonElement>;
}) {
  const { home, href, lang, t, toggleLang } = useLang();
  const words = data.title.split(" ");
  const split = lang === "ar" ? 1 : 2;
  const r = t.service;
  const view = useHeroView();
  const centered = view === "centered";
  const { photo, itemIcons = [], typeIcons } = PRESENTATION[slug];
  /** What the service covers, shown under the centered text in place of the photo. */
  const highlights =
    "items" in data
      ? data.items.map(({ title }, i) => ({
          label: title.replace(/\.$/, ""),
          Icon: itemIcons[i] ?? Check,
        }))
      : data.types
          .map((label, i) => ({ label, Icon: typeIcons[i] ?? Check }))
          .filter(({ Icon }) => Icon !== Ellipsis);
  return (
    <section className={centered ? `${styles.hero} ${styles.centered}` : styles.hero}>
      <div className={styles.photo} aria-hidden="true">
        {centered ? (
          <Logo className={styles.heroMark} />
        ) : (
          <div className={styles.city}>
            <Image src={photo} alt="" fill preload sizes="(min-width: 896px) 56vw, 100vw" />
          </div>
        )}
      </div>
      <div className={`${container} ${styles.controls} flex items-center justify-between gap-3`}>
        <Breadcrumb
          parents={[
            { label: r.home, to: home },
            { label: t.nav[1].label, to: href("/services") },
          ]}
          current={data.name ?? data.title}
        />
        <div className="flex shrink-0 items-center gap-2">
          <HeroViewSwitcher view={view} />
          {standalone && (
            <button
              type="button"
              onClick={toggleLang}
              aria-label={lang === "ar" ? "English" : "العربية"}
              className="shrink-0 rounded-full border border-border bg-card px-4 py-2 text-sm"
            >
              {lang === "en" ? "AR" : "EN"}
            </button>
          )}
        </div>
      </div>
      <div className={`${container} ${styles.heroContent}`}>
        <div className={styles.copy}>
          {data.name && <p className="nash-eyebrow mb-4">{data.name}</p>}
          <h1 className="text-4xl sm:text-5xl font-semibold leading-tight text-balance">
            {words.slice(0, split).join(" ")}{" "}
            <span className="ltr:block">{words.slice(split).join(" ")}</span>
          </h1>
          <p className="my-6 leading-7 text-muted-foreground">{data.intro}</p>
          <div className={`${styles.heroActions} flex flex-wrap gap-3`}>
            <button
              ref={heroButton}
              onClick={
                slug === "intellectual-property"
                  ? () => document.getElementById("finder")?.scrollIntoView()
                  : consult
              }
              className={`${styles.action} ${styles.orbit}`}
            >
              {data.cta}
              <ArrowUpRight className="size-4 rtl:-scale-x-100" />
            </button>
            {slug === "intellectual-property" ? (
              <button
                className="rounded-full border border-border px-5 py-3 text-sm"
                onClick={consult}
              >
                {t.ctaHeader}
              </button>
            ) : (
              <a
                className="inline-flex gap-2 items-center border border-foreground/40 rounded-full px-5 py-3 text-sm hover:bg-foreground/10"
                href={
                  phone
                    ? "https://wa.me/" + phone + "?text=" + encodeURIComponent(data.title)
                    : "mailto:info@primelexlawyers.com?subject=" + encodeURIComponent(data.title)
                }
              >
                {phone ? <MessageCircle size={17} /> : <Mail size={17} />}
                {phone ? r.whatsapp : r.email}
              </a>
            )}
          </div>
          {centered && highlights.length > 0 && (
            <ul className={styles.highlights}>
              {highlights.map(({ label, Icon }) => (
                <li key={label}>
                  <Icon aria-hidden="true" className="size-4 shrink-0 text-primary" />
                  {label}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
      <a href="#finder" aria-label={data.choose} className={styles.scrollCue}>
        <ArrowDown className="size-4.5" strokeWidth={1.5} />
      </a>
    </section>
  );
});

type ServiceSelection = {
  services: Service[];
  selectService: (id: number) => void;
};

const ServiceSearch = memo(function ServiceSearch({
  data,
  services,
  current,
  selectService,
}: ServiceSelection & {
  data: Catalogue;
  current: Service;
}) {
  const {
    t: { service: r },
    lang,
  } = useLang();
  const digits = (n: number) =>
    String(n).replace(/\d/g, (d) => (lang === "ar" ? "٠١٢٣٤٥٦٧٨٩"[+d] : d));
  const count = (n: number) => (n > 10 ? r.countMany : r.count).replace("{n}", digits(n));
  const [query, setSearch] = useState("");
  const term = query.trim().toLowerCase();
  const groups = !term
    ? data.groups
    : data.groups
        .map((group) => ({
          ...group,
          services: group.services.filter((item) =>
            [group.title, item.title, item.headline].join(" ").toLowerCase().includes(term),
          ),
        }))
        .filter((group) => group.services.length);
  return (
    // The results change as the visitor types, so they appear without an entrance.
    <div className={styles.panel} data-no-reveal>
      {/* The total and each group's count, so the scope of the practice shows at a glance. */}
      <div className="mb-4 flex items-center justify-between gap-3">
        <h3 className="font-semibold">{r.browse}</h3>
        <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
          {count(services.length)}
        </span>
      </div>
      <label className={styles.search}>
        <Search className="size-4.5 shrink-0" />
        <input
          type="search"
          aria-label={r.search}
          placeholder={r.search}
          value={query}
          onChange={(e) => setSearch(e.target.value)}
        />
      </label>
      {!groups.length && <p role="status">{r.empty}</p>}
      <div className={styles.catalogue}>
        {groups.map((group) => (
          <details
            key={group.title + Boolean(term)}
            name={term || !group.title ? undefined : "catalogue"}
            open={!group.title || !!term || group.services.includes(current)}
          >
            <summary style={!group.title ? { display: "none" } : undefined}>
              <span className="flex-1">{group.title}</span>
              {!term && (
                <span
                  aria-hidden="true"
                  className="me-3 grid size-6 place-items-center rounded-full border border-primary/30 text-xs font-semibold text-primary"
                >
                  {digits(group.services.length)}
                </span>
              )}
            </summary>
            {group.services.map((item, j) => (
              <button
                key={j}
                aria-pressed={item === current}
                onClick={() => {
                  setSearch("");
                  selectService(services.indexOf(item));
                }}
                className="text-start block w-full p-3 rounded-xl text-sm hover:bg-primary/10 aria-pressed:bg-primary/15 aria-pressed:text-primary"
              >
                {item.title}
              </button>
            ))}
          </details>
        ))}
      </div>
    </div>
  );
});

const ServiceInfo = memo(function ServiceInfo({
  slug,
  data,
  services,
  consult,
  selectService,
}: ServiceSelection & {
  slug: ServiceSlug;
  data: Catalogue;
  consult: () => void;
}) {
  const {
    t: { service: r },
    href,
  } = useLang();
  const { peopleIcons, faq, topics, reasonIcons } = PRESENTATION[slug];
  const [question, setQuestion] = useState<number | null>(0);
  return (
    <>
      {data.reasons && (
        <section>
          <h2>{data.why}</h2>
          {/* For IP, the proof points stand beside the path of a mark through SAIP they come from. */}
          <div
            className={slug === "intellectual-property" ? "grid gap-5 lg:grid-cols-2" : undefined}
          >
            <ul
              className={
                slug === "intellectual-property"
                  ? "grid auto-rows-fr gap-4"
                  : "grid gap-4 md:grid-cols-2"
              }
            >
              {data.reasons.map((reason, i) => {
                const Icon = reasonIcons?.[i] ?? Check;
                return (
                  <li key={reason} className={styles.audienceCard}>
                    <Icon className="text-primary" />
                    {reason}
                  </li>
                );
              })}
            </ul>
            {slug === "intellectual-property" && <ExaminationFile />}
          </div>
        </section>
      )}
      <section>
        <h2>{data.process}</h2>
        <ol className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {data.steps.map((step, i) => (
            <li key={step} className="flex sm:block items-center gap-4 font-medium leading-relaxed">
              <span className={styles.stepNumber}>0{i + 1}</span>
              {step}
            </li>
          ))}
        </ol>
      </section>
      {slug === "real-estate-registry" && <RegistryFeature />}
      <section>
        <h2>{r.audience}</h2>
        <div className="grid md:grid-cols-3 gap-4">
          {data.people.map((person, i) => {
            const Icon = peopleIcons[i];
            return (
              <div key={person} className={styles.audienceCard}>
                <Icon className="text-primary" />
                {person}
              </div>
            );
          })}
        </div>
      </section>
      <section className={styles.faq}>
        <div className="md:sticky md:top-32">
          <h2>{r.faq}</h2>
          <button
            onClick={consult}
            className="inline-flex items-center gap-2 text-primary font-semibold"
          >
            {r.ask}
            <ArrowUpRight className="size-4.5 rtl:-scale-x-100" />
          </button>
        </div>
        <div>
          {data.questions.map((label, i) => (
            <div key={i} className={styles.question}>
              <h3>
                <button
                  aria-expanded={question === i}
                  aria-controls={"answer-" + i}
                  onClick={() => setQuestion(question === i ? null : i)}
                >
                  {label}
                  <Plus size={30} />
                </button>
              </h3>
              <div id={"answer-" + i} aria-hidden={question !== i}>
                <div className="overflow-hidden">
                  <p className="pb-6 leading-7 text-muted-foreground">
                    {data.answers?.[i] ?? services[faq[i]].description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2>{r.insights}</h2>
        {slug !== "real-estate-registry" ? (
          <Link
            className="inline-flex items-center gap-2 text-primary"
            href={href("/insights?category=" + slug)}
          >
            {data.name}
            <ArrowUpRight className="size-4.5 rtl:-scale-x-100" />
          </Link>
        ) : (
          <div className={styles.insights}>
            {topics.map(({ id, Icon }) => (
              <button key={id} onClick={() => selectService(id)}>
                <span className={styles.art}>
                  <Icon strokeWidth={1.2} />
                </span>
                <span className="grid gap-3">
                  <span className="text-xs font-semibold">{services[id].title}</span>
                  <span className="text-xl font-semibold leading-snug">
                    {services[id].headline}
                  </span>
                  <span className="flex items-center gap-2 text-sm font-medium">
                    {r.read}
                    <ArrowUpRight className="size-4 rtl:-scale-x-100" />
                  </span>
                </span>
              </button>
            ))}
          </div>
        )}
      </section>
    </>
  );
});
