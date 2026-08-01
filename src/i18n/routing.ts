import { defineRouting } from "next-intl/routing";
import { createNavigation } from "next-intl/navigation";

/**
 * Locale routing.
 *
 * Uzbek is the default and is served without a prefix (`/`), matching the
 * client's primary audience; Russian and English live under `/ru` and `/en`.
 */
export const routing = defineRouting({
  locales: ["uz", "ru", "en"],
  defaultLocale: "uz",
  localePrefix: "as-needed",
  // The audience is Uzbek-speaking, so `/` always serves Uzbek rather than
  // following the browser's Accept-Language header. Visitors switch explicitly.
  localeDetection: false,
});

export type Locale = (typeof routing.locales)[number];

export const { Link, redirect, usePathname, useRouter, getPathname } =
  createNavigation(routing);
