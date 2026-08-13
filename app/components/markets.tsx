"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { MARKETS } from "../lib/data";
import { ICONS } from "../lib/icons";
import { Overline } from "./ui";
import { useReveal } from "../lib/use-reveal";

export default function Markets({
  className = "bg-white py-24 lg:py-32",
}: {
  className?: string;
}) {
  const sectionRef = useReveal<HTMLElement>({ stagger: 0.1 });

  return (
    <section ref={sectionRef} className={className}>
      <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
        <div data-reveal>
          <Overline>Markets</Overline>
          <h2 className="display mt-4 text-3xl text-ink sm:text-4xl lg:text-5xl">
            From our freezer to every industry
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-px overflow-hidden rounded-3xl border border-ink/5 bg-fresh/15 sm:grid-cols-2 lg:grid-cols-4">
          {MARKETS.map((m) => {
            const Icon = ICONS[m.icon];
            return (
              <div key={m.title} data-reveal className="bg-white p-8">
                <Icon className="size-5 text-fresh" />
                <h3 className="mt-6 text-lg font-semibold tracking-[-0.02em] text-ink">
                  {m.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink/50">
                  {m.copy}
                </p>
                <Link
                  href="/contact"
                  className="mt-6 inline-flex items-center gap-2 text-xs font-medium text-ink transition-colors hover:text-fresh"
                >
                  Talk to us
                  <ArrowRight className="size-3.5" />
                </Link>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
