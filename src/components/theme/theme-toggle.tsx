"use client";

import { useTranslations } from "next-intl";

import { useTheme } from "@/components/theme/theme-provider";

/**
 * Icon button that switches between the dark and light themes.
 *
 * Both icons are always rendered and cross-faded, so the control has a stable
 * size and no layout shift when toggled.
 */
export function ThemeToggle({ className = "" }: { className?: string }) {
  const { theme, toggleTheme } = useTheme();
  const t = useTranslations("nav");
  const isDark = theme === "dark";

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? t("switchToLight") : t("switchToDark")}
      className={`relative grid size-11 place-items-center rounded-full border border-line text-content-muted transition-colors duration-200 hover:border-brand-400 hover:text-brand-400 ${className}`}
    >
      <svg
        viewBox="0 0 24 24"
        aria-hidden="true"
        className={`absolute size-5 transition-all duration-300 ${
          isDark ? "scale-100 opacity-100" : "scale-50 opacity-0"
        }`}
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      >
        <circle cx="12" cy="12" r="4.2" />
        <path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.2 5.2l1.4 1.4M17.4 17.4l1.4 1.4M18.8 5.2l-1.4 1.4M6.6 17.4l-1.4 1.4" />
      </svg>
      <svg
        viewBox="0 0 24 24"
        aria-hidden="true"
        className={`absolute size-5 transition-all duration-300 ${
          isDark ? "scale-50 opacity-0" : "scale-100 opacity-100"
        }`}
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M20 13.6A8.2 8.2 0 1 1 10.4 4a6.6 6.6 0 0 0 9.6 9.6Z" />
      </svg>
    </button>
  );
}
