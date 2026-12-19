"use client";

import { useRouter } from "next/navigation";
import { useLang } from "@/components/LanguageProvider";
import ThemeSwitcher from "@/components/ThemeSwitcher";
import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import { CONTACT_PATH } from "@/lib/routes";
import Contact from "@/views/home/Contact";

/** The contact form on its own page. Every "contact us" button on the site leads here. */
export default function ContactPage() {
  const { href } = useLang();
  const router = useRouter();

  return (
    <div className="flex flex-1 flex-col">
      <Header active={CONTACT_PATH} onOpenConsult={() => router.push(href(CONTACT_PATH))} />
      <main className="flex-1">
        <Contact page />
      </main>
      <Footer />
      <ThemeSwitcher />
    </div>
  );
}
