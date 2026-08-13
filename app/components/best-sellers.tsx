"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { ArrowLeft, ArrowRight, Plus } from "lucide-react";
import { BEST_SELLERS } from "../lib/data";
import { SectionHeading } from "./ui";
import { useReveal } from "../lib/use-reveal";
import { useTilt } from "../lib/use-tilt";

export default function BestSellers() {
  const sectionRef = useReveal<HTMLElement>({ stagger: 0.08 });
  const trackRef = useRef<HTMLDivElement>(null);
  useTilt(sectionRef, { max: 6 });

  const scrollBy = (dir: 1 | -1) => {
    const track = trackRef.current;
    if (!track) return;
    const card = track.firstElementChild as HTMLElement | null;
    const step = card ? card.offsetWidth + 24 : 320;
    track.scrollBy({ left: step * dir, behavior: "smooth" });
  };

  return (
    <section ref={sectionRef} className="bg-frost py-24 lg:py-32">
      <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <SectionHeading overline="Our Range" title="Best-Selling SKUs" />
          <div data-reveal className="flex gap-3">
            <button
              type="button"
              onClick={() => scrollBy(-1)}
              aria-label="Scroll left"
              className="flex size-12 items-center justify-center rounded-full border border-ink/10 bg-white text-ink transition-colors hover:bg-fresh hover:text-white"
            >
              <ArrowLeft className="size-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollBy(1)}
              aria-label="Scroll right"
              className="flex size-12 items-center justify-center rounded-full border border-ink/10 bg-white text-ink transition-colors hover:bg-fresh hover:text-white"
            >
              <ArrowRight className="size-4" />
            </button>
          </div>
        </div>
      </div>

      <div
        ref={trackRef}
        className="no-scrollbar mt-14 flex snap-x snap-mandatory gap-6 overflow-x-auto px-6 pb-4 lg:px-10"
      >
        {BEST_SELLERS.map((p) => (
          <article
            key={p.id}
            data-reveal
            className="group w-[260px] shrink-0 snap-start sm:w-[300px]"
          >
            {/* tilt lives on this inner node — the reveal animation owns
                rotateX on the <article>, and they must not overlap */}
            <div
              data-tilt
              className="rounded-3xl bg-white p-4 shadow-sm transition-shadow duration-300 group-hover:shadow-xl group-hover:shadow-fresh/10"
            >
              <div className="relative aspect-square overflow-hidden rounded-2xl bg-frost-deep">
                {/* card is 260px → 300px at sm, less the 16px inner padding */}
                <Image
                  src={p.image}
                  alt={p.name}
                  fill
                  sizes="(max-width: 639px) 228px, 268px"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="flex items-end justify-between gap-4 px-2 pt-5 pb-2">
                <div>
                  <p className="overline text-ink/35">{p.category}</p>
                  <h3 className="mt-2 text-lg font-semibold tracking-[-0.02em] text-ink">
                    {p.name}
                  </h3>
                  <p className="mt-1 text-sm text-ink/45">
                    {p.packs.join(" · ")}
                  </p>
                </div>
                <Link
                  href="/contact"
                  aria-label={`Add ${p.name} to enquiry`}
                  className="flex size-11 shrink-0 items-center justify-center rounded-full bg-frost text-ink transition-colors group-hover:bg-fresh group-hover:text-white"
                >
                  <Plus className="size-4" />
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
