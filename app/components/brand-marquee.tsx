"use client";

import Image from "next/image";
import { ArrowDown } from "lucide-react";
import { MARQUEE_IMAGES } from "../lib/data";
import { SectionHeading } from "./ui";
import { useReveal } from "../lib/use-reveal";

export default function BrandMarquee() {
  const sectionRef = useReveal<HTMLElement>();
  const strip = [...MARQUEE_IMAGES, ...MARQUEE_IMAGES];

  return (
    <section ref={sectionRef} className="bg-white pt-24 lg:pt-32">
      <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
        <SectionHeading
          align="center"
          overline="Who We Are"
          title={
            <>
              Locking in nature&rsquo;s peak,
              <br className="hidden sm:block" /> season after season
            </>
          }
          copy="Since 2010 we have run a single, stubborn idea: freeze it fast enough and nothing is lost. Contract farms in the Aligarh agri-belt, an advanced IQF line, and an unbroken −18°C chain from our tunnel to your kitchen."
        />
      </div>

      {/* ---------- infinite marquee, framed by curved white overlays ---------- */}
      <div className="relative mt-16 overflow-hidden">
        <svg
          aria-hidden
          viewBox="0 0 1440 90"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-x-0 top-0 z-10 h-16 w-full text-white lg:h-24"
        >
          <path d="M0,0 H1440 V20 C1080,95 360,95 0,20 Z" fill="currentColor" />
        </svg>

        <div className="flex w-max marquee-track gap-6 px-3">
          {strip.map((src, i) => (
            <div
              key={`${src}-${i}`}
              className="relative h-[260px] w-[200px] shrink-0 overflow-hidden rounded-3xl bg-frost sm:h-[340px] sm:w-[260px]"
            >
              <Image
                src={src}
                alt=""
                fill
                sizes="(max-width: 639px) 200px, 260px"
                className="object-cover"
              />
            </div>
          ))}
        </div>

        <svg
          aria-hidden
          viewBox="0 0 1440 90"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-16 w-full text-white lg:h-24"
        >
          <path
            d="M0,90 H1440 V70 C1080,-5 360,-5 0,70 Z"
            fill="currentColor"
          />
        </svg>
      </div>

      {/* ---------- circular spinning "scroll down" badge ---------- */}
      <div className="flex justify-center pt-10 pb-24 lg:pb-32">
        <div className="relative flex size-32 items-center justify-center">
          <svg viewBox="0 0 120 120" className="spin-slow size-full">
            <defs>
              <path
                id="scroll-circle"
                d="M60,60 m-44,0 a44,44 0 1,1 88,0 a44,44 0 1,1 -88,0"
                fill="none"
              />
            </defs>
            <text className="fill-ink/45 text-[11px] font-semibold tracking-[0.32em] uppercase">
              <textPath href="#scroll-circle" startOffset="0">
                Scroll Down · Farm to Freezer ·
              </textPath>
            </text>
          </svg>
          <span className="absolute flex size-12 items-center justify-center rounded-full bg-fresh text-white">
            <ArrowDown className="size-4" />
          </span>
        </div>
      </div>
    </section>
  );
}
