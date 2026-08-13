"use client";

import Image from "next/image";
import { QUALITY_CHECKS } from "../lib/data";
import { Overline } from "./ui";
import { useReveal } from "../lib/use-reveal";

export default function Quality() {
  const sectionRef = useReveal<HTMLElement>({ stagger: 0.1 });

  return (
    <section ref={sectionRef} className="bg-frost py-24 lg:py-32">
      <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-14 px-6 lg:grid-cols-[1fr_1.1fr] lg:gap-20 lg:px-10">
        <div>
          <div data-reveal>
            <Overline>Quality Control</Overline>
            <h2 className="display mt-5 text-4xl text-ink sm:text-5xl">
              Four points where product can be rejected
            </h2>
            <p className="mt-5 max-w-md text-base leading-relaxed text-ink/55">
              Our in-house food technologists check against a written
              specification at every stage — not just at the end, when the only
              options left are to ship it or scrap it.
            </p>
          </div>

          <div
            data-reveal
            className="relative mt-10 aspect-[4/3] overflow-hidden rounded-[2.5rem] bg-white shadow-sm"
          >
            <Image
              src="/images/prod-qclab.jpg"
              alt="Food testing laboratory bench"
              fill
              sizes="(max-width: 1023px) calc(100vw - 3rem), (max-width: 1400px) 45vw, 620px"
              className="object-cover"
            />
          </div>
        </div>

        <ol className="space-y-4">
          {QUALITY_CHECKS.map((c, i) => (
            <li
              key={c.stage}
              data-reveal
              className="relative overflow-hidden rounded-3xl border border-ink/5 bg-white p-8"
            >
              <span className="display pointer-events-none absolute -top-5 right-4 text-[6rem] leading-none text-fresh/8">
                {String(i + 1).padStart(2, "0")}
              </span>
              <p className="overline text-berry">{c.stage}</p>
              <p className="mt-4 max-w-lg text-base leading-relaxed text-ink/60">
                {c.copy}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
