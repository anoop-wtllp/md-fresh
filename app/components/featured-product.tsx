"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { PackageCheck, ShoppingBag, Snowflake, Timer } from "lucide-react";
import { PRODUCTS } from "../lib/data";
import { Overline } from "./ui";
import { useReveal } from "../lib/use-reveal";

const FEATURED = PRODUCTS.find((p) => p.id === "mixed")!;
const THUMBS = PRODUCTS.filter((p) =>
  ["peas", "corn", "carrot", "beans"].includes(p.id),
);

export default function FeaturedProduct() {
  const sectionRef = useReveal<HTMLElement>();
  const [active, setActive] = useState(FEATURED.image);

  return (
    <section ref={sectionRef} className="bg-frost py-24 lg:py-32">
      <div className="mx-auto grid max-w-[1400px] grid-cols-1 items-center gap-14 px-6 lg:grid-cols-2 lg:gap-20 lg:px-10">
        {/* ---------- gallery ---------- */}
        <div>
          <div
            data-reveal
            className="relative aspect-square w-full overflow-hidden rounded-[2.5rem] bg-white shadow-sm"
          >
            <Image
              key={active}
              src={active}
              alt={FEATURED.name}
              fill
              sizes="(max-width: 1023px) calc(100vw - 3rem), (max-width: 1400px) 45vw, 630px"
              className="object-cover"
            />
            <span className="absolute top-6 left-6 inline-flex items-center gap-2 rounded-full bg-fresh px-4 py-2 text-[10px] font-semibold tracking-[0.2em] text-white uppercase">
              <Snowflake className="size-3 text-ice" />
              Featured
            </span>
          </div>

          <div data-reveal className="mt-5 grid grid-cols-4 gap-4">
            {THUMBS.map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setActive(t.image)}
                aria-label={`View ${t.name}`}
                className={`relative aspect-square overflow-hidden rounded-2xl bg-white transition-all ${
                  active === t.image
                    ? "ring-2 ring-fresh"
                    : "opacity-70 hover:opacity-100"
                }`}
              >
                <Image
                  src={t.image}
                  alt={t.name}
                  fill
                  sizes="(max-width: 1023px) 23vw, 150px"
                  className="object-cover"
                />
              </button>
            ))}
          </div>
        </div>

        {/* ---------- details ---------- */}
        <div>
          <div data-reveal>
            <Overline>Featured This Season</Overline>
          </div>

          <h2
            data-reveal
            className="display mt-5 text-4xl text-ink sm:text-5xl lg:text-[3.5rem]"
          >
            {FEATURED.name}
          </h2>

          <p
            data-reveal
            className="mt-5 max-w-md text-base leading-relaxed text-ink/55"
          >
            {FEATURED.blurb}
          </p>

          <div data-reveal className="mt-9 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="rounded-3xl border border-ink/5 bg-white p-5">
              <PackageCheck className="size-5 text-fresh" />
              <p className="tabular display mt-4 text-2xl text-ink">1 Tonne</p>
              <p className="mt-1 text-xs text-ink/45">Minimum order quantity</p>
            </div>
            <div className="rounded-3xl border border-ink/5 bg-white p-5">
              <Timer className="size-5 text-fresh" />
              <p className="display mt-4 text-2xl text-ink">Year-Round</p>
              <p className="mt-1 text-xs text-ink/45">
                Availability from cold store
              </p>
            </div>
          </div>

          <div data-reveal className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <label className="block">
              <span className="overline text-ink/40">Pack Size</span>
              <select
                defaultValue={FEATURED.packs[2]}
                className="mt-2 w-full appearance-none rounded-2xl border border-ink/10 bg-white px-5 py-4 text-sm text-ink outline-none focus:border-ink"
              >
                {FEATURED.packs.map((p) => (
                  <option key={p}>{p}</option>
                ))}
              </select>
            </label>
            <label className="block">
              <span className="overline text-ink/40">Grade</span>
              <select className="mt-2 w-full appearance-none rounded-2xl border border-ink/10 bg-white px-5 py-4 text-sm text-ink outline-none focus:border-ink">
                {FEATURED.grades.map((g) => (
                  <option key={g.label}>{g.label}</option>
                ))}
              </select>
            </label>
          </div>

          <Link
            data-reveal
            href="/contact"
            className="mt-8 flex w-full items-center justify-center gap-3 rounded-full bg-fresh px-8 py-5 text-sm font-semibold tracking-[0.16em] text-white uppercase shadow-xl shadow-fresh/20 transition-transform hover:-translate-y-0.5"
          >
            <ShoppingBag className="size-4" />
            Add to Enquiry
          </Link>
        </div>
      </div>
    </section>
  );
}
