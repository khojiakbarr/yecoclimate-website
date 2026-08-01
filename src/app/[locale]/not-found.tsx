import { useTranslations } from "next-intl";

import { ButtonLink } from "@/components/ui/button";
import { Section } from "@/components/ui/section";

export default function NotFound() {
  const t = useTranslations("common");

  return (
    <Section className="min-h-[60vh] grid place-items-center text-center">
      <div className="flex flex-col items-center gap-5">
        <p className="font-display text-6xl font-bold text-brand-400">404</p>
        <h1 className="text-3xl">{t("notFoundTitle")}</h1>
        <p className="max-w-md text-sm leading-relaxed text-content-muted">
          {t("notFoundText")}
        </p>
        <ButtonLink href="/" size="lg" className="mt-2">
          {t("backHome")}
        </ButtonLink>
      </div>
    </Section>
  );
}
