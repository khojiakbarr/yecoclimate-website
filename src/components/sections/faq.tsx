"use client";

import { useTranslations } from "next-intl";
import { useState } from "react";

import { Icon } from "@/components/ui/icon";
import { Section, SectionHeading } from "@/components/ui/section";
import { useReveal } from "@/hooks/use-reveal";

type FaqItem = { question: string; answer: string };

/**
 * Accordion of frequently asked questions.
 *
 * Only one item is open at a time. The panel is always in the DOM (collapsed via
 * max-height) so the answers are crawlable and the FAQPage structured data on the
 * page matches what a visitor can read.
 */
export function Faq() {
  const t = useTranslations("faq");
  const items = t.raw("items") as FaqItem[];
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const sectionRef = useReveal<HTMLDivElement>({ stagger: 0.06, y: 20 });

  return (
    <div ref={sectionRef}>
      <Section id="faq">
        <SectionHeading
          eyebrow={t("eyebrow")}
          title={t("title")}
          lead={t("lead")}
        />

        <div className="mx-auto mt-12 flex max-w-3xl flex-col gap-3">
          {items.map((item, index) => {
            const isOpen = openIndex === index;
            const panelId = `faq-panel-${index}`;
            const buttonId = `faq-button-${index}`;

            return (
              <div
                key={item.question}
                className={`surface-card overflow-hidden transition-colors duration-300 ${
                  isOpen ? "border-brand-400/50" : ""
                }`}
                data-reveal
              >
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                    className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left font-display text-base font-semibold text-content transition-colors hover:text-brand-400"
                  >
                    {item.question}
                    <span
                      className={`grid size-8 shrink-0 place-items-center rounded-full border border-line transition-all duration-300 ${
                        isOpen
                          ? "rotate-90 border-brand-400 text-brand-400"
                          : "text-content-subtle"
                      }`}
                    >
                      <Icon name="chevron" className="size-4" />
                    </span>
                  </button>
                </h3>
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  className={`grid transition-[grid-template-rows] duration-400 ease-[var(--ease-out-brand)] ${
                    isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="px-6 pb-6 text-sm leading-relaxed text-content-muted">
                      {item.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </Section>
    </div>
  );
}
