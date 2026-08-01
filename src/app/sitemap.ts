import type { MetadataRoute } from "next";

import { CATEGORY_SLUGS } from "@/data/catalog";
import { routing } from "@/i18n/routing";
import { absoluteUrl } from "@/lib/metadata";

/**
 * Sitemap covering every static route in every locale.
 *
 * Each entry lists its translated siblings under `alternates.languages` so search
 * engines can pair the three language versions of the same page.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["", "catalog", ...CATEGORY_SLUGS.map((slug) => `catalog/${slug}`)];

  return routing.locales.flatMap((locale) =>
    paths.map((path) => ({
      url: absoluteUrl(locale, path),
      changeFrequency: "monthly" as const,
      priority: path === "" ? 1 : path === "catalog" ? 0.9 : 0.8,
      alternates: {
        languages: Object.fromEntries(
          routing.locales.map((code) => [code, absoluteUrl(code, path)]),
        ),
      },
    })),
  );
}
