"use client";

import Image from "next/image";
import { FEATURES, VEGETABLES } from "../lib/data";
import { ICONS } from "../lib/icons";
import { Overline } from "./ui";
import { useReveal } from "../lib/use-reveal";
import { useTilt } from "../lib/use-tilt";

export default function Features({
  showHeader = true,
  className = "bg-white py-24 lg:py-32",
}: {
  showHeader?: boolean;
  className?: string;
}) {
  const sectionRef = useReveal<HTMLElement>({ stagger: 0.1 });
  useTilt(sectionRef, { max: 5 });

  return (
    <section ref={sectionRef} className={className}>
      <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
        {showHeader ? (
          <div className="flex flex-wrap items-end justify-between gap-10">
            <div className="max-w-2xl">
              <div data-reveal>
                <Overline>Why Partners Choose Us</Overline>
              </div>
              <h2
                data-reveal
                className="display mt-5 text-4xl text-ink sm:text-5xl lg:text-6xl"
              >
                Why partners choose
                <br className="hidden sm:block" /> M.D. Fresh Veg
              </h2>
            </div>

            <div data-reveal className="flex items-center gap-4">
              <div className="flex -space-x-3">
                {VEGETABLES.slice(0, 4).map((p) => (
                  <span
                    key={p.id}
                    className="relative size-11 overflow-hidden rounded-full ring-3 ring-white"
                  >
                    <Image
                      src={p.image}
                      alt=""
                      fill
                      sizes="44px"
                      className="object-cover"
                    />
                  </span>
                ))}
              </div>
              <p className="max-w-[15rem] text-sm text-ink/50">
                Trusted across HORECA, food processors, retail &amp; exports
              </p>
            </div>
          </div>
        ) : null}

        <div
          className={`grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 ${
            showHeader ? "mt-16" : ""
          }`}
        >
          {FEATURES.map((f, i) => {
            const Icon = ICONS[f.icon];
            return (
              <article
                key={f.n}
                data-reveal
                className={i % 3 === 1 ? "lg:translate-y-10" : ""}
              >
                {/* tilt target is nested so it never shares a transform
                    channel with the reveal animation on the <article> */}
                <div
                  data-tilt
                  className="relative h-full overflow-hidden rounded-3xl border border-ink/5 bg-frost p-8 transition-shadow hover:shadow-xl hover:shadow-fresh/10"
                >
                  <span className="display pointer-events-none absolute -top-6 right-3 text-[7rem] leading-none text-ink/5">
                    {f.n}
                  </span>
                  <span className="flex size-12 items-center justify-center rounded-full bg-white text-fresh shadow-sm">
                    <Icon className="size-5" />
                  </span>
                  <h3 className="display mt-7 text-2xl text-ink">{f.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-ink/55">
                    {f.copy}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
