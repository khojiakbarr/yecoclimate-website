import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import type { Metadata } from "next";

import { SpecTable } from "@/components/catalog/spec-table";
import {
  JsonLd,
  breadcrumbSchema,
  productSchema,
} from "@/components/seo/json-ld";
import { ButtonLink } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { ProductImage } from "@/components/ui/product-image";
import { Section } from "@/components/ui/section";
import { CATALOG, getCategory } from "@/data/catalog";
import { Link, routing, type Locale } from "@/i18n/routing";
import { absoluteUrl } from "@/lib/metadata";
import { buildMetadata } from "@/lib/metadata";

/** Pre-renders every category in every locale — 15 static pages. */
export function generateStaticParams() {
  return routing.locales.flatMap((locale) =>
    CATALOG.map((category) => ({ locale, category: category.slug })),
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; category: string }>;
}): Promise<Metadata> {
  const { locale, category: slug } = await params;
  const category = getCategory(slug);
  if (!category) return {};

  const t = await getTranslations({ locale, namespace: "catalog.categories" });

  return buildMetadata({
    locale: locale as Locale,
    title: `${t(`${slug}.name`)} — YECO CLIMATE`,
    description: t(`${slug}.description`),
    path: `catalog/${slug}`,
  });
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ locale: string; category: string }>;
}) {
  const { locale, category: slug } = await params;
  setRequestLocale(locale);

  const category = getCategory(slug);
  if (!category) notFound();

  const t = await getTranslations({ locale, namespace: "catalog" });
  const nav = await getTranslations({ locale, namespace: "nav" });
  const contact = await getTranslations({ locale, namespace: "contact" });

  const totalModels = category.series.reduce(
    (sum, series) => sum + series.columns.length,
    0,
  );

  return (
    <>
      <JsonLd
        data={productSchema({
          locale: locale as Locale,
          slug,
          name: t(`categories.${slug}.name`),
          description: t(`categories.${slug}.description`),
          image: category.image,
        })}
      />
      <JsonLd
        data={breadcrumbSchema([
          { name: nav("home"), url: absoluteUrl(locale as Locale) },
          { name: nav("catalog"), url: absoluteUrl(locale as Locale, "catalog") },
          {
            name: t(`categories.${slug}.name`),
            url: absoluteUrl(locale as Locale, `catalog/${slug}`),
          },
        ])}
      />

      <section className="relative overflow-hidden border-b border-line bg-surface-sunken">
        <div
          aria-hidden="true"
          className="glow-brand pointer-events-none absolute -right-24 -top-24 size-[34rem] rounded-full"
        />
        <div className="mx-auto grid w-full max-w-6xl items-center gap-10 px-5 py-14 sm:px-8 md:py-20 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
          <div className="flex flex-col gap-5">
            <nav aria-label="Breadcrumb">
              <ol className="flex flex-wrap items-center gap-2 text-xs text-content-subtle">
                <li>
                  <Link href="/" className="hover:text-brand-400">
                    {nav("home")}
                  </Link>
                </li>
                <li aria-hidden="true">/</li>
                <li>
                  <Link href="/catalog" className="hover:text-brand-400">
                    {nav("catalog")}
                  </Link>
                </li>
                <li aria-hidden="true">/</li>
                <li className="text-content">{t(`categories.${slug}.name`)}</li>
              </ol>
            </nav>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl">
              {t(`categories.${slug}.name`)}
            </h1>

            <p className="text-sm font-semibold tracking-wide text-brand-400">
              {t(`categories.${slug}.short`)} · {t("modelsCount", { count: totalModels })}
            </p>

            <p className="max-w-2xl text-base leading-relaxed text-content-muted">
              {t(`categories.${slug}.description`)}
            </p>

            <ul className="grid gap-3 sm:grid-cols-2">
              {category.highlights.map((highlight) => (
                <li
                  key={highlight.key}
                  className="flex items-center gap-3 rounded-xl border border-line bg-surface px-4 py-3 text-sm text-content"
                >
                  <Icon
                    name={highlight.icon}
                    className="size-4 shrink-0 text-brand-400"
                  />
                  {t(`categories.${slug}.highlights.${highlight.key}`)}
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap gap-3 pt-2">
              <ButtonLink href="/#contact" size="lg">
                {t("requestQuote")}
              </ButtonLink>
              <a
                href={category.pdf}
                download
                className="inline-flex h-13 items-center justify-center gap-2 rounded-full border border-line-strong bg-surface-elevated px-7 font-display text-base font-semibold text-content transition-colors duration-200 hover:border-brand-400 hover:text-brand-400"
              >
                <Icon name="download" className="size-4" />
                {t("downloadPdf")}
              </a>
            </div>
          </div>

          <ProductImage
            src={category.image}
            alt={t(`categories.${slug}.name`)}
            ratio="square"
            sizes="(max-width: 1024px) 90vw, 45vw"
            priority
            glow
            imageClassName="drop-shadow-[0_28px_56px_rgb(0_0_0/0.4)]"
          />
        </div>
      </section>

      {category.series.map((series) => (
        <Section key={series.id} width="wide" className="py-14 md:py-20">
          <div className="mb-8 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="flex items-center gap-5">
              <ProductImage
                src={series.image}
                ratio="square"
                sizes="96px"
                className="hidden w-24 shrink-0 rounded-2xl border border-line bg-surface-elevated sm:block"
              />
              <div className="flex flex-col gap-1">
                <h2 className="text-2xl sm:text-3xl">
                  {t(`series.${series.nameKey}`)}
                </h2>
                <p className="text-sm text-content-subtle">
                  {t("modelsCount", { count: series.columns.length })}
                </p>
              </div>
            </div>
          </div>

          <SpecTable series={series} />
        </Section>
      ))}

      <Section className="border-t border-line">
        <h2 className="text-2xl">{t("otherCategories")}</h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {CATALOG.filter((item) => item.slug !== slug).map((item) => (
            <Link
              key={item.slug}
              href={`/catalog/${item.slug}`}
              className="surface-card group flex flex-col gap-3 p-5 transition-colors duration-300 hover:border-brand-400/60"
            >
              <ProductImage
                src={item.image}
                sizes="(max-width: 640px) 90vw, 25vw"
                className="overflow-hidden rounded-lg bg-surface-sunken"
                imageClassName="transition-transform duration-500 ease-[var(--ease-out-brand)] group-hover:scale-105"
              />
              <h3 className="text-base">{t(`categories.${item.slug}.name`)}</h3>
              <p className="text-xs text-brand-400">
                {t(`categories.${item.slug}.short`)}
              </p>
            </Link>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-center gap-4 rounded-2xl border border-line bg-surface-elevated p-8 text-center">
          <h2 className="text-2xl">{contact("title")}</h2>
          <p className="max-w-xl text-sm leading-relaxed text-content-muted">
            {contact("lead")}
          </p>
          <ButtonLink href="/#contact" size="lg">
            {t("requestQuote")}
          </ButtonLink>
        </div>
      </Section>
    </>
  );
}
