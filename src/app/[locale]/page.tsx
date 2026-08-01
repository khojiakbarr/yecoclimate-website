import { getTranslations, setRequestLocale } from "next-intl/server";

import { CatalogShowcase } from "@/components/sections/catalog-showcase";
import { Contact } from "@/components/sections/contact";
import { Faq } from "@/components/sections/faq";
import { Hero } from "@/components/sections/hero";
import { SmartControl } from "@/components/sections/smart-control";
import { Stats } from "@/components/sections/stats";
import { Technology } from "@/components/sections/technology";
import { Why } from "@/components/sections/why";
import {
  JsonLd,
  faqSchema,
  organizationSchema,
} from "@/components/seo/json-ld";
import type { Locale } from "@/i18n/routing";

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const meta = await getTranslations({ locale, namespace: "meta.home" });
  const faq = await getTranslations({ locale, namespace: "faq" });
  const faqItems = faq.raw("items") as { question: string; answer: string }[];

  return (
    <>
      <JsonLd
        data={organizationSchema(locale as Locale, meta("description"))}
      />
      <JsonLd data={faqSchema(faqItems)} />

      <Hero />
      <Stats />
      <Why />
      <CatalogShowcase />
      <Technology />
      <SmartControl />
      <Faq />
      <Contact />
    </>
  );
}
