"use client";

import { useTranslations } from "next-intl";
import { useEffect } from "react";

import { Button } from "@/components/ui/button";
import { Section } from "@/components/ui/section";

export default function ErrorBoundary({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const t = useTranslations("common");

  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <Section className="grid min-h-[60vh] place-items-center text-center">
      <div className="flex flex-col items-center gap-5">
        <h1 className="text-3xl">{t("errorTitle")}</h1>
        <p className="max-w-md text-sm leading-relaxed text-content-muted">
          {t("errorText")}
        </p>
        <Button size="lg" onClick={reset} className="mt-2">
          {t("retry")}
        </Button>
      </div>
    </Section>
  );
}
