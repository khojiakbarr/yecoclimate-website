"use client";

import { useEffect, useRef } from "react";

import { LogoMark } from "@/components/ui/logo-mark";
import { DURATION, EASE, ensureGsap } from "@/lib/motion";

const SESSION_KEY = "yeco-intro-played";

/**
 * Decides whether the intro plays, before the first paint.
 *
 * The overlay is server-rendered so it covers the page from the very first
 * frame. This script runs in `<head>` and writes `data-intro` on `<html>`; CSS
 * hides the overlay outright when the value is `done`, which is what keeps a
 * returning visitor from seeing it flash. Deciding this in React instead would
 * mean the server rendering nothing, the page painting, and the overlay only
 * appearing after hydration — content, then intro, then content again.
 */
export const INTRO_INIT_SCRIPT = `(function(){var d=document.documentElement;try{var s=sessionStorage.getItem("${SESSION_KEY}")!==null,m=window.matchMedia("(prefers-reduced-motion: reduce)").matches;if(s||m){d.dataset.intro="done";}else{d.dataset.intro="playing";sessionStorage.setItem("${SESSION_KEY}","1");}}catch(e){d.dataset.intro="playing";}})();`;

/**
 * Brand intro shown on the first visit of a browsing session.
 *
 * The mark scales up behind a sweeping brand glow, then the overlay lifts away.
 * It plays once per session and never with reduced motion, so returning to the
 * page mid-session is not slowed down by it.
 *
 * Whether it plays is settled by {@link INTRO_INIT_SCRIPT} before paint; this
 * component only runs the animation and then removes itself.
 */
export function Preloader() {
  const overlayRef = useRef<HTMLDivElement>(null);
  const markRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = document.documentElement;

    // Already played this session, or reduced motion. `data-intro` drives the
    // overlay's visibility in CSS, so there is nothing to unmount — it is
    // already hidden, and leaving the markup avoids a second render.
    if (root.dataset.intro !== "playing") return;

    const gsap = ensureGsap();
    const timeline = gsap.timeline({
      // Flipping the attribute hides the overlay and restores body scrolling.
      onComplete: () => {
        root.dataset.intro = "done";
      },
    });

    timeline
      .to(markRef.current, {
        opacity: 1,
        scale: 1,
        filter: "blur(0px)",
        duration: DURATION.long,
        ease: EASE.expo,
      })
      .to(
        glowRef.current,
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
      root.dataset.intro = "done";
    };
  }, []);

  return (
    <div ref={overlayRef} aria-hidden="true" className="intro-overlay">
      <div ref={glowRef} className="intro-glow glow-brand" />
      <div ref={markRef} className="intro-mark">
        <LogoMark width={220} />
      </div>
    </div>
  );
}
