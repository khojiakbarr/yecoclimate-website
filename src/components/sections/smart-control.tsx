"use client";

import { useTranslations } from "next-intl";

import { Icon } from "@/components/ui/icon";
import { Section, SectionHeading } from "@/components/ui/section";
import { useReveal } from "@/hooks/use-reveal";

const ITEMS = ["controller", "app", "iot"] as const;

/** Control ecosystem: wired controller, mobile app and the IoT platform. */
export function SmartControl() {
  const t = useTranslations("smart");
  const sectionRef = useReveal<HTMLDivElement>({ stagger: 0.12 });

  return (
    <div ref={sectionRef}>
      <Section id="smart" className="border-y border-line bg-surface-elevated">
        <SectionHeading
          eyebrow={t("eyebrow")}
          title={t("title")}
          lead={t("lead")}
        />

        <div className="mt-14 grid gap-5 lg:grid-cols-3">
          {ITEMS.map((key, index) => (
            <article
              key={key}
              className="flex flex-col gap-5 rounded-2xl border border-line bg-surface p-7"
              data-reveal
            >
              <div className="flex items-center gap-3">
                <span className="font-display text-sm font-semibold tracking-[0.2em] text-brand-400">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="text-lg">{t(`items.${key}.title`)}</h3>
              </div>
              <ul className="flex flex-col gap-3">
                {t.raw(`items.${key}.points`).map((point: string) => (
                  <li
                    key={point}
                    className="flex items-start gap-3 text-sm leading-relaxed text-content-muted"
                  >
                    <Icon
                      name="check"
                      className="mt-0.5 size-4 shrink-0 text-brand-400"
                      strokeWidth={2}
                    />
                    {point}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </Section>
    </div>
  );
}
