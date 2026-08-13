"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Boxes } from "lucide-react";
import { PACKAGING } from "../lib/data";
import { Overline } from "./ui";
import { useReveal } from "../lib/use-reveal";

export default function Packaging() {
  const sectionRef = useReveal<HTMLElement>({ stagger: 0.1 });

  return (
    <section ref={sectionRef} className="bg-white py-24 lg:py-32">
      <div className="mx-auto grid max-w-[1400px] grid-cols-1 items-center gap-14 px-6 lg:grid-cols-[1fr_1.1fr] lg:gap-20 lg:px-10">
        <div
          data-reveal
          className="relative aspect-[4/3] overflow-hidden rounded-[2.5rem] bg-frost shadow-sm"
        >
          <Image
            src="/images/prod-packaging.jpg"
            alt="Vacuum-sealed frozen food packaging formats"
            fill
            sizes="(max-width: 1023px) calc(100vw - 3rem), (max-width: 1400px) 45vw, 620px"
            className="object-cover"
          />
        </div>

        <div>
          <div data-reveal>
            <Overline>Packaging</Overline>
            <h2 className="display mt-5 text-4xl text-ink sm:text-5xl">
              Packed the way you sell it
            </h2>
            <p className="mt-5 max-w-lg text-base leading-relaxed text-ink/55">
              The same free-flowing product goes into a 500 g retail pouch or a
              10 kg bulk carton. What changes is the format, the artwork and the
              documentation that travels with it.
            </p>
          </div>

          <ul className="mt-10 space-y-4">
            {PACKAGING.map((p) => (
              <li
                key={p.title}
                data-reveal
                className="flex items-start gap-5 rounded-3xl border border-ink/5 bg-frost p-6"
              >
                <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-white text-fresh shadow-sm">
                  <Boxes className="size-5" />
                </span>
                <div>
                  <div className="flex flex-wrap items-baseline gap-3">
                    <h3 className="text-lg font-semibold tracking-[-0.02em] text-ink">
                      {p.title}
                    </h3>
                    <span className="tabular rounded-full bg-white px-3 py-1 text-xs text-ink/50">
                      {p.size}
                    </span>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-ink/55">
                    {p.copy}
                  </p>
                </div>
              </li>
            ))}
          </ul>

          <Link
            data-reveal
            href="/contact"
            className="group mt-8 inline-flex items-center gap-3 rounded-full bg-fresh px-7 py-4 text-sm font-medium text-white shadow-xl shadow-fresh/20 transition-transform hover:-translate-y-0.5"
          >
            Discuss private label
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  );
}
