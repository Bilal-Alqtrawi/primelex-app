import type { Lang } from "@/lib/i18n";
import { Geist, Geist_Mono } from "next/font/google";
import { LanguageProvider } from "@/components/LanguageProvider";
import HomeReturn from "@/components/HomeReturn";
import "./globals.css";
import WhatsAppBtn from "@/components/WhatsAppBtn";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  preload: false,
});
export default function SiteLayout({ children, lang, font = "" }: { children: React.ReactNode; lang: Lang; font?: string }) {
  return (
    <html
      lang={lang} dir={lang === "ar" ? "rtl" : "ltr"} data-scroll-behavior="smooth"
      className={`${geistSans.variable} ${geistMono.variable} ${font} h-full antialiased scroll-smooth`}
    >
      <body className="min-h-full flex flex-col">
        <HomeReturn />
        <LanguageProvider lang={lang}>{children}</LanguageProvider>
        <WhatsAppBtn />
      </body>
    </html>
  );
}
