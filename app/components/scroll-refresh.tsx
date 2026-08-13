"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { ScrollSmoother, ScrollTrigger } from "../lib/use-reveal";

/**
 * Client-side route transitions swap the whole page under a persistent layout,
 * so every ScrollTrigger measured against the old document height is stale.
 * Jump the smoother to the top instantly, then recalculate once the new page
 * has painted (and again after images have settled).
 */
export default function ScrollRefresh() {
  const pathname = usePathname();

  useEffect(() => {
    ScrollSmoother.get()?.scrollTo(0, false);

    const frame = requestAnimationFrame(() => ScrollTrigger.refresh());
    const settle = setTimeout(() => ScrollTrigger.refresh(), 400);
    return () => {
      cancelAnimationFrame(frame);
      clearTimeout(settle);
    };
  }, [pathname]);

  return null;
}
