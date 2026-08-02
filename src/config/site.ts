/**
 * Central site configuration.
 *
 * The canonical origin comes from an env var and falls back to the live domain
 * for local builds.
 */
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ?? "https://yecoclimate.uz";

export const SITE_NAME = "YECO CLIMATE";

/** Colour used for the browser chrome and the PWA manifest. */
export const THEME_COLOR = "#0b1016";

/**
 * Ownership token for Google Search Console.
 *
 * Public by design — it is served in the page head, which is how Google reads
 * it — so it lives in the source rather than an env var.
 */
export const GOOGLE_SITE_VERIFICATION =
  "i9ieEs_z7hXemCwOwwYAIxctz5yVd9TBJYjFyF-0mZg";
