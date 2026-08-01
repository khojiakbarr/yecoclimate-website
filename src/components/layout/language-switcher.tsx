"use client";

import { useLocale, useTranslations } from "next-intl";
import { useTransition } from "react";

import { routing, usePathname, useRouter, type Locale } from "@/i18n/routing";

const LOCALE_LABELS: Record<Locale, string> = {
  uz: "UZ",
  ru: "RU",
  en: "EN",
};

/**
 * Switches locale while staying on the current page.
 *
 * Rendered as a segmented control rather than a dropdown: with only three
 * locales, every option stays visible and is one tap away.
 */
export function LanguageSwitcher({ className = "" }: { className?: string }) {
  const t = useTranslations("nav");
  const active = useLocale() as Locale;
  const pathname = usePathname();
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  function select(next: Locale) {
    if (next === active) return;
    startTransition(() => {
      // Routes are not localised, so the current pathname already carries the
      // resolved dynamic segments and can be reused as-is.
      router.replace(pathname, { locale: next });
    });
  }

  return (
    <div
      role="group"
      aria-label={t("language")}
      className={`inline-flex items-center rounded-full border border-line p-1 ${className}`}
      data-pending={isPending || undefined}
    >
      {routing.locales.map((locale) => (
        <button
          key={locale}
          type="button"
          onClick={() => select(locale)}
          aria-current={locale === active ? "true" : undefined}
          className={`min-w-11 rounded-full px-3 py-1.5 font-display text-xs font-semibold tracking-wider transition-colors duration-200 ${
            locale === active
              ? "bg-brand-500 text-white"
              : "text-content-subtle hover:text-content"
          }`}
        >
          {LOCALE_LABELS[locale]}
        </button>
      ))}
    </div>
  );
}
