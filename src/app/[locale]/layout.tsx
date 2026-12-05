import { Cormorant_Garamond, DM_Sans } from "next/font/google";
import { NextIntlClientProvider } from "next-intl";
import { getMessages, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { Footer } from "@/components/layout/Footer";
import { MoveNotice } from "@/components/layout/MoveNotice";
import { Header } from "@/components/layout/Header";
import { AnalyticsConsent } from "@/components/seo/AnalyticsConsent";
import { JsonLd } from "@/components/seo/JsonLd";
import { asLocale } from "@/lib/i18n-server";
import { routing, type Locale } from "@/i18n/routing";
import "../globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

type LocaleLayoutProps = {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params,
}: LocaleLayoutProps) {
  const { locale } = await params;

  if (!routing.locales.includes(locale as Locale)) {
    notFound();
  }

  setRequestLocale(asLocale(locale));
  const messages = await getMessages();

  return (
    <html
      lang={locale === "fr" ? "fr-CA" : "en-CA"}
      className={`${cormorant.variable} ${dmSans.variable} h-full scroll-smooth`}
      data-scroll-behavior="smooth"
    >
      <body className="flex min-h-full flex-col bg-background font-sans text-foreground antialiased">
        <NextIntlClientProvider messages={messages}>
          <JsonLd />
          <MoveNotice />
          <div className="sticky top-0 z-[9999] h-0 shrink-0">
            <Header />
          </div>
          <main className="flex-1">{children}</main>
          <Footer />
          <AnalyticsConsent />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
