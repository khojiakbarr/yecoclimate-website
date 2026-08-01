import { Unbounded } from "next/font/google";
import localFont from "next/font/local";

/**
 * Display face for headings and the eyebrow labels.
 *
 * Unbounded carries the wide techno character of the YECO wordmark and ships
 * Cyrillic, which the Russian locale needs.
 */
export const unbounded = Unbounded({
  variable: "--font-unbounded",
  subsets: ["latin", "cyrillic"],
  weight: ["400", "600", "700", "800"],
  display: "swap",
});

/**
 * Body face. Client-supplied Muller Regular, self-hosted.
 *
 * Only the 400 weight exists in the supplied family, so emphasis in body copy is
 * expressed through colour and size rather than a bold cut.
 */
export const muller = localFont({
  src: "../fonts/Muller-Regular.ttf",
  variable: "--font-muller",
  weight: "400",
  style: "normal",
  display: "swap",
  fallback: ["ui-sans-serif", "system-ui", "sans-serif"],
});
