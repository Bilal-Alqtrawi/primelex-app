"use client";

import Image from "next/image";
import {
  Building2,
  Code,
  Globe,
  PenTool,
  Rocket,
  TrendingUp,
  type LucideIcon,
} from "lucide-react";
import { useLang } from "@/components/LanguageProvider";
import Logo from "@/components/Logo";
import styles from "./TrustedBy.module.css";

/**
 * Real client logos, shown only with each client's permission: put the file in public/clients
 * and add it here, e.g. { name: "Client name", src: "/clients/client.svg" }.
 * While this is empty, the band shows the client groups from the live site instead.
 */
const LOGOS: { name: string; src: string }[] = [];

/** Same order as `t.trusted.groups`. */
const ICONS: LucideIcon[] = [Rocket, Building2, Globe, TrendingUp, PenTool, Code];

export default function TrustedBy() {
  const { t } = useLang();
  const items = LOGOS.length
    ? LOGOS.map(({ name, src }) => (
        <Image key={name} src={src} alt={name} width={140} height={40} className={`${styles.logo} h-8 w-auto`} />
      ))
    : t.trusted.groups.map((group, index) => {
        const Icon = ICONS[index];
        return (
          <span key={group} className="flex items-center gap-3 whitespace-nowrap text-base font-semibold sm:text-lg">
            <Icon aria-hidden="true" strokeWidth={1.8} className="size-5 sm:size-6" />
            {group}
          </span>
        );
      });

  return (
    <section
      id="clients"
      aria-label={LOGOS.length ? t.trusted.logos : t.trusted.title}
      className="scroll-mt-28 border-b border-border py-10"
    >
      <div className={styles.band}>
        <div data-loop className={styles.track}>
          {[0, 1, 2, 3].map((copy) => (
            <ul key={copy} aria-hidden={copy > 0 || undefined} className="flex shrink-0 items-center py-5">
              {items.map((item) => (
                <li key={item.key} className="flex shrink-0 items-center">
                  {item}
                  <Logo className="mx-7 size-4 text-current! opacity-70 sm:mx-10" />
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}
