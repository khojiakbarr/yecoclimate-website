"use client";

import { gsap } from "gsap";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * Motion primitives shared by every animated section.
 *
 * GSAP + ScrollTrigger only — no scroll smoother, per the project brief. Timings
 * come from a fixed duration scale so animations feel like one system.
 */

let registered = false;

/** Registers GSAP plugins once, on the client. */
export function ensureGsap(): typeof gsap {
  if (!registered && typeof window !== "undefined") {
    gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);
    // A mobile browser hiding or showing its address bar fires a resize. Left
    // alone, every one of those refreshes the triggers and re-measures the
    // page, which reads as the layout twitching while you scroll.
    ScrollTrigger.config({ ignoreMobileResize: true });
    registered = true;
  }
  return gsap;
}

/**
 * Re-measures every ScrollTrigger on the next frame.
 *
 * Switching locale re-renders the page in place; triggers built during that
 * render can capture positions from the outgoing layout and end up anchored to
 * the wrong scroll offset. Waiting a frame lets the new layout settle first.
 */
export function refreshScrollTriggers(): void {
  requestAnimationFrame(() => ScrollTrigger.refresh());
}

/** Offset anchor targets by the fixed header's height. */
export const HEADER_OFFSET = 96;

/**
 * Scrolls to an element with an eased animation.
 *
 * ScrollTrigger forces `scroll-behavior: auto` on the document — native smooth
 * scrolling breaks its pin and scrub maths — so in-page navigation is animated
 * here instead, through GSAP, which stays in step with the triggers.
 *
 * @param target - Element to bring into view.
 */
export function scrollToElement(target: Element): void {
  const gsapInstance = ensureGsap();

  if (prefersReducedMotion()) {
    target.scrollIntoView();
    window.scrollBy(0, -HEADER_OFFSET);
    return;
  }

  gsapInstance.to(window, {
    duration: DURATION.long,
    ease: EASE.inOut,
    scrollTo: { y: target, offsetY: HEADER_OFFSET, autoKill: true },
  });
}

export const DURATION = {
  micro: 0.15,
  short: 0.3,
  medium: 0.5,
  long: 0.8,
  cinematic: 1.2,
} as const;

export const EASE = {
  out: "power3.out",
  inOut: "power2.inOut",
  expo: "expo.out",
} as const;

/** True when the visitor asked the OS to minimise animation. */
export function prefersReducedMotion(): boolean {
  return (
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

type RevealOptions = {
  /** Stagger between children, in seconds. */
  stagger?: number;
  /** Vertical offset the elements travel, in pixels. */
  y?: number;
  delay?: number;
  /** ScrollTrigger start position. */
  start?: string;
};

/**
 * Fades and lifts elements into view as their container is scrolled to.
 *
 * With reduced motion the elements are placed in their final state immediately,
 * so content is never hidden from a visitor who opted out of animation.
 *
 * @param targets - Elements to reveal.
 * @param trigger - Element whose scroll position drives the reveal.
 * @returns The created tween, or null when motion is reduced.
 *
 * @example
 * revealOnScroll(section.querySelectorAll("[data-reveal]"), section);
 */
export function revealOnScroll(
  targets: gsap.TweenTarget,
  trigger: Element,
  { stagger = 0.08, y = 32, delay = 0, start = "top 82%" }: RevealOptions = {},
): gsap.core.Tween | null {
  const g = ensureGsap();

  if (prefersReducedMotion()) {
    g.set(targets, { opacity: 1, y: 0 });
    return null;
  }

  return g.fromTo(
    targets,
    { opacity: 0, y },
    {
      opacity: 1,
      y: 0,
      duration: DURATION.long,
      ease: EASE.out,
      stagger,
      delay,
      scrollTrigger: { trigger, start, once: true },
    },
  );
}

/**
 * Counts a number up as it scrolls into view.
 *
 * @param element - Element whose text content is replaced with the running value.
 * @param to - Final value.
 * @param format - Formats each intermediate value for display.
 */
export function countUp(
  element: Element,
  to: number,
  format: (value: number) => string,
): void {
  const g = ensureGsap();

  if (prefersReducedMotion()) {
    element.textContent = format(to);
    return;
  }

  const state = { value: 0 };
  g.to(state, {
    value: to,
    duration: DURATION.cinematic + 0.6,
    ease: EASE.out,
    onUpdate: () => {
      element.textContent = format(state.value);
    },
    scrollTrigger: { trigger: element, start: "top 88%", once: true },
  });
}
