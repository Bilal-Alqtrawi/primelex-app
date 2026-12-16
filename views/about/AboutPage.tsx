"use client";

import { useRef } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import {
  BadgeCheck,
  Crosshair,
  DoorOpen,
  FileBadge,
  Handshake,
  Landmark,
  Scale,
  type LucideIcon,
} from "lucide-react";
import ConsultCta from "@/components/ConsultCta";
import CustomCursor from "@/components/CustomCursor";
import { useLang } from "@/components/LanguageProvider";
import Logo from "@/components/Logo";
import ThemeSwitcher from "@/components/ThemeSwitcher";
import { useLiteMode } from "@/components/useLiteMode";
// import { useVisibility } from "@/components/useVisibility";
import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import Breadcrumb from "@/components/ui/Breadcrumb";
import Reveal from "@/components/ui/Reveal";
import { ABOUT_PATH } from "@/lib/routes";
import styles from "./AboutPage.module.css";

/** A rendering, until the firm supplies a photo of its office. */
const PHOTO = "/registry-entrance.webp";
/** Same order as `t.aboutPage.values.list`. */
const VALUE_ICONS: LucideIcon[] = [Scale, Crosshair, DoorOpen, Handshake];
/** Same order as `t.aboutPage.licences.list`. */
const LICENCE_ICONS: LucideIcon[] = [Landmark, BadgeCheck, FileBadge];

const container = "mx-auto max-w-6xl";
const heading = "text-3xl font-semibold leading-tight text-balance rtl:leading-snug sm:text-4xl";

export default function AboutPage() {
  const { home } = useLang();
  const router = useRouter();
  const root = useRef<HTMLDivElement>(null);
  const lite = useLiteMode();
  // Animations are off on this page. To bring them back, uncomment this, its import, and the end of AboutPage.module.css.
  // useVisibility(root);

  return (
    <div ref={root} data-lite={lite || undefined} className="flex flex-1 flex-col">
      {!lite && <CustomCursor />}
      <Header active={ABOUT_PATH} onOpenConsult={() => router.push(home + "#contact")} />
      <main className="flex-1">
        <Intro />
        <Story />
        <VisionMission />
        <Values />
        <Licences />
        <ConsultCta />
      </main>
      <Footer />
      <ThemeSwitcher />
    </div>
  );
}

function Intro() {
  const { home, t } = useLang();
  const { title, statement, intro, photoAlt } = t.aboutPage;

  return (
    <section className="overflow-hidden bg-nash-hero px-4 pb-20 pt-12 sm:px-6 sm:pb-24 sm:pt-20">
      <div className={`${container} grid items-center gap-24 lg:grid-cols-2 lg:gap-20`}>
        <div>
          <Breadcrumb parents={[{ label: t.service.home, to: home }]} current={title} />
          <h1 className="mt-8 text-6xl font-semibold leading-none rtl:leading-[1.3] sm:text-7xl lg:mt-10">
            {title}
          </h1>
          <p className="mt-5 text-2xl font-medium leading-snug text-balance text-primary rtl:mt-3 rtl:leading-normal sm:text-3xl">
            {statement}
          </p>
          <p className="mt-7 max-w-lg border-t border-foreground/20 pt-7 text-base leading-relaxed text-muted-foreground sm:text-lg sm:leading-relaxed">
            {intro}
          </p>
        </div>

        <div className={styles.portal}>
          <div aria-hidden="true" className={`${styles.halo} ambient-light`} />
          <Logo className={`${styles.sun} animate-logo-aura`} />
          <div aria-hidden="true" className={styles.line} />
          <div aria-hidden="true" className={styles.line} />
          <div className={styles.photo}>
            <Image
              src={PHOTO}
              alt={photoAlt}
              fill
              preload
              sizes="(min-width: 640px) 560px, 125vw"
              className="object-cover object-[37%_50%]"
            />
          </div>
          <div aria-hidden="true" className={styles.steps} />
        </div>
      </div>
    </section>
  );
}

function Story() {
  const { title, paragraphs, quote, stats } = useLang().t.aboutPage.story;
  const [lead, ...rest] = paragraphs;

  return (
    <section className="border-y border-border bg-card px-4 py-20 sm:px-6 sm:py-28">
      <div className={container}>
        <div className="grid gap-8 lg:grid-cols-[1fr_2fr] lg:gap-16">
          <Reveal>
            <h2 className={heading}>{title}</h2>
          </Reveal>
          <Reveal delay={80}>
            <p className="text-xl font-medium leading-relaxed sm:text-2xl sm:leading-relaxed rtl:leading-loose">
              {lead}
            </p>
            <div className="mt-8 grid gap-6 leading-relaxed text-muted-foreground sm:grid-cols-2 sm:gap-10">
              {rest.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            <blockquote className="mt-10 border-s-2 border-primary ps-6 text-lg font-medium leading-relaxed text-balance sm:text-xl">
              {quote}
            </blockquote>
          </Reveal>
        </div>

        <dl className="mt-14 grid grid-cols-2 gap-3 sm:mt-20 sm:gap-5 lg:grid-cols-4">
          {stats.map(({ value, suffix, label }, index) => (
            <Reveal key={label} delay={index * 60}>
              <div className="flex h-full flex-col-reverse justify-end gap-3 rounded-3xl border border-border bg-background p-5 transition-colors duration-300 hover:border-primary/50 sm:p-7">
                <dt className="text-sm leading-snug text-muted-foreground">{label}</dt>
                <dd className="text-3xl font-semibold leading-none tracking-tight tabular-nums whitespace-nowrap sm:text-5xl lg:text-[2.75rem]">
                  <bdi dir="ltr">
                    {value}
                    <span className="text-primary">{suffix}</span>
                  </bdi>
                </dd>
              </div>
            </Reveal>
          ))}
        </dl>
      </div>
    </section>
  );
}

function VisionMission() {
  const { vision, mission } = useLang().t.aboutPage;

  return (
    <section className="px-4 py-20 sm:px-6 sm:py-28">
      <div className={`${container} grid gap-5 lg:grid-cols-2`}>
        {[vision, mission].map(({ title, statement, detail }, index) => {
          const dark = index === 0;
          return (
            <Reveal key={title} delay={index * 80}>
              <article
                className={`group relative isolate flex h-full flex-col overflow-hidden rounded-[1.75rem] border p-7 sm:p-10 lg:p-12 ${
                  dark ? "border-transparent bg-secondary text-white" : "border-border bg-card"
                }`}
              >
                {dark && (
                  <Logo className="absolute -bottom-20 -end-20 -z-10 size-72 opacity-10 transition-transform duration-1000 ease-out motion-safe:group-hover:rotate-45" />
                )}
                <h2 className={`text-lg font-semibold ${dark ? "text-white/75" : "text-primary"}`}>
                  {title}
                </h2>
                <p className="mt-5 text-2xl font-semibold leading-snug tracking-tight text-balance rtl:leading-relaxed rtl:tracking-normal sm:text-3xl">
                  {statement}
                </p>
                <p
                  className={`mt-auto pt-8 leading-relaxed ${
                    dark ? "text-white/75" : "text-muted-foreground"
                  }`}
                >
                  {detail}
                </p>
              </article>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}

function Values() {
  const { title, list } = useLang().t.aboutPage.values;

  return (
    <section className="px-4 pb-20 sm:px-6 sm:pb-28">
      <div className={container}>
        <Reveal>
          <h2 className={heading}>{title}</h2>
        </Reveal>
        <ul className="mt-10 grid grid-cols-2 gap-x-5 gap-y-10 sm:mt-14 sm:gap-x-8 lg:grid-cols-4">
          {list.map(({ name, desc }, index) => {
            const Icon = VALUE_ICONS[index];
            return (
              <li key={name}>
                <Reveal delay={index * 60}>
                  <span className="grid size-14 place-items-center rounded-full bg-primary/10 text-primary sm:size-16">
                    <Icon aria-hidden="true" strokeWidth={1.6} className="size-6 sm:size-7" />
                  </span>
                  <h3 className="mt-5 text-lg font-semibold sm:text-xl">{name}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground sm:text-base sm:leading-relaxed">
                    {desc}
                  </p>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

function Licences() {
  const { title, list } = useLang().t.aboutPage.licences;

  return (
    <section className="border-y border-border bg-card px-4 py-20 sm:px-6 sm:py-24">
      <div className={container}>
        <Reveal>
          <h2 className={heading}>{title}</h2>
        </Reveal>
        <ul className="mt-10 grid gap-4 sm:gap-5 md:grid-cols-3">
          {list.map(({ authority, credential }, index) => {
            const Icon = LICENCE_ICONS[index];
            return (
              <li key={authority}>
                <Reveal delay={index * 60} className="h-full">
                  <div className="flex h-full items-start gap-5 rounded-3xl border border-border bg-background p-6 transition-colors duration-300 hover:border-primary/50 md:flex-col sm:p-8">
                    <Icon aria-hidden="true" strokeWidth={1.4} className="size-9 shrink-0 text-primary sm:size-10" />
                    <div>
                      <h3 className="text-lg font-semibold leading-snug">{credential}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{authority}</p>
                    </div>
                  </div>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
