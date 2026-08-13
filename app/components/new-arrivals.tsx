"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { NEW_ARRIVALS } from "../lib/data";
import { SectionHeading } from "./ui";
import { useReveal } from "../lib/use-reveal";
import { useTilt } from "../lib/use-tilt";

export default function NewArrivals() {
  const sectionRef = useReveal<HTMLElement>({ stagger: 0.1 });
  useTilt(sectionRef, { max: 8, scale: 1.02 });

  return (
    <section ref={sectionRef} className="bg-frost pb-24 lg:pb-32">
      <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
        <SectionHeading
          overline="Just Added"
          title="Frozen Fruits & Pastes"
          copy="Seasonal fruit and everyday kitchen pastes, frozen the day they are prepared — the newest additions to the M.D. Fresh Veg range."
        />

        <div className="mt-14 grid grid-cols-2 gap-5 md:grid-cols-3 lg:grid-cols-5">
          {NEW_ARRIVALS.map((p) => (
            <article key={p.id} data-reveal className="group">
              <div
                data-tilt
                className="relative aspect-[4/5] overflow-hidden rounded-3xl bg-white"
              >
                {/* 2 cols → 3 at md → 5 at lg, then frozen by the 1400px container */}
                <Image
                  src={p.image}
                  alt={p.name}
                  fill
                  sizes="(max-width: 767px) 50vw, (max-width: 1023px) 33vw, (max-width: 1400px) 20vw, 260px"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <span className="absolute top-4 left-4 inline-flex items-center gap-1.5 rounded-full bg-berry px-3 py-1.5 text-[10px] font-semibold tracking-[0.18em] text-white uppercase">
                  <span className="size-1.5 rounded-full bg-mango" />
                  New
                </span>
                <Link
                  href="/contact"
                  aria-label={`Enquire about ${p.name}`}
                  className="absolute right-4 bottom-4 flex size-10 translate-y-2 items-center justify-center rounded-full bg-white text-ink opacity-0 shadow-sm transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100"
                >
                  <ArrowUpRight className="size-4" />
                </Link>
              </div>
              <h3 className="mt-4 text-base font-semibold tracking-[-0.02em] text-ink">
                {p.name}
              </h3>
              <p className="mt-1 text-sm text-ink/45">{p.category}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
