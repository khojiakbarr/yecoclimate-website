import { getTranslations, setRequestLocale } from "next-intl/server";
import type { Metadata } from "next";

import { JsonLd, breadcrumbSchema } from "@/components/seo/json-ld";
import { Icon } from "@/components/ui/icon";
import { ProductImage } from "@/components/ui/product-image";
import { Section, SectionHeading } from "@/components/ui/section";
import { CATALOG } from "@/data/catalog";
import { Link, routing, type Locale } from "@/i18n/routing";
import { absoluteUrl, buildMetadata } from "@/lib/metadata";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "meta.catalogIndex" });

  return buildMetadata({
    locale: locale as Locale,
    title: `${t("title")} — YECO CLIMATE`,
    description: t("description"),
    path: "catalog",
  });
}

/** Catalogue index: every category with its models and headline figures. */
export default async function CatalogPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations({ locale, namespace: "catalog" });
  const nav = await getTranslations({ locale, namespace: "nav" });

  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: nav("home"), url: absoluteUrl(locale as Locale) },
          {
            name: nav("catalog"),
            url: absoluteUrl(locale as Locale, "catalog"),
          },
        ])}
      />

      <Section className="pb-8 pt-14 md:pb-10 md:pt-20">
        <SectionHeading
          eyebrow={t("eyebrow")}
          title={t("title")}
          lead={t("lead")}
          align="left"
        />
      </Section>

      <Section className="pt-0">
        <div className="flex flex-col gap-5">
          {CATALOG.map((category, index) => {
            const modelCount = category.series.reduce(
              (sum, series) => sum + series.columns.length,
              0,
            );

            return (
              <Link
                key={category.slug}
                href={`/catalog/${category.slug}`}
                className="surface-card group grid items-center gap-8 p-6 transition-colors duration-300 hover:border-brand-400/60 sm:p-8 lg:grid-cols-[minmax(0,1fr)_16rem]"
              >
                <div className="flex flex-col gap-4">
                  <span className="font-display text-xs font-semibold tracking-[0.2em] text-brand-400">
                    {String(index + 1).padStart(2, "0")} ·{" "}
                    {t(`categories.${category.slug}.short`)}
                  </span>
                  <h2 className="text-2xl sm:text-3xl">
                    {t(`categories.${category.slug}.name`)}
                  </h2>
                  <p className="max-w-2xl text-sm leading-relaxed text-content-muted">
                    {t(`categories.${category.slug}.description`)}
                  </p>
                  <ul className="flex flex-wrap gap-x-5 gap-y-2 text-xs text-content-subtle">
                    {category.highlights.map((highlight) => (
                      <li
                        key={highlight.key}
                        className="flex items-center gap-2"
                      >
                        <Icon
                          name={highlight.icon}
                          className="size-3.5 text-brand-400"
                        />
                        {t(
                          `categories.${category.slug}.highlights.${highlight.key}`,
                        )}
                      </li>
                    ))}
                  </ul>
                  <div className="flex flex-wrap items-center gap-4 pt-1 text-sm">
                    <span className="inline-flex items-center gap-2 font-display font-semibold text-content transition-colors group-hover:text-brand-400">
                      {t("viewCategory")}
                      <Icon name="arrow" className="size-4" />
                    </span>
                    <span className="text-content-subtle">
                      {t("modelsCount", { count: modelCount })} ·{" "}
                      {t("seriesCount", { count: category.series.length })}
                    </span>
                  </div>
                </div>

                <ProductImage
                  src={category.image}
                  ratio="square"
                  sizes="(max-width: 1024px) 90vw, 16rem"
                  glow
                  className="order-first overflow-hidden rounded-xl bg-surface-sunken lg:order-none"
                  imageClassName="transition-transform duration-500 ease-[var(--ease-out-brand)] group-hover:scale-105"
                />
              </Link>
            );
          })}
        </div>
      </Section>
    </>
  );
}
