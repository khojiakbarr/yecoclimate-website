"use client";

import { useGSAP } from "@gsap/react";
import { useRef, type RefObject } from "react";

import { revealOnScroll } from "@/lib/motion";

type UseRevealOptions = {
  stagger?: number;
  y?: number;
  /** CSS selector for the elements to reveal within the section. */
  selector?: string;
};

/**
 * Reveals a section's children as it scrolls into view.
 *
 * Built on `useGSAP`, which runs in a layout effect — its cleanup reverts the
 * ScrollTriggers before React detaches the DOM, which a plain `useEffect` cannot
 * guarantee.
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

  useGSAP(
    () => {
      const element = ref.current;
      if (!element) return;

      const targets = element.querySelectorAll(selector);
      if (targets.length) {
        revealOnScroll(targets, element, { stagger, y });
      }
    },
    { scope: ref, dependencies: [stagger, y, selector] },
  );

  return ref;
}
