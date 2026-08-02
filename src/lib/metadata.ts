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

/**
 * Share card shown by Telegram, Facebook, X and the rest.
 *
 * A committed file rather than a per-request render: link crawlers time out
 * quickly and cache the result hard, so there is nothing to gain from
 * generating it on the fly. Rebuild it with `node scripts/build-og-image.mjs`.
 */
const OG_IMAGE = {
  url: "/og.jpg",
  width: 1200,
  height: 630,
  alt: SITE_NAME,
} as const;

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
      images: [OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [OG_IMAGE.url],
    },
    robots: noIndex ? { index: false, follow: false } : { index: true, follow: true },
  };
}
