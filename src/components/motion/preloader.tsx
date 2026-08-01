"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";

import { LogoMark } from "@/components/ui/logo-mark";
import { DURATION, EASE, ensureGsap, prefersReducedMotion } from "@/lib/motion";

const SESSION_KEY = "yeco-intro-played";

/**
 * Whether the intro should play, decided once per page load.
 *
 * `useSyncExternalStore` calls its snapshot during render and requires a stable
 * value, so the answer is cached on first call rather than re-read from storage.
 */
let shouldPlay: boolean | null = null;

function getShouldPlay(): boolean {
  if (shouldPlay === null) {
    if (prefersReducedMotion()) {
      shouldPlay = false;
    } else {
      try {
        shouldPlay = sessionStorage.getItem(SESSION_KEY) === null;
      } catch {
        // Storage blocked — play it rather than failing.
        shouldPlay = true;
      }
    }
  }
  return shouldPlay;
}

/** The decision never changes within a page load, so there is nothing to observe. */
function subscribe(): () => void {
  return () => {};
}

/**
 * Brand intro shown on the first visit of a browsing session.
 *
 * The mark scales up behind a sweeping brand glow, then the overlay lifts away.
 * It plays once per session and never with reduced motion, so returning to the
 * page mid-session is not slowed down by it.
 */
export function Preloader() {
  const play = useSyncExternalStore(subscribe, getShouldPlay, () => false);
  const [finished, setFinished] = useState(false);
  const overlayRef = useRef<HTMLDivElement>(null);
  const markRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!play || finished) return;

    try {
      sessionStorage.setItem(SESSION_KEY, "1");
    } catch {
      // Nothing to persist to; the intro simply plays again next navigation.
    }

    const gsap = ensureGsap();
    document.body.style.overflow = "hidden";

    const timeline = gsap.timeline({
      onComplete: () => {
        document.body.style.overflow = "";
        setFinished(true);
      },
    });

    timeline
      .fromTo(
        markRef.current,
        { opacity: 0, scale: 0.86, filter: "blur(8px)" },
        {
          opacity: 1,
          scale: 1,
          filter: "blur(0px)",
          duration: DURATION.long,
          ease: EASE.expo,
        },
      )
      .fromTo(
        glowRef.current,
        { opacity: 0, scale: 0.4 },
        { opacity: 1, scale: 1.6, duration: DURATION.cinematic, ease: EASE.out },
        "<",
      )
      .to(markRef.current, {
        opacity: 0,
        scale: 1.08,
        duration: DURATION.medium,
        ease: EASE.inOut,
      })
      .to(
        overlayRef.current,
        { yPercent: -100, duration: DURATION.long, ease: "power4.inOut" },
        "-=0.2",
      );

    return () => {
      timeline.kill();
      document.body.style.overflow = "";
    };
  }, [play, finished]);

  if (!play || finished) return null;

  return (
    <div
      ref={overlayRef}
      aria-hidden="true"
      className="fixed inset-0 z-[100] grid place-items-center bg-surface-sunken"
    >
      <div
        ref={glowRef}
        className="glow-brand pointer-events-none absolute size-[36rem] max-w-[90vw] rounded-full"
      />
      <div ref={markRef} className="relative text-content">
        <LogoMark width={220} />
      </div>
    </div>
  );
}
