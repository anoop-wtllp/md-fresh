"use client";

import { useEffect, type RefObject } from "react";
import { gsap } from "./use-reveal";

/**
 * Mouse-driven 3D tilt. Pass the ref of a container; every `[data-tilt]`
 * descendant leans toward the cursor on a shared perspective.
 *
 * IMPORTANT: `[data-tilt]` must never be the same node as `[data-reveal]`.
 * The reveal animation writes rotateX on entry, and two systems writing the
 * same transform channel fight each other. Put the tilt on an inner wrapper.
 */
export function useTilt(
  ref: RefObject<HTMLElement | null>,
  { max = 7, scale = 1.015 }: { max?: number; scale?: number } = {}
) {
  useEffect(() => {
    const root = ref.current;
    if (!root) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      // Pointer tilt only makes sense with a real pointer.
      mm.add("(hover: hover) and (prefers-reduced-motion: no-preference)", () => {
        const els = gsap.utils.toArray<HTMLElement>("[data-tilt]", root);
        const teardown: (() => void)[] = [];

        els.forEach((el) => {
          gsap.set(el, {
            transformPerspective: 900,
            transformStyle: "preserve-3d",
          });

          const cfg = { duration: 0.6, ease: "power3.out" };
          const rx = gsap.quickTo(el, "rotateX", cfg);
          const ry = gsap.quickTo(el, "rotateY", cfg);
          const sc = gsap.quickTo(el, "scale", cfg);

          const onMove = (e: PointerEvent) => {
            const r = el.getBoundingClientRect();
            const px = (e.clientX - r.left) / r.width - 0.5;
            const py = (e.clientY - r.top) / r.height - 0.5;
            rx(-py * max * 2);
            ry(px * max * 2);
            sc(scale);
          };
          const onLeave = () => {
            rx(0);
            ry(0);
            sc(1);
          };

          el.addEventListener("pointermove", onMove);
          el.addEventListener("pointerleave", onLeave);
          teardown.push(() => {
            el.removeEventListener("pointermove", onMove);
            el.removeEventListener("pointerleave", onLeave);
          });
        });

        return () => teardown.forEach((fn) => fn());
      });

      return () => mm.revert();
    }, root);

    return () => ctx.revert();
  }, [ref, max, scale]);
}
