"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect } from "react";
import { ArrowRight } from "lucide-react";
import { CATEGORIES } from "../lib/data";
import { SectionHeading } from "./ui";
import { gsap, useReveal } from "../lib/use-reveal";

function CategoryCard({
  title,
  copy,
  image,
  className = "",
  sizes,
}: {
  title: string;
  copy: string;
  image: string;
  className?: string;
  sizes: string;
}) {
  return (
    <Link
      href="/products"
      data-reveal
      className={`group relative block overflow-hidden rounded-3xl bg-fresh ${className}`}
    >
      {/* GSAP drives the wrapper, CSS drives the hover zoom on the image —
          both writing `transform` to one node would cancel each other out. */}
      <div data-parallax className="absolute inset-0 scale-115">
        <Image
          src={image}
          alt={title}
          fill
          sizes={sizes}
          className="object-cover opacity-85 transition-transform duration-[900ms] group-hover:scale-105"
        />
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-fresh via-fresh/45 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-7">
        <div>
          <h3 className="display text-2xl text-white lg:text-3xl">{title}</h3>
          <p className="mt-2 max-w-xs text-sm text-white/70">{copy}</p>
        </div>
        <span className="inline-flex translate-y-3 items-center gap-2 rounded-full bg-white px-5 py-3 text-xs font-medium whitespace-nowrap text-ink opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
          View Products
          <ArrowRight className="size-3.5" />
        </span>
      </div>
    </Link>
  );
}

export default function Categories() {
  const sectionRef = useReveal<HTMLElement>({ stagger: 0.1 });
  const [tall, ...rest] = CATEGORIES;

  // Slow vertical drift on the card artwork as the section passes through.
  useEffect(() => {
    const root = sectionRef.current;
    if (!root) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.utils
          .toArray<HTMLElement>("[data-parallax]", root)
          .forEach((layer) => {
            gsap.fromTo(
              layer,
              { yPercent: -6 },
              {
                yPercent: 6,
                ease: "none",
                scrollTrigger: {
                  trigger: layer.parentElement ?? layer,
                  start: "top bottom",
                  end: "bottom top",
                  scrub: 0.8,
                },
              },
            );
          });
      });
      return () => mm.revert();
    }, root);

    return () => ctx.revert();
  }, [sectionRef]);

  return (
    <section ref={sectionRef} className="bg-white py-24 lg:py-32">
      <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
        <SectionHeading
          overline="Our Categories"
          title="Everything we freeze, in four shelves"
        />

        <div className="mt-14 grid grid-cols-1 gap-5 lg:grid-cols-2">
          {/* the artwork sits in a scale-115 parallax wrapper, so every value
              below is the column width with that 15% overdraw folded in */}
          <CategoryCard
            {...tall}
            className="min-h-[420px] lg:min-h-[640px]"
            sizes="(max-width: 1023px) 115vw, (max-width: 1400px) 58vw, 790px"
          />
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-1">
            {rest.map((c) => (
              <CategoryCard
                key={c.title}
                {...c}
                className="min-h-[200px] lg:min-h-[200px]"
                sizes="(max-width: 639px) 115vw, (max-width: 1400px) 58vw, 790px"
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
