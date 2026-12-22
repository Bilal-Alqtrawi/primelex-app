import { Suspense } from "react";
import { notFound } from "next/navigation";
import { Cairo, Geist, Geist_Mono } from "next/font/google";
import CallBtn from "@/components/CallBtn";
import { CatalogProvider } from "@/components/CatalogProvider";
import HomeReturn from "@/components/HomeReturn";
import { LanguageProvider } from "@/components/LanguageProvider";
import NavigationProgress from "@/components/NavigationProgress";
import ScrollToTop from "@/components/ScrollToTop";
import SiteMotion from "@/components/SiteMotion";
import WhatsAppBtn from "@/components/WhatsAppBtn";
import { loadAreas, loadTopics } from "@/lib/catalog";
import { isLang, LANGS, LOCALES } from "@/lib/routes";
import "../globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  preload: false,
});
const cairo = Cairo({
  variable: "--font-arabic",
  subsets: ["arabic"],
  display: "swap",
});

export function generateStaticParams() {
  return LANGS.map((lang) => ({ lang }));
}

export default async function Layout({
  children,
  params,
}: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const [areas, topics] = await Promise.all([loadAreas(lang), loadTopics(lang)]);
  return (
    <html
      lang={lang}
      dir={LOCALES[lang].dir}
      data-scroll-behavior="smooth"
      className={`${geistSans.variable} ${geistMono.variable} ${cairo.variable} h-full antialiased scroll-smooth`}
    >
      <body className="min-h-full flex flex-col">
        <HomeReturn />
        <SiteMotion />
        <LanguageProvider lang={lang}>
          <CatalogProvider areas={areas} topics={topics}>
            <Suspense>
              <NavigationProgress />
              <ScrollToTop />
            </Suspense>
            {children}
          </CatalogProvider>
        </LanguageProvider>
        <CallBtn lang={lang} />
        <WhatsAppBtn lang={lang} />
      </body>
    </html>
  );
}
