"use client";

import { useTranslations } from "next-intl";
import { useEffect, useState } from "react";

import { LanguageSwitcher } from "@/components/layout/language-switcher";
import { ThemeToggle } from "@/components/theme/theme-toggle";
import { ButtonLink } from "@/components/ui/button";
import { GermanTech } from "@/components/ui/german-tech";
import { Logo } from "@/components/ui/logo";
import { CONTACTS } from "@/config/contacts";
import { Link } from "@/i18n/routing";

/** In-page anchors, in the order the sections appear on the landing page. */
const SECTIONS = ["why", "catalog", "technology", "smart", "faq"] as const;

/**
 * Fixed site header.
 *
 * Transparent over the hero, then gains a blurred background once the visitor
 * scrolls past it. Collapses to a slide-down panel below the `lg` breakpoint.
 */
export function Header() {
  const t = useTranslations("nav");
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 24);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Prevent the page behind the mobile panel from scrolling while it is open.
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setMenuOpen(false);
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ease-[var(--ease-out-brand)] ${
        scrolled || menuOpen
          ? "border-b border-line bg-surface/85 backdrop-blur-xl"
          : "border-b border-transparent"
      }`}
    >
      <div className="mx-auto flex h-18 w-full max-w-[90rem] items-center justify-between gap-6 px-5 sm:px-8">
        <div className="flex items-center gap-2.5">
          {/* The mark is nearly as tall as it is wide, so these widths are what
              keep it inside the 4.5rem bar with room to breathe. */}
          <Logo width={58} markClassName="w-[50px] sm:w-[58px]" priority />
          <GermanTech />
        </div>

        <nav
          aria-label={t("menu")}
          className="hidden items-center gap-1 lg:flex"
        >
          {SECTIONS.map((section) => (
            <Link
              key={section}
              href={`/#${section}`}
              className="rounded-full px-4 py-2 text-sm text-content-muted transition-colors duration-200 hover:text-brand-400"
            >
              {t(section)}
            </Link>
          ))}
        </nav>

        {/* The language control sits in the bar itself at every breakpoint —
            switching language is not something to go hunting for in a menu. */}
        <div className="flex items-center gap-2 sm:gap-3">
          <LanguageSwitcher />
          <ThemeToggle />
          {/* Wrapped rather than given `hidden` directly: the button's own
              `inline-flex` is a display utility too, and which one wins depends
              on Tailwind's output order, not the order written here. */}
          <div className="hidden lg:block">
            <ButtonLink href={CONTACTS.phonePrimary.href} size="md">
              {t("callUs")}
            </ButtonLink>
          </div>
          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? t("closeMenu") : t("menu")}
            aria-controls="mobile-menu"
            className="grid size-11 place-items-center rounded-full border border-line text-content lg:hidden"
          >
            <span className="relative block h-3.5 w-5">
              <span
                className={`absolute left-0 block h-0.5 w-5 bg-current transition-all duration-300 ${
                  menuOpen ? "top-1.5 rotate-45" : "top-0"
                }`}
              />
              <span
                className={`absolute left-0 top-1.5 block h-0.5 w-5 bg-current transition-opacity duration-200 ${
                  menuOpen ? "opacity-0" : "opacity-100"
                }`}
              />
              <span
                className={`absolute left-0 block h-0.5 w-5 bg-current transition-all duration-300 ${
                  menuOpen ? "top-1.5 -rotate-45" : "top-3"
                }`}
              />
            </span>
          </button>
        </div>
      </div>

      <div
        id="mobile-menu"
        className={`overflow-hidden border-t border-line bg-surface transition-[max-height] duration-400 ease-[var(--ease-out-brand)] lg:hidden ${
          menuOpen ? "max-h-[32rem]" : "max-h-0 border-t-transparent"
        }`}
      >
        <nav
          aria-label={t("menu")}
          className="flex flex-col gap-1 px-5 pb-6 pt-4 sm:px-8"
        >
          {SECTIONS.map((section) => (
            <Link
              key={section}
              href={`/#${section}`}
              onClick={() => setMenuOpen(false)}
              className="rounded-lg px-3 py-3 text-base text-content-muted transition-colors hover:bg-surface-elevated hover:text-brand-400"
            >
              {t(section)}
            </Link>
          ))}
          <ButtonLink
            href={CONTACTS.phonePrimary.href}
            className="mt-4"
            onClick={() => setMenuOpen(false)}
          >
            {t("callUs")}
          </ButtonLink>
        </nav>
      </div>
    </header>
  );
}
