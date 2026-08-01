"use client";

import { useEffect, useRef, type RefObject } from "react";

import { ensureGsap, revealOnScroll } from "@/lib/motion";

type UseRevealOptions = {
  stagger?: number;
  y?: number;
  /** CSS selector for the elements to reveal within the section. */
  selector?: string;
};

/**
 * Reveals a section's children as it scrolls into view.
 *
 * Wraps the GSAP context lifecycle so each section only has to attach the
 * returned ref and mark its children with `data-reveal`.
 *
 * @returns A ref to attach to the section element.
 *
 * @example
 * const sectionRef = useReveal<HTMLElement>();
 * return <section ref={sectionRef}><h2 data-reveal>…</h2></section>;
 */
export function useReveal<T extends HTMLElement>({
  stagger = 0.08,
  y = 32,
  selector = "[data-reveal]",
}: UseRevealOptions = {}): RefObject<T | null> {
  const ref = useRef<T>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const gsap = ensureGsap();
    const context = gsap.context(() => {
      const targets = element.querySelectorAll(selector);
      if (targets.length) {
        revealOnScroll(targets, element, { stagger, y });
      }
    }, element);

    return () => context.revert();
  }, [stagger, y, selector]);

  return ref;
}
