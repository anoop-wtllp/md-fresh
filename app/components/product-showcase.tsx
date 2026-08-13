"use client";

import Image from "next/image";
import Link from "next/link";
import { useLayoutEffect, useRef, useState } from "react";
import { ArrowRight, ChevronRight, Snowflake } from "lucide-react";
import { SHOWCASE } from "../lib/data";
import { Flip, useReveal } from "../lib/use-reveal";

const SPECS = ["IQF", "No Preservatives", "−18°C"];

/** Where each image sits inside the stage frame, by role. */
function slotStyle(role: "stage" | "queue", slot: number) {
  if (role === "stage") {
    return { left: "50%", top: "40%", width: "74%" };
  }
  return { left: `${15 + slot * 19}%`, top: "88%", width: "15%" };
}

export default function ProductShowcase() {
  const sectionRef = useReveal<HTMLElement>();
  const stageRef = useRef<HTMLDivElement>(null);
  const flipState = useRef<ReturnType<typeof Flip.getState> | null>(null);
  const [index, setIndex] = useState(0);

  const product = SHOWCASE[index];

  const go = (dir: 1 | -1) => {
    if (stageRef.current) {
      flipState.current = Flip.getState(
        stageRef.current.querySelectorAll("[data-flip]"),
      );
    }
    setIndex((i) => (i + dir + SHOWCASE.length) % SHOWCASE.length);
  };

  useLayoutEffect(() => {
    if (!flipState.current) return;
    Flip.from(flipState.current, {
      duration: 0.75,
      ease: "power3.inOut",
      absolute: true,
      scale: true,
    });
    flipState.current = null;
  }, [index]);

  return (
    <section
      ref={sectionRef}
      className="relative flex min-h-screen items-center overflow-hidden bg-white py-24"
    >
      <div className="mx-auto grid w-full max-w-[1400px] grid-cols-1 items-center gap-16 px-6 lg:grid-cols-[6fr_4fr] lg:px-10">
        {/* ---------- stage ---------- */}
        <div className="relative">
          <div className="relative mx-auto aspect-[4/5] w-full max-w-[540px]">
            <div className="absolute inset-x-[4%] top-[2%] bottom-[16%] rounded-[2.5rem] bg-gradient-to-b from-frost to-ice/40" />

            <div ref={stageRef} className="absolute inset-0">
              {SHOWCASE.map((p, i) => {
                const offset = (i - index + SHOWCASE.length) % SHOWCASE.length;
                const isStage = offset === 0;
                const slot = offset - 1;
                const visibleQueue = offset >= 1 && offset <= 3;
                const style = slotStyle(
                  isStage ? "stage" : "queue",
                  Math.max(slot, 0),
                );

                return (
                  <button
                    key={p.id}
                    data-flip
                    type="button"
                    aria-label={isStage ? `${p.name}, shown` : `Show ${p.name}`}
                    onClick={() => {
                      if (isStage || !stageRef.current) return;
                      flipState.current = Flip.getState(
                        stageRef.current.querySelectorAll("[data-flip]"),
                      );
                      setIndex(i);
                    }}
                    style={{
                      ...style,
                      transform: "translate(-50%, -50%)",
                      opacity: isStage || visibleQueue ? 1 : 0,
                      pointerEvents: isStage || visibleQueue ? "auto" : "none",
                      zIndex: isStage ? 10 : 5,
                    }}
                    className={`absolute aspect-square overflow-hidden rounded-full transition-[filter,box-shadow] duration-500 ${
                      isStage
                        ? "shadow-xl shadow-fresh/20 ring-8 ring-white"
                        : "cursor-pointer shadow-sm ring-4 ring-white blur-[1.5px] hover:blur-0"
                    }`}
                  >
                    {/* the stage disc is 74% of a 540px-max frame, the queue
                        thumbs only 15% — they must not share one `sizes` */}
                    <Image
                      src={p.image}
                      alt={p.name}
                      fill
                      sizes={
                        isStage
                          ? "(max-width: 599px) 56vw, 400px"
                          : "(max-width: 599px) 12vw, 84px"
                      }
                      className="object-cover"
                    />
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-8 flex items-center justify-center gap-8 lg:justify-end">
            <button
              type="button"
              onClick={() => go(-1)}
              className="overline text-ink/40 transition-colors hover:text-ink"
            >
              Prev
            </button>
            <span className="tabular text-xs text-ink/30">
              {String(index + 1).padStart(2, "0")} /{" "}
              {String(SHOWCASE.length).padStart(2, "0")}
            </span>
            <button
              type="button"
              onClick={() => go(1)}
              className="overline text-ink transition-colors hover:text-fresh"
            >
              Next
            </button>
          </div>
        </div>

        {/* ---------- details ---------- */}
        <div>
          <div
            data-reveal
            className="flex items-center gap-1.5 text-[11px] tracking-[0.18em] text-ink/35 uppercase"
          >
            Home
            <ChevronRight className="size-3" />
            <span className="text-ink/60">{product.category}</span>
          </div>

          <div data-reveal className="mt-6 flex flex-wrap gap-2">
            {SPECS.map((s) => (
              <span
                key={s}
                className="inline-flex items-center gap-1.5 rounded-full border border-ink/10 px-3 py-1.5 text-[11px] font-medium text-ink/60"
              >
                <Snowflake className="size-3 text-fresh" />
                {s}
              </span>
            ))}
          </div>

          <h2
            data-reveal
            className="display mt-6 text-4xl text-ink sm:text-5xl lg:text-[3.4rem]"
          >
            {product.name}
          </h2>

          <p
            data-reveal
            className="mt-5 max-w-md text-base leading-relaxed text-ink/55"
          >
            {product.blurb}
          </p>

          <dl
            data-reveal
            className="mt-8 grid max-w-md grid-cols-2 gap-px overflow-hidden rounded-2xl border border-ink/5 bg-fresh/15"
          >
            <div className="bg-white px-5 py-4">
              <dt className="overline text-ink/35">Cut</dt>
              <dd className="mt-1.5 text-sm text-ink">{product.cut}</dd>
            </div>
            <div className="bg-white px-5 py-4">
              <dt className="overline text-ink/35">Shelf Life</dt>
              <dd className="mt-1.5 text-sm text-ink">{product.shelfLife}</dd>
            </div>
          </dl>

          <div data-reveal className="mt-8">
            <p className="overline text-ink/40">Pack Size</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {product.packs.map((pack, i) => (
                <span
                  key={pack}
                  className={`rounded-full border px-5 py-2.5 text-sm ${
                    i === 0
                      ? "border-fresh bg-fresh text-white"
                      : "border-ink/15 text-ink/70"
                  }`}
                >
                  {pack}
                </span>
              ))}
            </div>
          </div>

          <div data-reveal className="mt-7">
            <p className="overline text-ink/40">Grade</p>
            <div className="mt-3 flex gap-3">
              {product.grades.map((g, i) => (
                <span
                  key={g.label}
                  title={g.label}
                  className={`size-9 rounded-lg border-2 ${
                    i === 0 ? "border-ink" : "border-transparent"
                  }`}
                  style={{ backgroundColor: g.swatch }}
                />
              ))}
            </div>
          </div>

          <div data-reveal className="mt-10 flex flex-wrap items-center gap-3">
            <Link
              href="/contact"
              className="group inline-flex items-center gap-3 rounded-full bg-fresh px-8 py-4 text-sm font-medium tracking-[0.14em] text-white uppercase shadow-xl shadow-fresh/20 transition-transform hover:-translate-y-0.5"
            >
              Request a Quote
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              href="/contact"
              className="rounded-full border border-ink/15 px-7 py-4 text-sm font-medium text-ink transition-colors hover:bg-frost"
            >
              Download Spec Sheet
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
