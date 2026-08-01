import type { Metadata } from "next";

import { SITE_NAME, SITE_URL } from "@/config/site";
import { routing, type Locale } from "@/i18n/routing";

/** Builds the path for a locale, honouring the prefix-free default locale. */
export function localePath(locale: Locale, path = ""): string {
  const clean = path.replace(/^\/+|\/+$/g, "");
  const prefix = locale === routing.defaultLocale ? "" : `/${locale}`;
  return clean ? `${prefix}/${clean}` : prefix || "/";
}

/** Absolute URL for a locale + path pair. */
export function absoluteUrl(locale: Locale, path = ""): string {
  return `${SITE_URL}${localePath(locale, path)}`;
}

type BuildMetadataOptions = {
  locale: Locale;
  title: string;
  description: string;
  /** Path without the locale prefix, e.g. "catalog/water-heaters". */
  path?: string;
  /** Set for pages that should not be indexed. */
  noIndex?: boolean;
};

/**
 * Produces page metadata with canonical URL, hreflang alternates and social cards.
 *
 * Every page builds its metadata through this helper so the canonical/alternates
 * logic exists in exactly one place.
 *
 * @example
 * export async function generateMetadata({ params }) {
 *   const { locale } = await params;
 *   return buildMetadata({ locale, title: "…", description: "…", path: "catalog" });
 * }
 */
export function buildMetadata({
  locale,
  title,
  description,
  path = "",
  noIndex = false,
}: BuildMetadataOptions): Metadata {
  const canonical = absoluteUrl(locale, path);

  const languages = Object.fromEntries(
    routing.locales.map((code) => [code, absoluteUrl(code, path)]),
  );

  return {
    metadataBase: new URL(SITE_URL),
    title,
    description,
    alternates: {
      canonical,
      languages: {
        ...languages,
        "x-default": absoluteUrl(routing.defaultLocale, path),
      },
    },
    openGraph: {
      type: "website",
      siteName: SITE_NAME,
      title,
      description,
      url: canonical,
      locale,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
    robots: noIndex ? { index: false, follow: false } : { index: true, follow: true },
  };
}
