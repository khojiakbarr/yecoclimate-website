"use client";

import { useLocale, useTranslations } from "next-intl";
import { useEffect, useRef } from "react";

import { countUp, ensureGsap } from "@/lib/motion";
import { useReveal } from "@/hooks/use-reveal";

const STAT_KEYS = ["followers", "saving", "noise", "temperature"] as const;

/**
 * Headline figures, counted up as the strip scrolls into view.
 *
 * The values live in the message files next to their labels so a translator can
 * adjust the number and its wording together.
 */
export function Stats() {
  const t = useTranslations("stats");
  const locale = useLocale();
  const sectionRef = useReveal<HTMLElement>({ stagger: 0.1, y: 24 });
  const countersRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = countersRef.current;
    if (!container) return;

    const gsap = ensureGsap();
    const formatter = new Intl.NumberFormat(locale, {
      maximumFractionDigits: 0,
    });

    const context = gsap.context(() => {
      container
        .querySelectorAll<HTMLElement>("[data-count-value]")
        .forEach((counter) => {
          const target = Number(counter.dataset.countValue ?? "0");
          countUp(counter, target, (value) =>
            formatter.format(Math.round(value)),
          );
        });
    }, container);

    return () => context.revert();
  }, [locale]);

  return (
    <section
      ref={sectionRef}
      aria-label={t("heading")}
      className="border-y border-line bg-surface-elevated"
    >
      <div
        ref={countersRef}
        className="mx-auto grid w-full max-w-6xl grid-cols-2 px-5 sm:px-8 lg:grid-cols-4"
      >
        {STAT_KEYS.map((key) => (
          <div
            key={key}
            className="flex flex-col items-center gap-2 py-10 text-center lg:py-14"
            data-reveal
          >
            <p className="font-display text-3xl font-bold tracking-tight text-content sm:text-4xl lg:text-5xl">
              {/* `raw` because the value is a number, not an ICU message. */}
              <span data-count-value={t.raw(`items.${key}.value`) as number}>
                0
              </span>
              <span className="text-brand-400">{t(`items.${key}.suffix`)}</span>
            </p>
            <p className="max-w-[14rem] text-sm text-content-muted">
              {t(`items.${key}.label`)}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
