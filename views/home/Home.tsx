"use client";

import { useRouter } from "next/navigation";
import { useLang } from "@/components/LanguageProvider";
import ThemeSwitcher from "@/components/ThemeSwitcher";
import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import About from "@/views/home/About";
import Hero from "@/views/home/Hero";
import ConsultCta from "@/components/ConsultCta";
import { CONTACT_PATH } from "@/lib/routes";
import Process from "@/views/home/Process";
import Services from "@/views/home/Services";
import TrustedBy from "@/views/home/TrustedBy";
import WhyPrimeLex from "@/views/home/WhyPrimeLex";

export default function Home() {
  const { href } = useLang();
  const router = useRouter();

  function openContact() {
    router.push(href(CONTACT_PATH));
  }

  return (
    <div className="flex-1 flex flex-col">
      <Header onOpenConsult={openContact} />
      <main className="flex-1">
        <Hero onOpenConsult={openContact} />
        <Services />
        <TrustedBy />
        <WhyPrimeLex />
        <About />
        <Process />
        <ConsultCta home />
      </main>
      <Footer />
      <ThemeSwitcher />
    </div>
  );
}
