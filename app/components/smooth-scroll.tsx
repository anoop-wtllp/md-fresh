"use client";

import { useEffect, type ReactNode } from "react";
import { ScrollSmoother, gsap } from "../lib/use-reveal";

/**
 * Wraps the page in GSAP ScrollSmoother. The fixed navbar deliberately lives
 * OUTSIDE this wrapper — ScrollSmoother transforms its content, which would
 * drag any position:fixed child along with it.
 *
 * `effects: true` enables the data-speed / data-lag attributes used for
 * parallax on hero and section artwork.
 */
export default function SmoothScroll({ children }: { children: ReactNode }) {
  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const smoother = ScrollSmoother.create({
        wrapper: "#smooth-wrapper",
        content: "#smooth-content",
        smooth: 1.1,
        smoothTouch: 0, // native scrolling on touch — smoothing there feels laggy
        effects: true,
        normalizeScroll: false,
      });
      return () => smoother.kill();
    });

    return () => mm.revert();
  }, []);

  return (
    <div id="smooth-wrapper">
      <div id="smooth-content" className="flex min-h-screen flex-col">
        {children}
      </div>
    </div>
  );
}
