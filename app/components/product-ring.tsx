"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { ArrowRight } from "lucide-react";
import { BEST_SELLERS } from "../lib/data";
import { Overline } from "./ui";
import { gsap } from "../lib/use-reveal";

const ITEMS = BEST_SELLERS;
const STEP = 360 / ITEMS.length;

/**
 * A genuine CSS 3D carousel: cards sit on the surface of a cylinder (achieved
 * with a pushed-back transform-origin rather than per-card translateZ) and
 * scroll rotates the whole ring while the section is pinned.
 *
 * Radius is derived from card width so neighbours always overlap slightly —
 * a radius large enough to keep them apart reads as a few stranded cards
 * rather than a ring.
 */
export default function ProductRing() {
  const sectionRef = useRef<HTMLElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const nameRef = useRef<HTMLSpanElement>(null);
  const metaRef = useRef<HTMLSpanElement>(null);
  const dotsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const pin = pinRef.current;
    const ring = ringRef.current;
    if (!section || !pin || !ring) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const cards = gsap.utils.toArray<HTMLElement>("[data-ring-item]", ring);
        if (!cards.length) return;

        ring.classList.add("ring-3d");

        // Spacing is set by this ratio, not by any gap property — the cards sit
        // on a cylinder. With 10 cards they touch at 0.5/tan(180/10) = 1.54x
        // card width, so anything above that opens a visible gap between them.
        const radius = () => cards[0].offsetWidth * 1.86;

        // Placement is written as a raw CSS transform, NOT via gsap.set: GSAP
        // silently drops the z component of a 3D transformOrigin (it computes
        // back as "118px 155px"), which leaves every card spinning about its
        // own centre instead of orbiting the cylinder. rotateY-then-translateZ
        // is the unambiguous formula. Nothing else may write transform on
        // these nodes — shading below only touches opacity and filter.
        const place = () => {
          const r = radius();
          cards.forEach((card, i) => {
            card.style.transform = `rotateY(${i * STEP}deg) translateZ(${r}px)`;
          });
          // Push the cylinder back by its own radius so the front face sits at
          // z=0 and renders at natural size. Without this the nearest cards are
          // magnified ~1.27x and collide with the heading.
          // A slight tilt reads as a camera looking down on the ring.
          gsap.set(ring, { rotateX: -7, z: -r });
        };
        place();

        const setOpacity = cards.map((c) => gsap.quickSetter(c, "opacity"));
        const setBlur = cards.map((c) => gsap.quickSetter(c, "filter"));
        const dots = dotsRef.current
          ? gsap.utils.toArray<HTMLElement>("[data-dot]", dotsRef.current)
          : [];

        let lastActive = -1;

        const render = (rotation: number) => {
          cards.forEach((_, i) => {
            const angle = (((i * STEP + rotation) % 360) + 360) % 360;
            const facing = Math.cos((angle * Math.PI) / 180); // 1 front, -1 back
            const t = (facing + 1) / 2;
            // Higher floor than before: back cards should read as depth,
            // not vanish and leave the ring looking empty.
            setOpacity[i](0.34 + t * 0.66);
            // blur(0px) still forces a compositing layer, which softens the
            // text on the card facing us — drop the filter entirely up front.
            setBlur[i](t > 0.93 ? "none" : `blur(${(1 - t) * 2.2}px)`);
          });

          const active =
            ((Math.round(-rotation / STEP) % ITEMS.length) + ITEMS.length) %
            ITEMS.length;
          if (active === lastActive) return;
          lastActive = active;

          const item = ITEMS[active];
          if (nameRef.current) {
            nameRef.current.textContent = item.name;
            if (metaRef.current) metaRef.current.textContent = item.cut;
            gsap.fromTo(
              [nameRef.current, metaRef.current],
              { opacity: 0, y: 12 },
              { opacity: 1, y: 0, duration: 0.45, ease: "power3.out" },
            );
          }
          dots.forEach((d, i) =>
            d.classList.toggle("is-active", i === active),
          );
        };
        render(0);

        const spin = gsap.to(ring, {
          rotateY: -360,
          ease: "none",
          scrollTrigger: {
            trigger: pin,
            // Pin the inner wrapper, never the <section>: ScrollTrigger moves
            // the pinned node into a spacer, and React throws on unmount if
            // that node is one it owns directly.
            pin,
            start: "top top",
            end: () => `+=${window.innerHeight * 2.2}`,
            scrub: 1.1,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onRefresh: place,
            onUpdate: (self) => render(-360 * self.progress),
          },
        });

        // The whole stage fades up; individual cards are NOT animated, because
        // any tween writing transform would clobber their placement above.
        const entry = gsap.from(ring.parentElement, {
          opacity: 0,
          y: 40,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: { trigger: section, start: "top 70%", once: true },
        });

        return () => {
          spin.kill();
          entry.kill();
          ring.classList.remove("ring-3d");
        };
      });

      return () => mm.revert();
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative bg-gradient-to-b from-leaf via-fresh to-fresh"
    >
      <div
        ref={pinRef}
        className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-6 pt-24 pb-12 sm:pt-28 sm:pb-16 lg:pt-24 lg:pb-10"
      >
        {/* stage lighting */}
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_42%,rgba(255,255,255,0.30),transparent_70%)]" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-56 bg-gradient-to-t from-black/12 to-transparent" />

        <div className="relative z-10 text-center">
          <div className="flex justify-center">
            <Overline tone="light">The Range in Full</Overline>
          </div>
          <h2 className="display mt-4 text-3xl text-white sm:mt-5 sm:text-4xl">
            Spin through the freezer
          </h2>
        </div>

        {/* ---------- the 3D stage ---------- */}
        <div className="ring-stage relative z-10 my-5 w-full sm:my-7 lg:my-9">
          <div ref={ringRef} className="ring-track">
            {ITEMS.map((p) => (
              <div key={p.id} data-ring-item className="ring-item">
                <div className="flex h-full w-full flex-col rounded-[1.5rem] bg-white p-2.5 shadow-2xl shadow-black/25 sm:rounded-[1.75rem] sm:p-3">
                  <div className="relative aspect-square w-full overflow-hidden rounded-[1.1rem] bg-frost sm:rounded-[1.3rem]">
                    <Image
                      src={p.image}
                      alt={p.name}
                      fill
                      sizes="(max-width: 639px) 144px, (max-width: 1023px) 184px, 248px"
                      className="object-cover"
                    />
                  </div>
                  <div className="flex flex-1 flex-col justify-center px-1.5 pt-2.5">
                    <p className="text-[11px] leading-tight font-semibold tracking-[-0.01em] text-ink sm:text-xs">
                      {p.name}
                    </p>
                    <p className="mt-1 text-[10px] text-ink/45">{p.category}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* floor shadow grounds the ring */}
          <div className="pointer-events-none mx-auto mt-2 h-6 w-[62%] max-w-[520px] rounded-[50%] bg-black/18 blur-xl sm:mt-4" />
        </div>

        {/* ---------- readout ---------- */}
        <div className="relative z-10 text-center">
          <span
            ref={nameRef}
            className="display block text-xl text-white sm:text-2xl lg:text-3xl"
          >
            {ITEMS[0].name}
          </span>
          <span ref={metaRef} className="mt-2 block text-sm text-white/75">
            {ITEMS[0].cut}
          </span>

          <div
            ref={dotsRef}
            className="mt-4 flex items-center justify-center gap-1.5"
          >
            {ITEMS.map((p, i) => (
              <span
                key={p.id}
                data-dot
                className={`ring-dot ${i === 0 ? "is-active" : ""}`}
              />
            ))}
          </div>

          <Link
            href="/products"
            className="group mt-5 inline-flex items-center gap-3 rounded-full bg-white px-6 py-3.5 text-sm font-medium text-ink shadow-xl shadow-black/10 transition-transform hover:-translate-y-0.5 sm:px-7 sm:py-4"
          >
            See all 24 SKUs
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  );
}
