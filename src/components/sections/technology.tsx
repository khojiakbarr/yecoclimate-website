"use client";

import { useTranslations } from "next-intl";

import { Icon, type IconName } from "@/components/ui/icon";
import { Section, SectionHeading } from "@/components/ui/section";
import { useReveal } from "@/hooks/use-reveal";

const ITEMS: { key: string; icon: IconName }[] = [
  { key: "refrigerants", icon: "leaf" },
  { key: "inverter", icon: "bolt" },
  { key: "quiet", icon: "sound" },
  { key: "protection", icon: "shield" },
];

/** The engineering story: refrigerant, inverter, acoustics and protection. */
export function Technology() {
  const t = useTranslations("technology");
  const sectionRef = useReveal<HTMLDivElement>({ stagger: 0.1 });

  return (
    <div ref={sectionRef}>
      <Section id="technology">
        <SectionHeading
          eyebrow={t("eyebrow")}
          title={t("title")}
          lead={t("lead")}
        />

        <div className="mt-14 grid gap-5 lg:grid-cols-2">
          {ITEMS.map(({ key, icon }) => (
            <article
              key={key}
              className="surface-card relative flex flex-col gap-4 overflow-hidden p-7 lg:p-9"
              data-reveal
            >
              <div
                aria-hidden="true"
                className="glow-brand absolute -right-16 -top-16 size-56 rounded-full opacity-60"
              />
              <div className="relative flex items-start justify-between gap-4">
                <span className="grid size-12 place-items-center rounded-2xl bg-brand-500/12 text-brand-400">
                  <Icon name={icon} className="size-6" />
                </span>
                <span className="font-display text-lg font-bold tracking-tight text-brand-400">
                  {t(`items.${key}.metric`)}
                </span>
              </div>
              <h3 className="relative text-xl">{t(`items.${key}.title`)}</h3>
              <p className="relative text-sm leading-relaxed text-content-muted">
                {t(`items.${key}.text`)}
              </p>
            </article>
          ))}
        </div>

        <p
          className="mt-10 text-center text-sm tracking-wide text-content-subtle"
          data-reveal
        >
          {t("certificates")}
        </p>
      </Section>
    </div>
  );
}
