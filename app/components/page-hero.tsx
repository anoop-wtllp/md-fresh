"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { ChevronRight } from "lucide-react";
import { Overline } from "./ui";
import { gsap } from "../lib/use-reveal";

/**
 * Shared hero for every inner page.
 *
 * Animation ownership is split strictly by node so no two systems write the
 * same transform channel:
 *   [data-page-copy] / [data-stack-drift]  → scrubbed scroll-out
 *   [data-ph-*]                            → entrance timeline
 *   .ph-slot                               → static fan-out (inline CSS, React)
 *   [data-ph-tilt]                         → pointer parallax
 */

/** Fan-out for the layered image stack, back plate first. */
const SLOTS = [
  { t: "translate3d(-16%, -9%, -190px) rotateY(17deg) rotateZ(-6deg)", z: 1 },
  { t: "translate3d(11%, 8%, -95px) rotateY(-12deg) rotateZ(5deg)", z: 2 },
  { t: "translate3d(0%, 0%, 0) rotateY(-5deg) rotateZ(-1.5deg)", z: 3 },
];

export default function PageHero({
  crumb,
  overline,
  title,
  copy,
  images = [],
  chips = [],
}: {
  crumb: string;
  overline: string;
  title: string;
  copy: string;
  images?: { src: string; alt: string }[];
  chips?: string[];
}) {
  const root = useRef<HTMLElement>(null);
  const words = title.split(" ");

  useEffect(() => {
    const el = root.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // ---------- entrance ----------
        const intro = gsap.timeline({
          defaults: { ease: "power3.out" },
          delay: 0.1,
        });

        intro
          .from("[data-ph-crumb]", { opacity: 0, y: 14, duration: 0.6 })
          .from("[data-ph-over]", { opacity: 0, y: 16, duration: 0.6 }, "-=0.4")
          .from(
            "[data-ph-word]",
            {
              yPercent: 118,
              duration: 1,
              ease: "expo.out",
              stagger: 0.055,
            },
            "-=0.35",
          )
          .from("[data-ph-copy]", { opacity: 0, y: 24, duration: 0.7 }, "-=0.6")
          .from(
            "[data-ph-chip]",
            { opacity: 0, y: 18, duration: 0.55, stagger: 0.08 },
            "-=0.5",
          )
          .from(
            "[data-ph-card]",
            {
              opacity: 0,
              y: 70,
              duration: 1,
              ease: "expo.out",
              stagger: 0.12,
            },
            "-=1.15",
          );

        // ---------- pointer parallax on the stack ----------
        const tilts = gsap.utils.toArray<HTMLElement>("[data-ph-tilt]", el);
        const setters = tilts.map((node) => ({
          rx: gsap.quickTo(node, "rotateX", { duration: 0.8, ease: "power3" }),
          ry: gsap.quickTo(node, "rotateY", { duration: 0.8, ease: "power3" }),
          x: gsap.quickTo(node, "xPercent", { duration: 0.8, ease: "power3" }),
        }));

        const onMove = (e: PointerEvent) => {
          const r = el.getBoundingClientRect();
          const px = (e.clientX - r.left) / r.width - 0.5;
          const py = (e.clientY - r.top) / r.height - 0.5;
          setters.forEach((s, i) => {
            const depth = (i + 1) / setters.length;
            s.ry(px * 16 * depth);
            s.rx(-py * 12 * depth);
            s.x(px * 4 * depth);
          });
        };
        const onLeave = () =>
          setters.forEach((s) => {
            s.rx(0);
            s.ry(0);
            s.x(0);
          });

        const canHover = window.matchMedia("(hover: hover)").matches;
        if (canHover) {
          el.addEventListener("pointermove", onMove);
          el.addEventListener("pointerleave", onLeave);
        }

        // ---------- scroll-out ----------
        const out = gsap.timeline({
          scrollTrigger: {
            trigger: el,
            start: "top top",
            end: "bottom top",
            scrub: 0.6,
          },
          defaults: { ease: "none" },
        });

        out
          .to("[data-page-copy]", { y: -90, opacity: 0 }, 0)
          .to("[data-stack-drift]", { y: -40, rotate: -3, opacity: 0.15 }, 0)
          .to("[data-ph-wash]", { yPercent: 20, opacity: 0.35 }, 0);

        return () => {
          intro.kill();
          out.kill();
          el.removeEventListener("pointermove", onMove);
          el.removeEventListener("pointerleave", onLeave);
        };
      });

      return () => mm.revert();
    }, el);

    return () => ctx.revert();
  }, []);

  const hasStack = images.length > 0;

  return (
    <section
      ref={root}
      className="relative overflow-hidden bg-white pt-36 pb-20 lg:pt-44 lg:pb-28"
    >
      <div
        data-ph-wash
        className="pointer-events-none absolute top-0 right-0 h-[520px] w-[52vw] rounded-bl-[32rem] bg-gradient-to-b from-fresh-soft to-transparent"
      />

      <div
        className={`relative mx-auto grid max-w-[1400px] items-center gap-14 px-6 lg:px-10 ${
          hasStack ? "lg:grid-cols-[1fr_0.85fr]" : "grid-cols-1"
        }`}
      >
        {/* ---------- copy ---------- */}
        <div data-page-copy>
          <div
            data-ph-crumb
            className="flex items-center gap-1.5 text-[11px] tracking-[0.18em] text-ink/35 uppercase"
          >
            <Link href="/" className="transition-colors hover:text-ink">
              Home
            </Link>
            <ChevronRight className="size-3" />
            <span className="text-ink/60">{crumb}</span>
          </div>

          <div data-ph-over className="mt-8">
            <Overline>{overline}</Overline>
          </div>

          <h1 className="display mt-5 max-w-3xl text-[clamp(2.4rem,5.6vw,4.4rem)] text-ink">
            {words.map((w, i) => (
              <span
                key={`${w}-${i}`}
                // each word gets its own mask so it can rise independently
                className="inline-block overflow-hidden pb-[0.14em] align-bottom"
              >
                <span data-ph-word className="inline-block">
                  {w}
                </span>
                {i < words.length - 1 ? <span>&nbsp;</span> : null}
              </span>
            ))}
          </h1>

          <p
            data-ph-copy
            className="mt-6 max-w-2xl text-base leading-relaxed text-ink/55 sm:text-lg"
          >
            {copy}
          </p>

          {chips.length ? (
            <div className="mt-8 flex flex-wrap gap-2.5">
              {chips.map((c) => (
                <span
                  key={c}
                  data-ph-chip
                  className="tabular rounded-full border border-ink/10 bg-frost px-4 py-2 text-xs font-medium text-ink/70"
                >
                  {c}
                </span>
              ))}
            </div>
          ) : null}
        </div>

        {/* ---------- 3D image stack ---------- */}
        {hasStack ? (
          <div data-stack-drift className="relative">
            <div className="ph-stage relative mx-auto aspect-[4/5] w-full max-w-[420px]">
              {images.slice(0, 3).map((img, i) => {
                const slot = SLOTS[i] ?? SLOTS[SLOTS.length - 1];
                return (
                  <div
                    key={img.src}
                    className="ph-slot absolute inset-0"
                    style={{ transform: slot.t, zIndex: slot.z }}
                  >
                    <div data-ph-card className="absolute inset-0">
                      <div
                        data-ph-tilt
                        className="absolute inset-0 overflow-hidden rounded-[2rem] bg-frost shadow-xl shadow-fresh/15"
                      >
                        <Image
                          src={img.src}
                          alt={img.alt}
                          fill
                          sizes="(max-width: 1024px) 80vw, 380px"
                          className="object-cover"
                          priority={i === images.length - 1}
                        />
                        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-fresh/25 to-transparent" />
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ) : null}
      </div>
    </section>
  );
}
