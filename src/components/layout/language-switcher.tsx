"use client";

import { useLocale, useTranslations } from "next-intl";
import { useEffect, useId, useRef, useState, useTransition } from "react";

import { Icon } from "@/components/ui/icon";
import { routing, usePathname, useRouter, type Locale } from "@/i18n/routing";

const LOCALE_LABELS: Record<Locale, string> = {
  uz: "UZ",
  ru: "RU",
  en: "EN",
};

/** Full names, so the open menu is readable to someone who does not know the codes. */
const LOCALE_NAMES: Record<Locale, string> = {
  uz: "O'zbekcha",
  ru: "Русский",
  en: "English",
};

/**
 * Switches locale while staying on the current page.
 *
 * A dropdown rather than a segmented control: the control keeps the same
 * compact footprint at every breakpoint, which leaves room for it in the header
 * bar on mobile instead of burying it inside the menu panel.
 */
export function LanguageSwitcher({ className = "" }: { className?: string }) {
  const t = useTranslations("nav");
  const active = useLocale() as Locale;
  const pathname = usePathname();
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const menuId = useId();

  useEffect(() => {
    if (!open) return;

    function onPointerDown(event: PointerEvent) {
      if (!containerRef.current?.contains(event.target as Node)) setOpen(false);
    }
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }

    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  function select(next: Locale) {
    setOpen(false);
    if (next === active) return;
    startTransition(() => {
      // Routes are not localised, so the current pathname already carries the
      // resolved dynamic segments and can be reused as-is.
      router.replace(pathname, { locale: next });
    });
  }

  return (
    <div ref={containerRef} className={`relative ${className}`}>
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        aria-haspopup="menu"
        aria-controls={open ? menuId : undefined}
        aria-label={t("language")}
        data-pending={isPending || undefined}
        className="flex h-11 items-center gap-1.5 rounded-full border border-line pl-3.5 pr-2.5 font-display text-xs font-semibold tracking-wider text-content transition-colors duration-200 hover:border-brand-400/60 data-pending:opacity-60"
      >
        {LOCALE_LABELS[active]}
        <Icon
          name="chevronDown"
          className={`size-3.5 text-content-subtle transition-transform duration-200 ${open ? "rotate-180" : ""}`}
        />
      </button>

      <div
        id={menuId}
        role="menu"
        aria-label={t("language")}
        className={`absolute right-0 top-[calc(100%+0.5rem)] z-50 min-w-40 origin-top-right rounded-xl border border-line bg-surface-elevated p-1.5 shadow-elevation-3 transition-all duration-200 ease-[var(--ease-out-brand)] ${
          open
            ? "visible scale-100 opacity-100"
            : "invisible scale-95 opacity-0"
        }`}
      >
        {routing.locales.map((locale) => (
          <button
            key={locale}
            type="button"
            role="menuitemradio"
            aria-checked={locale === active}
            tabIndex={open ? 0 : -1}
            onClick={() => select(locale)}
            className={`flex w-full items-center justify-between gap-4 rounded-lg px-3 py-2.5 text-left text-sm transition-colors duration-150 ${
              locale === active
                ? "bg-brand-500/12 text-brand-400"
                : "text-content-muted hover:bg-surface hover:text-content"
            }`}
          >
            {LOCALE_NAMES[locale]}
            <span className="font-display text-xs font-semibold tracking-wider">
              {LOCALE_LABELS[locale]}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
