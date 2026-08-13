"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { CATEGORY_LIST, PRODUCTS, type Category } from "../lib/data";
import { SectionHeading } from "./ui";
import { gsap, useReveal } from "../lib/use-reveal";
import { useTilt } from "../lib/use-tilt";

type Filter = "All" | Category;
const FILTERS: Filter[] = ["All", ...CATEGORY_LIST];

export default function ProductGrid() {
  const sectionRef = useReveal<HTMLElement>({ stagger: 0.04 });
  useTilt(sectionRef, { max: 6 });
  const [filter, setFilter] = useState<Filter>("All");

  const shown = useMemo(
    () =>
      filter === "All"
        ? PRODUCTS
        : PRODUCTS.filter((p) => p.category === filter),
    [filter],
  );

  const changeFilter = (next: Filter) => {
    if (next === filter) return;
    setFilter(next);
    // Re-introduce the cards rather than letting them pop in.
    requestAnimationFrame(() => {
      const cards = sectionRef.current?.querySelectorAll("[data-card]");
      if (!cards?.length) return;
      gsap.fromTo(
        cards,
        { opacity: 0, y: 24, rotateX: -20, transformPerspective: 1000 },
        {
          opacity: 1,
          y: 0,
          rotateX: 0,
          duration: 0.55,
          ease: "power3.out",
          stagger: 0.03,
        },
      );
    });
  };

  return (
    <section ref={sectionRef} className="bg-white py-24 lg:py-32">
      <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
        <SectionHeading
          overline="Full Catalogue"
          title="Every SKU we freeze"
          copy="Twenty-four products across vegetables, fruits and pastes. Cut sizes, grades and pack formats are set per order — what you see here is the starting point, not the limit."
        />

        <div data-reveal className="mt-10 flex flex-wrap gap-2">
          {FILTERS.map((f) => {
            const count =
              f === "All"
                ? PRODUCTS.length
                : PRODUCTS.filter((p) => p.category === f).length;
            return (
              <button
                key={f}
                type="button"
                onClick={() => changeFilter(f)}
                aria-pressed={filter === f}
                className={`rounded-full border px-5 py-2.5 text-sm font-medium transition-colors ${
                  filter === f
                    ? "border-fresh bg-fresh text-white"
                    : "border-ink/12 text-ink/65 hover:border-fresh/40 hover:text-ink"
                }`}
              >
                {f}
                <span
                  className={`tabular ml-2 text-xs ${
                    filter === f ? "text-white/70" : "text-ink/35"
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        <div className="mt-10 grid grid-cols-2 gap-5 md:grid-cols-3 lg:grid-cols-4">
          {shown.map((p) => (
            <article key={p.id} data-card data-reveal className="group">
              {/* tilt sits inside the reveal/filter target so the two never
                  write the same transform channel */}
              <div
                data-tilt
                className="flex h-full flex-col overflow-hidden rounded-3xl border border-ink/5 bg-white transition-shadow duration-300 hover:shadow-xl hover:shadow-fresh/10"
              >
                <div className="relative aspect-square overflow-hidden bg-frost">
                  {/* 2 cols → 3 at md → 4 at lg, then frozen by the 1400px container */}
                  <Image
                    src={p.image}
                    alt={p.name}
                    fill
                    sizes="(max-width: 767px) 50vw, (max-width: 1023px) 33vw, (max-width: 1400px) 25vw, 320px"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  {p.isNew ? (
                    <span className="absolute top-4 left-4 inline-flex items-center gap-1.5 rounded-full bg-berry px-3 py-1.5 text-[10px] font-semibold tracking-[0.18em] text-white uppercase">
                      <span className="size-1.5 rounded-full bg-mango" />
                      New
                    </span>
                  ) : null}
                </div>

                <div className="flex flex-1 flex-col p-5">
                  <p className="overline text-ink/35">{p.category}</p>
                  <h3 className="mt-2 text-base font-semibold tracking-[-0.02em] text-ink">
                    {p.name}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-ink/45">
                    {p.cut}
                  </p>

                  <div className="mt-auto flex items-end justify-between gap-3 pt-5">
                    <span className="text-xs text-ink/40">
                      {p.packs.join(" · ")}
                    </span>
                    <Link
                      href="/contact"
                      aria-label={`Enquire about ${p.name}`}
                      className="flex size-9 shrink-0 items-center justify-center rounded-full bg-frost text-ink transition-colors group-hover:bg-fresh group-hover:text-white"
                    >
                      <ArrowUpRight className="size-4" />
                    </Link>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
