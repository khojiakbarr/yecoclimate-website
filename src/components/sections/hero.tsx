"use client";

import { useGSAP } from "@gsap/react";
import { useLocale, useTranslations } from "next-intl";
import Image from "next/image";
import { useRef } from "react";

import { ButtonLink } from "@/components/ui/button";
import {
  DURATION,
  EASE,
  ensureGsap,
  prefersReducedMotion,
  refreshScrollTriggers,
} from "@/lib/motion";

const BADGE_KEYS = ["eco", "efficiency", "quiet", "warranty"] as const;

/**
 * Landing hero.
 *
 * Three depth layers — forest backdrop, brand glow and the cut-out unit — drift
 * at different rates as the page scrolls, giving parallax without a scroll
 * smoother. On mount the copy and unit animate in on a single timeline.
 */
export function Hero() {
  const t = useTranslations("hero");
  const locale = useLocale();
  const sectionRef = useRef<HTMLElement>(null);
  const backdropRef = useRef<HTMLDivElement>(null);
  const unitRef = useRef<HTMLDivElement>(null);
  const copyRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const section = sectionRef.current;
      if (!section) return;

      const gsap = ensureGsap();
      const copyItems = copyRef.current?.querySelectorAll("[data-hero-item]");

      if (prefersReducedMotion()) {
        gsap.set([copyItems ?? [], unitRef.current], { opacity: 1, y: 0, x: 0 });
        return;
      }

      // Entrance. Delayed slightly so it reads after the preloader lifts.
      const intro = gsap.timeline({ delay: 0.15 });
      intro
        .fromTo(
          copyItems ?? [],
          { opacity: 0, y: 28 },
          {
            opacity: 1,
            y: 0,
            duration: DURATION.long,
            ease: EASE.out,
            stagger: 0.09,
          },
        )
        .fromTo(
          unitRef.current,
          { opacity: 0, x: 56, scale: 0.96 },
          {
            opacity: 1,
            x: 0,
            scale: 1,
            duration: DURATION.cinematic,
            ease: EASE.expo,
          },
          "-=0.7",
        );

      // Parallax: layers move at different rates against scroll progress.
      const parallax = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "bottom top",
          scrub: 0.6,
        },
      });
      // `fromTo`, not `to`: a `to` tween takes its start value from whatever the
      // element currently carries. Switching locale re-renders the page in
      // place and can leave a half-scrubbed transform behind, which a `to`
      // would then adopt as its resting state — so the backdrop stayed pushed
      // down even with the page scrolled to the top.
      parallax
        .fromTo(
          backdropRef.current,
          { yPercent: 0, scale: 1 },
          { yPercent: 10, scale: 1.08, ease: "none" },
          0,
        )
        .fromTo(
          unitRef.current,
          { yPercent: 0 },
          { yPercent: -12, ease: "none" },
          0,
        )
        .fromTo(
          copyRef.current,
          { yPercent: 0, opacity: 1 },
          { yPercent: -28, opacity: 0.25, ease: "none" },
          0,
        );

      refreshScrollTriggers();
    },
    { scope: sectionRef, dependencies: [locale], revertOnUpdate: true },
  );

  return (
    <section
      ref={sectionRef}
      // `svh`, not `dvh`: the dynamic unit tracks the mobile browser's address
      // bar sliding in and out, so anything sized against it resizes on every
      // scroll and drags the layout with it.
      className="relative isolate flex min-h-[calc(100svh-4.5rem)] items-center overflow-hidden"
    >
      {/*
       * Taller than the section it fills. The parallax drifts this layer
       * downwards, and with a flush `inset-0` that drift exposed bare
       * background along the top edge — off-screen while scrolling, but plainly
       * visible if the transform is still applied when the page is back at the
       * top.
       */}
      <div ref={backdropRef} className="absolute -inset-y-[22%] inset-x-0 -z-20">
        <Image
          src="/images/hero-forest.webp"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        {/* Keeps the headline readable over the bright forest in both themes. */}
        <div className="absolute inset-0 bg-gradient-to-r from-surface via-surface/85 to-surface/35" />
        <div className="absolute inset-0 bg-gradient-to-t from-surface via-transparent to-surface/60" />
      </div>

      <div
        aria-hidden="true"
        className="glow-brand absolute -left-40 top-1/3 -z-10 size-[38rem] rounded-full"
      />

      {/* Tightened on phones so the headline and the product both land above the
          fold; the desktop rhythm is restored from `lg` up. */}
      <div className="mx-auto grid w-full max-w-[90rem] items-center gap-6 px-5 py-10 sm:px-8 sm:py-16 lg:gap-6 lg:py-20 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)]">
        <div ref={copyRef} className="flex max-w-2xl flex-col gap-4 sm:gap-6 lg:gap-7">
          <span className="eyebrow" data-hero-item>
            <span aria-hidden="true" className="h-px w-8 bg-brand-400" />
            {t("eyebrow")}
          </span>

          <h1
            className="text-[1.75rem] leading-[1.08] sm:text-[2.5rem] lg:text-5xl xl:text-[3.6rem]"
            data-hero-item
          >
            {t.rich("title", {
              accent: (chunks) => (
                <span className="text-gradient-brand">{chunks}</span>
              ),
            })}
          </h1>

          <p
            className="max-w-xl text-sm leading-relaxed text-content-muted sm:text-base lg:text-lg"
            data-hero-item
          >
            {t("subtitle")}
          </p>

          {/* Two equal columns on phones so both calls to action share one row. */}
          <div
            className="grid grid-cols-2 gap-2.5 sm:flex sm:flex-wrap sm:gap-3"
            data-hero-item
          >
            <ButtonLink href="/#catalog" size="lg">
              {t("primaryCta")}
            </ButtonLink>
            <ButtonLink href="/#contact" size="lg" variant="secondary">
              {t("secondaryCta")}
            </ButtonLink>
          </div>

          <ul
            // Dropped on short screens to keep the product in view; the same
            // claims are repeated in the stats band immediately below.
            className="flex flex-wrap gap-x-5 gap-y-2 text-xs text-content-subtle [@media(max-height:700px)]:hidden sm:gap-x-6 sm:gap-y-3 sm:pt-2 sm:text-sm lg:flex"
            data-hero-item
          >
            {BADGE_KEYS.map((key) => (
              <li key={key} className="flex items-center gap-2">
                <span
                  aria-hidden="true"
                  className="size-1.5 rounded-full bg-brand-400"
                />
                {t(`badges.${key}`)}
              </li>
            ))}
          </ul>
        </div>

        {/* Capped against the viewport height too, so the product still fits
            beside the headline on short phones rather than running off. */}
        <div
          ref={unitRef}
          className="relative mx-auto max-h-[30svh] w-full max-w-[22rem] sm:max-h-[38svh] sm:max-w-lg lg:max-h-none lg:max-w-none"
        >
          <div
            aria-hidden="true"
            className="glow-brand absolute inset-x-6 top-1/4 -z-10 aspect-square rounded-full"
          />
          {/* The full product family, recomposed from the individual renders to
              match the catalogue's family shot — but on a transparent ground so
              it sits on the forest. Rebuilt by scripts in the design archive;
              the wide 1.95 aspect is why the column caps differ from a single
              product render. */}
          <Image
            src="/images/hero-family.webp"
            alt="YECO CLIMATE"
            width={1920}
            height={948}
            priority
            sizes="(max-width: 1024px) 90vw, 50vw"
            className="mx-auto max-h-[30svh] w-full object-contain drop-shadow-[0_32px_64px_rgb(0_0_0/0.45)] sm:max-h-[38svh] lg:max-h-none lg:h-auto"
          />
        </div>
      </div>
    </section>
  );
}
