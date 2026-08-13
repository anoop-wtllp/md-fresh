"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { PROCESS_STEPS } from "../lib/data";
import { Overline } from "./ui";
import { gsap } from "../lib/use-reveal";

export default function Process() {
  const sectionRef = useRef<HTMLElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const pin = pinRef.current;
    const track = trackRef.current;
    if (!section || !pin || !track) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      // Pinned horizontal scroll — desktop only, and only when motion is welcome.
      mm.add(
        "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
        () => {
          const distance = () =>
            Math.max(track.scrollWidth - window.innerWidth, 0);

          // Coverflow: each card turns in 3D by how far it sits from the
          // viewport centre. The track owns `x`, the cards own their own
          // rotation — never the same transform channel on one node.
          const cards = gsap.utils.toArray<HTMLElement>("[data-step]", track);

          pin.classList.add("process-3d");

          // Written as a raw transform string rather than via gsap.quickSetter:
          // quickSetter expands the "scale" shorthand to the alias pair
          // "scaleX,scaleY" and then falls through to setAttribute, which
          // throws on every tick and takes ScrollTrigger's pin cleanup with it.
          // Nothing else writes transform on these nodes on desktop.
          const render = () => {
            const centre = window.innerWidth / 2;
            cards.forEach((card) => {
              const box = card.getBoundingClientRect();
              const offset = (box.left + box.width / 2 - centre) / centre;
              const clamped = gsap.utils.clamp(-1.4, 1.4, offset);
              const away = Math.min(Math.abs(clamped), 1);
              card.style.transform = `rotateY(${-clamped * 26}deg) scale(${
                1 - away * 0.12
              })`;
              card.style.opacity = String(1 - away * 0.45);
            });
          };

          const tween = gsap.to(track, {
            x: () => -distance(),
            ease: "none",
            scrollTrigger: {
              trigger: pin,
              // Pin the inner wrapper, never the <section> itself: ScrollTrigger
              // reparents the pinned node into a spacer, and React throws
              // NotFoundError on unmount if that node is one it owns directly.
              pin,
              start: "top top",
              end: () => `+=${distance()}`,
              scrub: 1,
              anticipatePin: 1,
              invalidateOnRefresh: true,
              onUpdate: render,
              onRefresh: render,
            },
          });
          render();

          return () => {
            tween.kill();
            pin.classList.remove("process-3d");
            cards.forEach((c) => {
              c.style.transform = "";
              c.style.opacity = "";
            });
          };
        },
      );

      // Vertical fallback keeps the signature flip-in on small screens.
      mm.add(
        "(max-width: 1023px) and (prefers-reduced-motion: no-preference)",
        () => {
          gsap.from(gsap.utils.toArray<HTMLElement>("[data-step]", section), {
            opacity: 0,
            y: 40,
            // gentle tilt: a steep perspective flip on a full-width card
            // projects wider than the viewport and scrolls the page sideways
            rotateX: -16,
            transformPerspective: 1600,
            duration: 0.9,
            ease: "power3.out",
            stagger: 0.12,
            scrollTrigger: { trigger: section, start: "top 70%", once: true },
          });
        },
      );

      return () => mm.revert();
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative bg-gradient-to-br from-leaf via-fresh to-fresh py-24 lg:py-0"
    >
      <div
        ref={pinRef}
        className="lg:flex lg:h-screen lg:items-center lg:overflow-hidden"
      >
        <div
          ref={trackRef}
          className="flex flex-col gap-8 px-6 lg:flex-row lg:items-stretch lg:gap-8 lg:px-[6vw] lg:will-change-transform"
        >
          {/* intro panel travels with the track */}
          <div className="lg:flex lg:w-[34vw] lg:shrink-0 lg:flex-col lg:justify-center">
            <Overline tone="light">Farm to Freezer</Overline>
            <h2 className="display mt-5 text-4xl text-white sm:text-5xl lg:text-6xl">
              The farm-to-freezer journey
            </h2>
            <p className="mt-6 max-w-md text-base leading-relaxed text-white/80">
              Six controlled stages between the field and your cold store. Every
              one of them is timed, measured and logged — which is why the peas
              you open in March taste like the day they were picked.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <span className="tabular rounded-full border border-white/30 px-4 py-2 text-xs text-white">
                −30°C to −40°C freeze
              </span>
              <span className="tabular rounded-full border border-white/30 px-4 py-2 text-xs text-white">
                10–12 minutes
              </span>
            </div>
          </div>

          {PROCESS_STEPS.map((step) => (
            <article
              key={step.n}
              data-step
              className="relative flex flex-col overflow-hidden rounded-3xl bg-white p-6 shadow-xl shadow-fresh/10 lg:w-[27vw] lg:shrink-0"
            >
              <span className="display pointer-events-none absolute -top-3 right-4 text-[6rem] leading-none text-fresh/8">
                {step.n}
              </span>
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl">
                <Image
                  src={step.image}
                  alt={step.title}
                  fill
                  sizes="(max-width: 1023px) calc(100vw - 6rem), 25vw"
                  className="object-cover"
                />
              </div>
              <p className="tabular mt-6 text-xs tracking-[0.25em] text-berry">
                STEP {step.n}
              </p>
              <h3 className="display mt-3 text-2xl text-ink">{step.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-ink/55">
                {step.copy}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
