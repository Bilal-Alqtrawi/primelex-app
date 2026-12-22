"use client";

import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import {
  BadgeCheck,
  Crosshair,
  DoorOpen,
  FileBadge,
  Handshake,
  Landmark,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react";
import ConsultCta from "@/components/ConsultCta";
import { useLang } from "@/components/LanguageProvider";
import Logo from "@/components/Logo";
import ThemeSwitcher from "@/components/ThemeSwitcher";
import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import Breadcrumb from "@/components/ui/Breadcrumb";
import Reveal from "@/components/ui/Reveal";
import { ABOUT_PATH, CONTACT_PATH } from "@/lib/routes";
import styles from "./AboutPage.module.css";

/** A rendering, until the firm supplies a photo of its office. */
const PHOTO = "/registry-entrance.webp";
/** Same order as `t.why.reasons`. */
const VALUE_ICONS: LucideIcon[] = [ShieldCheck, Crosshair, DoorOpen, Handshake];
/** Same order as `t.aboutPage.licences.list`. */
const LICENCE_ICONS: LucideIcon[] = [Landmark, BadgeCheck, FileBadge];

const container = "mx-auto max-w-6xl";
const heading = "text-3xl font-semibold leading-tight text-balance rtl:leading-snug sm:text-4xl";

export default function AboutPage() {
  const { href } = useLang();
  const router = useRouter();
  // Scroll entrances come from SiteMotion in the root layout. The photo and arches stay still:
  // to animate them again, uncomment the end of AboutPage.module.css.

  return (
    <div className="flex flex-1 flex-col">
      <Header active={ABOUT_PATH} onOpenConsult={() => router.push(href(CONTACT_PATH))} />
      <main className="flex-1">
        <Intro />
        <Story />
        <VisionMission />
        <Values />
        <Founder />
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
  const { title, text } = useLang().t.aboutPage.story;
  return (
    <section className="border-y border-border bg-card px-4 py-20 sm:px-6 sm:py-28">
      <div className={`${container} grid gap-8 lg:grid-cols-[1fr_2fr] lg:gap-16`}>
        <h2 className={heading}>{title}</h2>
        <p className="text-xl leading-relaxed rtl:leading-loose">{text}</p>
      </div>
    </section>
  );
}

function Founder() {
  const { t, href } = useLang();
  const founder = t.aboutPage.founder;
  return (
    <section className="border-t border-border px-4 py-20 sm:px-6 sm:py-28">
      <div className={`${container} grid gap-8 lg:grid-cols-[1fr_2fr] lg:gap-16`}>
        <div>
          <p className="nash-eyebrow mb-4">{founder.role}</p>
          <h2 className={heading}>{founder.name}</h2>
          <p className="mt-6 leading-relaxed">{founder.areas}</p>
          <p className="mt-4 text-muted-foreground">{founder.languages}</p>
        </div>
        <div className="space-y-5 text-lg leading-relaxed">
          {founder.paragraphs.map((text) => (
            <p key={text}>{text}</p>
          ))}
          <Link
            className="inline-block font-semibold text-primary hover:underline"
            href={href(CONTACT_PATH)}
          >
            {founder.cta}
          </Link>
        </div>
      </div>
    </section>
  );
}

function VisionMission() {
  const { vision, mission } = useLang().t.aboutPage;

  return (
    <section className="px-4 py-20 sm:px-6 sm:py-28">
      <div className={`${container} grid gap-5 lg:grid-cols-2`}>
        {[vision, mission].map(({ title, statement }, index) => {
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
              </article>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}

function Values() {
  const { eyebrow: title, reasons: list } = useLang().t.why;

  return (
    <section className="px-4 pb-20 sm:px-6 sm:pb-28">
      <div className={container}>
        <Reveal>
          <h2 className={heading}>{title}</h2>
        </Reveal>
        <ul className="mt-10 grid sm:grid-cols-2 gap-x-5 gap-y-10 sm:mt-14 sm:gap-x-8 lg:grid-cols-2">
          {list.map(({ title: name, desc }, index) => {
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
                  <div
                    data-spotlight
                    className="relative flex h-full items-start gap-5 rounded-3xl border border-border bg-background p-6 transition-colors duration-300 hover:border-primary/50 md:flex-col sm:p-8"
                  >
                    <Icon
                      aria-hidden="true"
                      strokeWidth={1.4}
                      className="size-9 shrink-0 text-primary sm:size-10"
                    />
                    <div>
                      <h3 className="text-lg font-semibold leading-snug">{credential}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                        {authority}
                      </p>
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
