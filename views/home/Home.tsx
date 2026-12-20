"use client";

import { useRouter } from "next/navigation";
import { useLang } from "@/components/LanguageProvider";
import ThemeSwitcher from "@/components/ThemeSwitcher";
import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import About from "@/views/home/About";
import Hero from "@/views/home/Hero";
import { saveRequest } from "@/lib/consultation";
import { CONTACT_PATH } from "@/lib/routes";
import Practice from "@/views/home/Practice";
import Process from "@/views/home/Process";
import Reviews from "@/views/home/Reviews";
import ClientMap from "@/views/home/ClientMap";
import Services from "@/views/home/Services";
import TrustedBy from "@/views/home/TrustedBy";
import WhyPrimeLex from "@/views/home/WhyPrimeLex";

export default function Home() {
  const { href } = useLang();
  const router = useRouter();

  function openContact() {
    router.push(href(CONTACT_PATH));
  }

  /** Opens the contact page with a service chosen, by its position in `t.contact.services`. */
  function askAbout(service: number) {
    saveRequest({ service });
    openContact();
  }

  return (
    <div className="flex-1 flex flex-col">
      <Header onOpenConsult={openContact} />
      <main className="flex-1">
        <Hero onOpenConsult={openContact} />
        <TrustedBy />
        <Services onOpenConsult={openContact} onAsk={askAbout} />
        <Reviews />
        {/* <Practice onOpenConsult={openContact} /> */}
        <About />
        <ClientMap />
        <WhyPrimeLex />
        <Process />
      </main>
      <Footer />
      <ThemeSwitcher />
    </div>
  );
}
