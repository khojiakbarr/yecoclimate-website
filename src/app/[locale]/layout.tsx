import { hasLocale, NextIntlClientProvider } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import type { ReactNode } from "react";

import "@/app/globals.css";

import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { INTRO_INIT_SCRIPT, Preloader } from "@/components/motion/preloader";
import { SmoothAnchors } from "@/components/motion/smooth-anchors";
import {
  THEME_INIT_SCRIPT,
  ThemeProvider,
} from "@/components/theme/theme-provider";
import { LogoSprite } from "@/components/ui/logo-mark";
import { THEME_COLOR } from "@/config/site";
import { routing, type Locale } from "@/i18n/routing";
import { muller, unbounded } from "@/lib/fonts";
import { buildMetadata } from "@/lib/metadata";

/** Pre-renders every locale at build time; the whole site is static. */
export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "meta.home" });

  return {
    ...buildMetadata({
      locale: locale as Locale,
      title: t("title"),
      description: t("description"),
    }),
    icons: {
      icon: [
        { url: "/favicon.ico", sizes: "any" },
        { url: "/favicon.svg", type: "image/svg+xml" },
        { url: "/favicon-96x96.png", sizes: "96x96", type: "image/png" },
      ],
      apple: "/apple-touch-icon.png",
    },
    manifest: "/manifest.webmanifest",
  };
}

export const viewport = {
  themeColor: THEME_COLOR,
};

export default async function LocaleLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  // Required for static rendering of this locale's pages.
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "common" });

  return (
    <html
      lang={locale}
      className={`${unbounded.variable} ${muller.variable}`}
      suppressHydrationWarning
    >
      <head>
        {/* Both run before first paint: one applies the stored theme, the other
            decides whether the intro overlay is shown at all. */}
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
        <script dangerouslySetInnerHTML={{ __html: INTRO_INIT_SCRIPT }} />
      </head>
      <body className="min-h-svh">
        <NextIntlClientProvider>
          <ThemeProvider>
            <a
              href="#main"
              className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[110] focus:rounded-full focus:bg-brand-500 focus:px-5 focus:py-3 focus:text-white"
            >
              {t("skipToContent")}
            </a>
            <LogoSprite />
            <Preloader />
            <SmoothAnchors />
            <Header />
            <main id="main" className="pt-18">
              {children}
            </main>
            <Footer />
          </ThemeProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
