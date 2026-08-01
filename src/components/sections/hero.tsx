"use client";

import { useTranslations } from "next-intl";
import Image from "next/image";
import { useEffect, useRef } from "react";

import { ButtonLink } from "@/components/ui/button";
import {
  DURATION,
  EASE,
  ensureGsap,
  prefersReducedMotion,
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
  const sectionRef = useRef<HTMLElement>(null);
  const backdropRef = useRef<HTMLDivElement>(null);
  const unitRef = useRef<HTMLDivElement>(null);
  const copyRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const gsap = ensureGsap();
    const reduced = prefersReducedMotion();
    const copyItems = copyRef.current?.querySelectorAll("[data-hero-item]");

    const context = gsap.context(() => {
      if (reduced) {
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
      parallax
        .to(backdropRef.current, { yPercent: 16, scale: 1.08, ease: "none" }, 0)
        .to(unitRef.current, { yPercent: -12, ease: "none" }, 0)
        .to(copyRef.current, { yPercent: -28, opacity: 0.25, ease: "none" }, 0);
    }, section);

    return () => context.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative isolate flex min-h-[calc(100dvh-4.5rem)] items-center overflow-hidden"
    >
      <div ref={backdropRef} className="absolute inset-0 -z-20">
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

      <div className="mx-auto grid w-full max-w-[90rem] items-center gap-10 px-5 py-20 sm:px-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-6">
        <div ref={copyRef} className="flex max-w-2xl flex-col gap-7">
          <span className="eyebrow" data-hero-item>
            <span aria-hidden="true" className="h-px w-8 bg-brand-400" />
            {t("eyebrow")}
          </span>

          <h1
            className="text-[2.1rem] leading-[1.06] sm:text-[2.75rem] lg:text-5xl xl:text-[3.6rem]"
            data-hero-item
          >
            {t.rich("title", {
              accent: (chunks) => (
                <span className="text-gradient-brand">{chunks}</span>
              ),
            })}
          </h1>

          <p
            className="max-w-xl text-base leading-relaxed text-content-muted sm:text-lg"
            data-hero-item
          >
            {t("subtitle")}
          </p>

          <div className="flex flex-wrap gap-3" data-hero-item>
            <ButtonLink href="/#catalog" size="lg">
              {t("primaryCta")}
            </ButtonLink>
            <ButtonLink href="/#contact" size="lg" variant="secondary">
              {t("secondaryCta")}
            </ButtonLink>
          </div>

          <ul
            className="flex flex-wrap gap-x-6 gap-y-3 pt-2 text-sm text-content-subtle"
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

        <div ref={unitRef} className="relative mx-auto w-full max-w-2xl">
          <div
            aria-hidden="true"
            className="glow-brand absolute inset-x-6 top-1/4 -z-10 aspect-square rounded-full"
          />
          <Image
            src="/images/hero-unit.webp"
            alt="YECO CLIMATE"
            width={1021}
            height={765}
            priority
            sizes="(max-width: 1024px) 90vw, 45vw"
            className="h-auto w-full drop-shadow-[0_32px_64px_rgb(0_0_0/0.45)]"
          />
        </div>
      </div>
    </section>
  );
}
