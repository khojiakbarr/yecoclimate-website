"use client";

import { useEffect } from "react";

import { scrollToElement } from "@/lib/motion";

/**
 * Animates in-page anchor navigation.
 *
 * ScrollTrigger sets `scroll-behavior: auto` on the document, because native
 * smooth scrolling desynchronises its pin and scrub calculations. Anchor jumps
 * would therefore be instant, so they are intercepted here and animated with
 * GSAP, which shares ScrollTrigger's ticker.
 *
 * Handled at the document level rather than per link, so header, footer and
 * in-copy links all behave the same without threading a handler through them.
 */
export function SmoothAnchors() {
  useEffect(() => {
    /** Resolves the element an anchor points at, if it is on this page. */
    function targetFor(anchor: HTMLAnchorElement): Element | null {
      if (anchor.target && anchor.target !== "_self") return null;

      const url = new URL(anchor.href, window.location.href);
      if (url.origin !== window.location.origin) return null;
      if (url.pathname !== window.location.pathname) return null;
      if (!url.hash || url.hash === "#") return null;

      return document.querySelector(url.hash);
    }

    function onClick(event: MouseEvent) {
      // Leave modified clicks alone — they open tabs or windows.
      if (event.button !== 0) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
        return;
      }

      const anchor = (event.target as Element | null)?.closest("a");
      if (!anchor) return;

      const target = targetFor(anchor as HTMLAnchorElement);
      if (!target) return;

      // Stop the event before it reaches Next's Link handler, which would
      // otherwise route to the hash itself and land there instantly.
      event.preventDefault();
      event.stopPropagation();
      scrollToElement(target);

      // Keep the URL in step so the position is shareable and Back works.
      const hash = new URL((anchor as HTMLAnchorElement).href).hash;
      if (hash !== window.location.hash) {
        window.history.pushState(null, "", hash);
      }
    }

    // Capture phase: Next's Link attaches its handler to the anchor itself, so
    // the listener has to run before the event reaches it.
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);

  // A hash present on first load lands before the sections have laid out, so
  // scroll again once they have.
  useEffect(() => {
    if (!window.location.hash) return;

    const target = document.querySelector(window.location.hash);
    if (!target) return;

    const timer = window.setTimeout(() => scrollToElement(target), 250);
    return () => window.clearTimeout(timer);
  }, []);

  return null;
}
