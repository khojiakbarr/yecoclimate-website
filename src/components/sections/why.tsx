"use client";

import { useTranslations } from "next-intl";

import { Section, SectionHeading } from "@/components/ui/section";
import { Icon, type IconName } from "@/components/ui/icon";
import { useReveal } from "@/hooks/use-reveal";

const ITEMS: { key: string; icon: IconName }[] = [
  { key: "threeInOne", icon: "sun" },
  { key: "efficiency", icon: "bolt" },
  { key: "ecology", icon: "leaf" },
  { key: "comfort", icon: "sound" },
];

/** Explains what a heat pump is and why it beats the alternatives. */
export function Why() {
  const t = useTranslations("why");
  const sectionRef = useReveal<HTMLDivElement>();

  return (
    <div ref={sectionRef}>
      <Section id="why">
        <SectionHeading
          eyebrow={t("eyebrow")}
          title={t("title")}
          lead={t("lead")}
        />

        <div className="mt-14 grid gap-5 sm:grid-cols-2">
          {ITEMS.map(({ key, icon }) => (
            <article
              key={key}
              className="surface-card group flex flex-col gap-4 p-7 transition-colors duration-300 hover:border-brand-400/60"
              data-reveal
            >
              <span className="grid size-12 place-items-center rounded-2xl bg-brand-500/12 text-brand-400 transition-transform duration-300 group-hover:scale-110">
                <Icon name={icon} className="size-6" />
              </span>
              <h3 className="text-xl">{t(`items.${key}.title`)}</h3>
              <p className="text-sm leading-relaxed text-content-muted">
                {t(`items.${key}.text`)}
              </p>
            </article>
          ))}
        </div>
      </Section>
    </div>
  );
}
