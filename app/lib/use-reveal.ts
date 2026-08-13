"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ScrollSmoother } from "gsap/ScrollSmoother";
import { Flip } from "gsap/Flip";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, ScrollSmoother, Flip);
  // Mobile browsers resize the viewport when the URL bar hides; without this
  // every such resize refreshes triggers and makes pinned sections jump.
  ScrollTrigger.config({ ignoreMobileResize: true });
}

export { gsap, ScrollTrigger, ScrollSmoother, Flip };

/**
 * The signature motion of the site: children marked `data-reveal` stagger in,
 * fading up from y:50 while rotating out of a -40deg X-tilt on a 1000px
 * perspective. Attach the returned ref to the section wrapper.
 */
export function useReveal<T extends HTMLElement>(options?: {
  stagger?: number;
  start?: string;
}) {
  const ref = useRef<T>(null);
  const stagger = options?.stagger ?? 0.12;
  const start = options?.start ?? "top 78%";

  useEffect(() => {
    const root = ref.current;
    if (!root) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const targets = gsap.utils.toArray<HTMLElement>("[data-reveal]", root);
        if (!targets.length) return;

        gsap.from(targets, {
          opacity: 0,
          y: 50,
          rotateX: -40,
          transformPerspective: 1000,
          transformOrigin: "50% 100%",
          duration: 0.9,
          ease: "power3.out",
          stagger,
          scrollTrigger: {
            trigger: root,
            start,
            once: true,
          },
        });
      });

      return () => mm.revert();
    }, root);

    return () => ctx.revert();
  }, [stagger, start]);

  return ref;
}

/** Counts a number up when its section scrolls into view. */
export function useCountUp(
  ref: React.RefObject<HTMLElement | null>,
  to: number,
  suffix = ""
) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      const obj = { v: 0 };
      gsap.to(obj, {
        v: to,
        duration: 1.4,
        ease: "power2.out",
        onUpdate: () => {
          el.textContent = Math.round(obj.v).toString() + suffix;
        },
        scrollTrigger: { trigger: el, start: "top 90%", once: true },
      });
    }, el);

    return () => ctx.revert();
  }, [ref, to, suffix]);
}
