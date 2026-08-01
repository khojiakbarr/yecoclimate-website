/**
 * Central site configuration.
 *
 * The production domain is not registered yet, so the canonical origin comes from
 * an env var and falls back to the intended domain during local builds.
 */
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ?? "https://yecoclimate.uz";

export const SITE_NAME = "YECO CLIMATE";

/** Colour used for the browser chrome and the PWA manifest. */
export const THEME_COLOR = "#0b1016";
