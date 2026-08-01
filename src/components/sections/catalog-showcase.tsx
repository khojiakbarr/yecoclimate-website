"use client";

import { useGSAP } from "@gsap/react";
import { useTranslations } from "next-intl";
import { useRef } from "react";

import { ButtonLink } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { ProductImage } from "@/components/ui/product-image";
import { SectionHeading } from "@/components/ui/section";
import { CATALOG } from "@/data/catalog";
import { Link } from "@/i18n/routing";
import { DURATION, EASE, ensureGsap } from "@/lib/motion";

/**
 * Media query for the pinned presentation.
 *
 * Kept in sync with the `.showcase-pinned` / `.showcase-static` rules in
 * globals.css — CSS decides which layout is visible, this decides whether the
 * scroll animation is built, and the two must agree.
 */
const PINNED_QUERY =
  "(min-width: 1024px) and (min-height: 640px) and (prefers-reduced-motion: no-preference)";

/**
 * Pinned catalogue showcase — the centrepiece of the landing page.
 *
 * The section pins to the viewport and each scroll step swaps in the next
 * category: its render cross-fades, the copy slides and a progress rail tracks
 * position. Narrow, short or reduced-motion viewports get a plain grid instead,
 * chosen purely in CSS so nothing flashes before hydration.
 */
export function CatalogShowcase() {
  const t = useTranslations("catalog");
  const sectionRef = useRef<HTMLElement>(null);

  // useGSAP runs in a layout effect, so its cleanup reverts the pin *before*
  // React detaches the DOM. With a plain useEffect the cleanup is deferred and
  // React tries to remove a section that ScrollTrigger has re-parented into its
  // pin spacer, throwing "removeChild: node is not a child of this node".
  useGSAP(
    () => {
      const gsap = ensureGsap();
      const section = sectionRef.current;
      if (!section) return;

      const media = gsap.matchMedia();

      media.add(PINNED_QUERY, () => {
        const panels = gsap.utils.toArray<HTMLElement>("[data-panel]", section);
        const visuals = gsap.utils.toArray<HTMLElement>("[data-visual]", section);
        const ticks = gsap.utils.toArray<HTMLElement>("[data-tick]", section);

        gsap.set(panels.slice(1), { autoAlpha: 0, y: 40 });
        gsap.set(visuals.slice(1), { autoAlpha: 0, scale: 0.92 });

        /** Highlights the rail tick for the category currently on screen. */
        function markActive(index: number) {
          ticks.forEach((tick, i) => {
            tick.dataset.active = i === index ? "true" : "false";
          });
        }

        markActive(0);

        const timeline = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: "top top",
            // Roughly one viewport of scroll per additional category. This must
            // be an absolute distance: a percentage is measured against the
            // trigger, whose height grows with the pin spacer on every refresh,
            // compounding the scroll range each time.
            end: () =>
              `+=${Math.round((CATALOG.length - 1) * window.innerHeight * 0.9)}`,
            pin: true,
            scrub: 0.5,
            snap: {
              snapTo: 1 / (CATALOG.length - 1),
              duration: 0.25,
              ease: EASE.inOut,
            },
            // Updated straight on the DOM rather than through React state, which
            // would re-render the whole section on every scroll frame.
            onUpdate: (self) =>
              markActive(Math.round(self.progress * (CATALOG.length - 1))),
          },
        });

        CATALOG.forEach((_, index) => {
          if (index === 0) return;
          const position = index - 1;
          timeline
            .to(
              panels[index - 1],
              { autoAlpha: 0, y: -40, duration: DURATION.medium },
              position,
            )
            .to(
              visuals[index - 1],
              { autoAlpha: 0, scale: 1.06, duration: DURATION.medium },
              position,
            )
            .to(
              panels[index],
              { autoAlpha: 1, y: 0, duration: DURATION.medium },
              position + 0.25,
            )
            .to(
              visuals[index],
              { autoAlpha: 1, scale: 1, duration: DURATION.medium },
              position + 0.25,
            );
        });
      });

      return () => media.revert();
    },
    { scope: sectionRef },
  );

  return (
    <section
      id="catalog"
      ref={sectionRef}
      className="relative overflow-hidden border-y border-line bg-surface-sunken"
    >
      <div
        aria-hidden="true"
        className="glow-brand pointer-events-none absolute -right-32 top-0 size-[36rem] rounded-full"
      />

      {/*
       * The pinned layout is height-bound: `h-dvh` rather than `min-h-dvh`, with
       * the grid taking the leftover space. With a minimum height the content
       * could grow past the viewport, and since the section is pinned the
       * overflow was simply cut off — clipping the product render.
       */}
      {/*
       * The extra top padding clears the fixed header: once pinned, the section
       * sits at the viewport top and `main`'s offset no longer protects it.
       */}
      <div className="mx-auto flex w-full max-w-[90rem] flex-col px-5 py-20 sm:px-8 lg:h-dvh lg:justify-center lg:pt-28 lg:pb-12">
        <SectionHeading
          eyebrow={t("eyebrow")}
          title={t("title")}
          lead={t("lead")}
          align="left"
          className="max-w-3xl lg:shrink-0"
        />

        {/* Pinned presentation: one category at a time, driven by scroll. */}
        <div className="showcase-pinned mt-8 min-h-0 flex-1 grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] items-center gap-12 xl:gap-16">
          <div className="relative h-full min-h-[20rem]">
            {CATALOG.map((category, index) => (
              <div
                key={category.slug}
                data-panel
                className="absolute inset-0 flex flex-col justify-center gap-5"
              >
                <p className="font-display text-sm font-semibold tracking-[0.2em] text-brand-400">
                  {String(index + 1).padStart(2, "0")} /{" "}
                  {String(CATALOG.length).padStart(2, "0")}
                </p>
                <h3 className="text-3xl xl:text-4xl">
                  {t(`categories.${category.slug}.name`)}
                </h3>
                <p className="text-sm font-semibold tracking-wide text-content-subtle">
                  {t(`categories.${category.slug}.short`)} ·{" "}
                  {t(`categories.${category.slug}.tagline`)}
                </p>
                <p className="max-w-xl text-base leading-relaxed text-content-muted">
                  {t(`categories.${category.slug}.description`)}
                </p>
                <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-content-subtle">
                  {category.highlights.map((highlight) => (
                    <li key={highlight.key} className="flex items-center gap-2">
                      <Icon
                        name={highlight.icon}
                        className="size-4 text-brand-400"
                      />
                      {t(
                        `categories.${category.slug}.highlights.${highlight.key}`,
                      )}
                    </li>
                  ))}
                </ul>
                <div>
                  <ButtonLink href={`/catalog/${category.slug}`} size="lg">
                    {t("viewCategory")}
                    <Icon name="arrow" className="size-4" />
                  </ButtonLink>
                </div>
              </div>
            ))}
          </div>

          <div className="relative h-full min-h-0">
            {CATALOG.map((category) => (
              <div key={category.slug} data-visual className="absolute inset-0">
                <ProductImage
                  src={category.image}
                  alt={t(`categories.${category.slug}.name`)}
                  ratio="fill"
                  sizes="50vw"
                  glow
                  imageClassName="drop-shadow-[0_28px_56px_rgb(0_0_0/0.4)]"
                />
              </div>
            ))}

            <div className="absolute -right-2 top-1/2 hidden -translate-y-1/2 flex-col gap-2 xl:flex">
              {CATALOG.map((category) => (
                <span
                  key={category.slug}
                  data-tick
                  data-active="false"
                  className="block h-4 w-0.5 rounded-full bg-line-strong transition-all duration-300 data-[active=true]:h-10 data-[active=true]:bg-brand-400"
                />
              ))}
            </div>
          </div>
        </div>

        {/* Static grid: mobile, tablet, short and reduced-motion viewports. */}
        <div className="showcase-static mt-12 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {CATALOG.map((category) => (
            <Link
              key={category.slug}
              href={`/catalog/${category.slug}`}
              className="surface-card group flex flex-col gap-4 p-6 transition-colors duration-300 hover:border-brand-400/60"
            >
              <ProductImage
                src={category.image}
                sizes="(max-width: 640px) 90vw, 45vw"
                glow
                className="overflow-hidden rounded-lg bg-surface-sunken"
                imageClassName="transition-transform duration-500 ease-[var(--ease-out-brand)] group-hover:scale-105"
              />
              <div className="flex flex-col gap-2">
                <h3 className="text-lg">
                  {t(`categories.${category.slug}.name`)}
                </h3>
                <p className="text-xs font-semibold tracking-wide text-brand-400">
                  {t(`categories.${category.slug}.short`)}
                </p>
                <p className="text-sm leading-relaxed text-content-muted">
                  {t(`categories.${category.slug}.tagline`)}
                </p>
              </div>
              <span className="mt-auto inline-flex items-center gap-2 pt-2 font-display text-sm font-semibold text-content transition-colors group-hover:text-brand-400">
                {t("viewCategory")}
                <Icon name="arrow" className="size-4" />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
