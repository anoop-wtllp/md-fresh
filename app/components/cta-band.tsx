"use client";

import Link from "next/link";
import { ArrowRight, MessageCircle } from "lucide-react";
import { COMPANY } from "../lib/data";
import { Overline } from "./ui";
import { useReveal } from "../lib/use-reveal";

export default function CtaBand({
  title = "Ready to put our freezer to work?",
  copy = "Send us your specification — cut size, pack size, volume — and we will come back with grades, availability and a landed price.",
}: {
  title?: string;
  copy?: string;
}) {
  const sectionRef = useReveal<HTMLElement>();

  return (
    <section ref={sectionRef} className="bg-white pb-24 lg:pb-32">
      <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
        <div className="relative overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-leaf via-fresh to-fresh px-8 py-16 sm:px-14 lg:px-20 lg:py-24">
          <span
            aria-hidden
            className="display pointer-events-none absolute -right-10 -bottom-10 text-[12rem] leading-none text-white/12"
          >
            −18°C
          </span>

          <div className="relative max-w-2xl">
            <div data-reveal>
              <Overline tone="light">Enquire</Overline>
            </div>
            <h2
              data-reveal
              className="display mt-5 text-4xl text-white sm:text-5xl lg:text-6xl"
            >
              {title}
            </h2>
            <p
              data-reveal
              className="mt-6 max-w-lg text-base leading-relaxed text-white/80"
            >
              {copy}
            </p>

            <div data-reveal className="mt-9 flex flex-wrap gap-3">
              <Link
                href="/contact"
                className="group inline-flex items-center gap-3 rounded-full bg-white px-7 py-4 text-sm font-medium text-ink transition-transform hover:-translate-y-0.5"
              >
                Request a Quote
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <a
                href={COMPANY.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/20 px-7 py-4 text-sm font-medium text-white transition-colors hover:bg-white/10"
              >
                <MessageCircle className="size-4" />
                WhatsApp Us
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
