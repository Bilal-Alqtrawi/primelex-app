"use client";

import { memo, useCallback, useEffect, useMemo, useRef, useState, type Ref } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowDown, Search, Map, Blocks, Store, HardHat, Ellipsis, Plus, FileCheck2, Scale, KeyRound, CalendarDays, PanelTop, Square, ArrowUpRight, Check, ChevronRight, Building2, House, Landmark, Mail, MessageCircle } from "lucide-react";
import { useLang } from "@/components/LanguageProvider";
import Logo from "@/components/Logo";
import SiteHeader from "@/components/layout/Header";
import SiteFooter from "@/components/layout/Footer";
import ConsultationModal from "@/components/modals/ConsultationModal";
import type catalogue from "@/lib/registry.json";
import styles from "./registry.module.css";
import { redirect } from "next/navigation";

const Header = memo(SiteHeader);
const Footer = memo(SiteFooter);
const container = "max-w-6xl mx-auto px-4 sm:px-6";
const phone = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.replace(/\D/g, "");
const propertyIcons = [Map, House, Building2, Blocks, Store, HardHat, Ellipsis];
const topics = [
  { id: 11, Icon: KeyRound },
  { id: 21, Icon: Scale },
  { id: 26, Icon: FileCheck2 },
];
const peopleIcons = [House, Building2, Landmark];

type Catalogue = (typeof catalogue)["en" | "ar"];
type Service = Catalogue["groups"][number]["services"][number];

export default function Registry({ data, standalone = false }: { data: Catalogue; standalone?: boolean }) {
  const { t } = useLang();
  const r = t.registry;
  const heroButton = useRef<HTMLButtonElement>(null);
  const booking = useRef<HTMLElement>(null);
  const bookingButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        entry.target.toggleAttribute("data-visible", entry.isIntersecting);
      }
    });
    for (const ref of [heroButton, booking, bookingButton]) {
      if (ref.current) observer.observe(ref.current);
    }
    return () => observer.disconnect();
  }, []);

  const services = useMemo(() => data.groups.flatMap(group => group.services), [data]);
  const [property, setProperty] = useState(0);
  const [index, setIndex] = useState(0);
  const [open, setOpen] = useState(false);
  const consult = useCallback(() => setOpen(true), []);
  const current = services[index];
  const PropertyIcon = propertyIcons[property];
  const subject = r.types[property] + " — " + current.title;
  const email = "mailto:advisory@primelexlawyers.com?subject=" + encodeURIComponent(subject);

  

  const selectService = useCallback((id: number) => {
    setIndex(id);
    const result = document.getElementById("result");
    result?.focus({ preventScroll: true });
    result?.scrollIntoView({ block: "start" });
  }, []);

  return (
    <div className={styles.page}>
      {!standalone && <Header onOpenConsult={consult} />}
      <main className={styles.registry}>
        <RegistryHero data={data} standalone={standalone} consult={consult} heroButton={heroButton} />
        <div className={`${container} ${styles.sections}`}>
        <section id="finder" className="scroll-mt-28">
          <h2>{r.choose}</h2>
          <fieldset className="mb-6">
            <legend className="mb-3 font-semibold">{r.type}</legend>
            <div className={styles.properties}>
              {r.types.map((type,i) => {
                const Icon = propertyIcons[i];
                return (
                  <button key={type} aria-pressed={property === i} onClick={() => setProperty(i)}>
                    <Icon size={23} strokeWidth={1.6} />
                    {type}
                    {property === i && <Check size={14} className="absolute end-2 top-2" />}
                  </button>
                );
              })}
            </div>
          </fieldset>
          <div className="grid lg:grid-cols-[2fr_3fr] gap-5 items-start">
            <ServiceSearch key={index} data={data} services={services} current={current} selectService={selectService} />
            <article id="result" tabIndex={-1} aria-live="polite" className={styles.panel + " scroll-mt-28 lg:sticky lg:top-28"}>
              <div key={index} className={styles.result}>
              <p className="text-primary text-sm font-semibold">{subject}</p>
              <h3 className="text-2xl font-semibold my-4">{current.headline}</h3>
              <p className="leading-7 text-muted-foreground">{current.description}</p>
              <h4 className="font-semibold mt-6">{data.help}</h4>
              <ul className="space-y-3 mt-3 mb-7">
                {current.steps.map(step => <li key={step} className="flex gap-3"><Check className="size-5 shrink-0 text-primary mt-1" />{step}</li>)}
              </ul>
              <a className={styles.action} href={email}>{current.cta}<Mail className="shrink-0 size-4" /></a>
              </div>
            </article>
          </div>
        </section>
        <RegistryInfo services={services} consult={consult} selectService={selectService} />
        <section ref={booking} className={styles.booking}>
          <svg className={styles.parcels} viewBox="0 0 480 360" aria-hidden="true" fill="none" stroke="currentColor">
            <defs>
              <pattern id="registry-lots" width="120" height="90" patternUnits="userSpaceOnUse">
                <path d="M5 5H115V85H5Z M5 45H115 M38 5V85 M78 5V85" />
              </pattern>
            </defs>
            <g transform="rotate(-28 240 180)">
              <rect x="-120" y="-90" width="720" height="540" fill="url(#registry-lots)" opacity=".5" />
              <path d="M245 95H355V175H245Z" fill="currentColor" fillOpacity=".12" strokeWidth="2" />
              <g fill="currentColor">
                <circle cx="245" cy="95" r="3" /><circle cx="355" cy="95" r="3" />
                <circle cx="245" cy="175" r="3" /><circle cx="355" cy="175" r="3" />
              </g>
            </g>
          </svg>
          <div>
            <div className={styles.bookingLabel}>
              <Logo className="size-5" />{r.title}
            </div>
            <h2>{r.booking}</h2>
            <p className="leading-7 text-muted-foreground">{r.bookingNote}</p>
          </div>
          <div className={styles.bookingSummary}>
            <div className="flex justify-between gap-3 text-sm">
              <span className="inline-flex items-center gap-2">
                <PropertyIcon className="size-5 shrink-0 text-primary" />{r.types[property]}
              </span>
              <a href="#finder" className="underline underline-offset-4">{r.change}</a>
            </div>
            <h3 className="font-semibold text-xl my-4">{current.title}</h3>
            <button ref={bookingButton} className={`${styles.action} ${styles.orbit}`} onClick={() => redirect(`/#contact`)}>
              <CalendarDays size={18} />{t.footer.ctaBtn}
            </button>
          </div>
        </section>
        </div>
      </main>
      {!standalone && <Footer registry />}
      <ConsultationModal open={open} onClose={() => setOpen(false)} registrySubject={subject} />
    </div>
  );
}

const RegistryHero = memo(function RegistryHero({ data, standalone, consult, heroButton }: {
  data: Catalogue;
  standalone: boolean;
  consult: () => void;
  heroButton: Ref<HTMLButtonElement>;
}) {
  const { home, lang, t, toggleLang } = useLang();
  const words = data.title.split(" ");
  const split = lang === "ar" ? 1 : 2;
  const r = t.registry;
  return (
    <section className={styles.hero}>
      <div className={styles.photo} aria-hidden="true">
        <div className={styles.city}>
          <Image src="/registry-riyadh.webp" alt="" fill preload
            sizes="(min-width: 896px) 56vw, 100vw" />
        </div>
      </div>
      <div className={`${container} ${styles.controls} flex flex-wrap items-center justify-between gap-3`}>
        {standalone ? (
          <button onClick={toggleLang} className="rounded-full border border-border bg-card px-4 py-2 text-sm">
            {lang === "en" ? "AR" : "EN"}
          </button>
        ) : null}
        <nav aria-label={r.display} className="inline-flex rounded-full border border-border bg-card p-1 text-xs font-semibold sm:text-sm">
          {[
            { label: r.full, path: "/services/real-estate-registry", active: !standalone, Icon: PanelTop },
            { label: r.standalone, path: "/services/real-estate-registry/standalone", active: standalone, Icon: Square },
          ].map(({ label, path, active, Icon }) => (
            <Link key={path} prefetch={false} href={(lang === "ar" ? "/ar" : "") + path} aria-current={active ? "page" : undefined}
              className="inline-flex items-center gap-2 rounded-full px-3 py-2 hover:bg-primary/10 aria-[current=page]:bg-primary aria-[current=page]:text-primary-foreground">
              <Icon size={15} />{label}
            </Link>
          ))}
        </nav>
      </div>
      <div className={`${container} ${styles.heroContent}`}>
        <div className={styles.copy}>
          {!standalone && (
            <nav className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground mb-5">
              <Link href={home}>{r.home}</Link><ChevronRight className="size-3 rtl:rotate-180" />
              <Link href={home + "#practice-os"}>{t.nav[1].label}</Link><ChevronRight className="size-3 rtl:rotate-180" />
              <span aria-current="page">{data.title}</span>
            </nav>
          )}
          <h1 className="text-4xl sm:text-5xl font-semibold leading-tight text-balance">
            {words.slice(0, split).join(" ")}{" "}
            <span className="ltr:block">{words.slice(split).join(" ")}</span>
          </h1>
          <p className="my-6 leading-7 text-muted-foreground">{data.intro}</p>
          <div className="flex flex-wrap gap-3">
            <button ref={heroButton} onClick={consult} className={`${styles.action} ${styles.orbit}`}>
              {data.cta}<ArrowUpRight className="size-4 rtl:-scale-x-100" />
            </button>
            <a className="inline-flex gap-2 items-center border border-foreground/40 rounded-full px-5 py-3 text-sm hover:bg-foreground/10"
              href={phone ? "https://wa.me/" + phone + "?text=" + encodeURIComponent(r.title) : "mailto:advisory@primelexlawyers.com?subject=" + encodeURIComponent(r.title)}>
              {phone ? <MessageCircle size={17} /> : <Mail size={17} />}{phone ? r.whatsapp : r.email}
            </a>
          </div>
        </div>
      </div>
      <a href="#finder" aria-label={r.choose} className={styles.scrollCue}>
        <ArrowDown size={18} strokeWidth={1.5} />
      </a>
    </section>
  );
});

type ServiceSelection = {
  services: Service[];
  selectService: (id: number) => void;
};

const ServiceSearch = memo(function ServiceSearch({ data, services, current, selectService }: ServiceSelection & {
  data: Catalogue;
  current: Service;
}) {
  const r = useLang().t.registry;
  const [query, setSearch] = useState("");
  const term = query.trim().toLowerCase();
  const groups = !term ? data.groups : data.groups.map(group => ({
    ...group,
    services: group.services.filter(item =>
      [group.title, item.title, item.headline].join(" ").toLowerCase().includes(term)
    ),
  })).filter(group => group.services.length);
  return (
    <div className={styles.panel}>
      <h3 className="font-semibold mb-4">{r.browse}</h3>
      <label className={styles.search}>
        <Search size={18} className="shrink-0" />
        <input type="search" aria-label={r.search} placeholder={r.search} value={query}
          onChange={e => setSearch(e.target.value)} />
      </label>
      {!groups.length && <p role="status">{r.empty}</p>}
      <div className={styles.catalogue}>
      {groups.map(group => (
        <details key={group.title + Boolean(term)} name={term ? undefined : "catalogue"}
          open={!!term || group.services.includes(current)}>
          <summary>{group.title}</summary>
          {group.services.map((item,j) => (
            <button key={j} aria-pressed={item === current} onClick={() => { setSearch(""); selectService(services.indexOf(item)); }}
              className="text-start block w-full p-3 rounded-xl text-sm hover:bg-primary/10 aria-pressed:bg-primary/15 aria-pressed:text-primary">
              {item.title}
            </button>
          ))}
        </details>
      ))}
      </div>
    </div>
  );
});

const RegistryInfo = memo(function RegistryInfo({ services, consult, selectService }: ServiceSelection & {
  consult: () => void;
}) {
  const r = useLang().t.registry;
  const [question, setQuestion] = useState<number | null>(0);
  return (
    <>
    <section>
        <h2>{r.process}</h2>
        <ol className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {r.steps.map((step,i) => <li key={step} className="flex sm:block items-center gap-4 font-medium leading-relaxed">
            <span className={styles.stepNumber}>0{i+1}</span>{step}
          </li>)}
        </ol>
      </section>
      <section>
        <h2>{r.audience}</h2>
        <div className="grid md:grid-cols-3 gap-4">
          {r.people.map((person,i) => {
            const Icon = peopleIcons[i];
            return <div key={person} className={styles.audienceCard}><Icon className="text-primary" />{person}</div>;
          })}
        </div>
      </section>
      <section className={styles.faq}>
        <div className="md:sticky md:top-32">
          <h2>{r.faq}</h2>
          <button onClick={consult} className="inline-flex items-center gap-2 text-primary font-semibold">
            {r.ask}<ArrowUpRight size={18} className="rtl:-scale-x-100" />
          </button>
        </div>
        <div>
          {r.questions.map((label,i) => (
            <div key={i} className={styles.question}>
              <h3>
                <button aria-expanded={question === i} aria-controls={"answer-" + i}
                  onClick={() => setQuestion(question === i ? null : i)}>
                  {label}<Plus size={30} />
                </button>
              </h3>
              <div id={"answer-" + i} aria-hidden={question !== i}>
                <div className="overflow-hidden">
                  <p className="pb-6 leading-7 text-muted-foreground">{services[[1,2,19,11,18][i]].description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2>{r.insights}</h2>
        <div className={styles.insights}>
          {topics.map(({id, Icon}) => (
            <button key={id} onClick={() => selectService(id)}>
              <span className={styles.art}><Icon strokeWidth={1.2} /></span>
              <span className="grid gap-3">
                <span className="text-xs font-semibold">{services[id].title}</span>
                <span className="text-xl font-semibold leading-snug">{services[id].headline}</span>
                <span className="flex items-center gap-2 text-sm font-medium">{r.read}<ArrowUpRight size={16} className="rtl:-scale-x-100" /></span>
              </span>
            </button>
          ))}
        </div>
      </section>
    </>
  );
});
