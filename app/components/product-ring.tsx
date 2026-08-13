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
 * A genuine CSS 3D carousel: the cards sit on the surface of a cylinder
 * (achieved with a pushed-back transform-origin rather than per-card
 * translateZ) and scroll rotates the whole ring while the section is pinned.
 *
 * Cards are laid out as a plain flex gallery by default; the `ring-3d` class
 * that turns them into a cylinder is added by JS only when motion is allowed,
 * so reduced-motion and no-JS users get a readable grid instead of a pile.
 */
export default function ProductRing() {
  const sectionRef = useRef<HTMLElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const nameRef = useRef<HTMLSpanElement>(null);
  const metaRef = useRef<HTMLSpanElement>(null);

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

        const radius = () =>
          window.innerWidth < 640 ? 245 : window.innerWidth < 1024 ? 320 : 460;

        const place = () => {
          const r = radius();
          cards.forEach((card, i) => {
            gsap.set(card, {
              rotateY: i * STEP,
              transformOrigin: `50% 50% ${-r}px`,
            });
          });
        };
        place();

        // Per-frame shading is cheap with quickSetters and sells the depth.
        const setOpacity = cards.map((c) => gsap.quickSetter(c, "opacity"));
        const setBlur = cards.map((c) => gsap.quickSetter(c, "filter"));

        const render = (rotation: number) => {
          cards.forEach((_, i) => {
            const angle = (((i * STEP + rotation) % 360) + 360) % 360;
            const facing = Math.cos((angle * Math.PI) / 180); // 1 front, -1 back
            const t = (facing + 1) / 2;
            setOpacity[i](0.18 + t * 0.82);
            // `blur(0px)` still forces a compositing layer, which softens the
            // text on the card facing us — drop the filter entirely up front.
            setBlur[i](t > 0.94 ? "none" : `blur(${(1 - t) * 2.6}px)`);
          });

          const active =
            ((Math.round(-rotation / STEP) % ITEMS.length) + ITEMS.length) %
            ITEMS.length;
          const item = ITEMS[active];
          if (nameRef.current && nameRef.current.textContent !== item.name) {
            nameRef.current.textContent = item.name;
            if (metaRef.current) metaRef.current.textContent = item.cut;
            gsap.fromTo(
              [nameRef.current, metaRef.current],
              { opacity: 0, y: 14 },
              { opacity: 1, y: 0, duration: 0.4, ease: "power3.out" },
            );
          }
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
            end: () => `+=${window.innerHeight * 2.6}`,
            scrub: 1,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onRefresh: place,
            onUpdate: (self) => render(-360 * self.progress),
          },
        });

        // Cards drift in as the section arrives, before the pin engages.
        const entry = gsap.from(cards, {
          opacity: 0,
          y: 60,
          rotateX: -30,
          transformPerspective: 1000,
          duration: 0.9,
          ease: "power3.out",
          stagger: 0.04,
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
      className="relative bg-gradient-to-br from-leaf via-fresh to-fresh"
    >
      <div
        ref={pinRef}
        className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-6 pt-24 pb-12 sm:pt-28 sm:pb-16 lg:py-20"
      >
        {/* spotlight */}
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.28),transparent_62%)]" />

        <div className="relative z-10 text-center">
          <div className="flex justify-center">
            <Overline tone="light">The Range in Full</Overline>
          </div>
          <h2 className="display mt-4 text-3xl text-white sm:mt-5 sm:text-4xl lg:text-6xl">
            Spin through the freezer
          </h2>
        </div>

        {/* ---------- the 3D stage ---------- */}
        <div className="ring-stage relative z-10 my-5 w-full sm:my-8 lg:my-10">
          <div ref={ringRef} className="ring-track">
            {ITEMS.map((p) => (
              <div key={p.id} data-ring-item className="ring-item">
                <div className="relative h-full w-full overflow-hidden rounded-3xl bg-white shadow-xl shadow-black/15">
                  <Image
                    src={p.image}
                    alt={p.name}
                    fill
                    sizes="240px"
                    className="object-cover"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/65 to-transparent p-4 pt-10">
                    <p className="text-xs font-semibold tracking-[-0.01em] text-white">
                      {p.name}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ---------- readout ---------- */}
        <div className="relative z-10 text-center">
          <span
            ref={nameRef}
            className="display block text-xl text-white sm:text-2xl lg:text-3xl"
          >
            {ITEMS[0].name}
          </span>
          <span ref={metaRef} className="mt-2 block text-sm text-white/70">
            {ITEMS[0].cut}
          </span>
          <Link
            href="/products"
            className="group mt-5 inline-flex items-center gap-3 rounded-full bg-white px-6 py-3.5 text-sm font-medium text-ink transition-transform hover:-translate-y-0.5 sm:mt-7 sm:px-7 sm:py-4"
          >
            See all 24 SKUs
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  );
}
